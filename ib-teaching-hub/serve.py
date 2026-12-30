#!/usr/bin/env python3
"""
Unified zero-dependency server for the IB Teaching Hub.
Serves:
  - All-Classes Homepage (with Daily Past Papers + Progress Calendar) at http://127.0.0.1:8765/
  - Shared Past Paper Practice Viewer at /past-papers/
  - Every registered class homepage & assets at /<slug>/ (e.g. /physics/, /chemistry/)
  - Local offline JSON APIs for classes, past papers, and persistent progress (data/progress.json)
"""

import argparse
import datetime
import hashlib
import http.server
import json
import mimetypes
import random
import re
import socketserver
import subprocess
import threading
import urllib.error
import urllib.parse
import urllib.request
from contextvars import ContextVar
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

HUB_ROOT = Path(__file__).resolve().parent
CONFIG_PATH = HUB_ROOT / "classes.json"
PDF_LIBRARY = HUB_ROOT / "past-papers" / "pdf-library"
PDF_FILES_DIR = (PDF_LIBRARY / "files").resolve()
PDF_PAGE_CACHE_DIR = PDF_LIBRARY / ".page-cache"
PDF_RENDER_SCRIPT = HUB_ROOT / "scripts" / "render_pdf_pages.swift"
PDF_QUESTION_INDEX = PDF_LIBRARY / "question-index.json"
INBOX_DIR = (HUB_ROOT / "inbox").resolve()
PDF_CATALOG_PATH = HUB_ROOT / "shared" / "pdf-catalog.json"
DATA_DIR = HUB_ROOT / "data"
PROGRESS_PATH = DATA_DIR / "progress.json"
REQUEST_PROGRESS_PATH: ContextVar[Optional[Path]] = ContextVar("request_progress_path", default=None)
PROGRESS_LOCK = threading.Lock()


PDF_RENDER_LOCK = threading.Lock()


def resolve_local_pdf(raw_file: str) -> Optional[Path]:
    """Return the resolved local PDF path under pdf-library/files/ if it exists, else None."""
    cleaned = urllib.parse.unquote(str(raw_file or "").split("#", 1)[0]).strip()
    for prefix in ("/past-papers/pdf-library/files/", "past-papers/pdf-library/files/", "files/", "/"):
        if cleaned.startswith(prefix):
            cleaned = cleaned[len(prefix):]
            break
    if not cleaned:
        return None
    target = (PDF_FILES_DIR / cleaned).resolve()
    try:
        target.relative_to(PDF_FILES_DIR)
    except ValueError:
        return None
    if not target.is_file() or target.suffix.lower() != ".pdf":
        return None
    return target


def is_available_question_pdf(raw_file: str) -> bool:
    url = urllib.parse.urlsplit(raw_file)
    if url.scheme or url.netloc:
        return (
            url.scheme == "https"
            and url.netloc == "ibdocs.re"
            and url.path.startswith("/p/")
            and url.path.lower().endswith(".pdf")
        )
    return resolve_local_pdf(raw_file) is not None


def get_or_render_pdf_pages(raw_file: str) -> Dict[str, Any]:
    """Render a local PDF under pdf-library/files/ to cached PNG pages and return their URLs."""
    cleaned = urllib.parse.unquote(raw_file.split("#", 1)[0]).strip()
    for prefix in ("/past-papers/pdf-library/files/", "past-papers/pdf-library/files/", "files/", "/"):
        if cleaned.startswith(prefix):
            cleaned = cleaned[len(prefix):]
            break
    if not cleaned:
        raise ValueError("Missing 'file' parameter")
    target = (PDF_FILES_DIR / cleaned).resolve()
    try:
        rel = target.relative_to(PDF_FILES_DIR)
    except ValueError as exc:
        raise ValueError("Invalid PDF path") from exc
    if not target.is_file() or target.suffix.lower() != ".pdf":
        raise FileNotFoundError(f"PDF not found: {rel.as_posix()}")

    stat = target.stat()
    cache_key = hashlib.sha256(f"{rel.as_posix()}:{stat.st_mtime_ns}:{stat.st_size}".encode("utf-8")).hexdigest()[:20]
    cache_dir = PDF_PAGE_CACHE_DIR / cache_key
    meta_path = cache_dir / "meta.json"

    with PDF_RENDER_LOCK:
        if not meta_path.is_file():
            cache_dir.mkdir(parents=True, exist_ok=True)
            proc = subprocess.run(
                ["swift", "-module-cache-path", "/tmp/swift-module-cache", str(PDF_RENDER_SCRIPT), str(target), str(cache_dir)],
                capture_output=True,
                text=True,
                timeout=120,
            )
            if proc.returncode != 0 or not meta_path.is_file():
                raise RuntimeError(proc.stderr.strip() or proc.stdout.strip() or "Swift PDF render failed")

    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    page_count = int(meta.get("pageCount", 0))
    pages = [f"/past-papers/pdf-library/.page-cache/{cache_key}/page-{i}.png" for i in range(1, page_count + 1)]
    pdf_url = "/past-papers/pdf-library/files/" + urllib.parse.quote(rel.as_posix())
    return {"pageCount": page_count, "pages": pages, "pdfUrl": pdf_url}


SUBJECT_FOLDER_ALIASES = {
    "physics": "physics",
    "chemistry": "chemistry",
    "math-aa": "math-aa-hl",
    "math-aa-hl": "math-aa-hl",
    "math-ai": "math-ai",
    "computer-science": "computer-science",
    "cs": "computer-science",
    "english": "english",
}


def resolve_managed_pdf(source: str, rel_path: str) -> Optional[Path]:
    """Safely resolve a local PDF from pdf-library/files or inbox."""
    base = PDF_FILES_DIR if source == "library" else (INBOX_DIR if source == "inbox" else None)
    if base is None or not base.is_dir():
        return None
    cleaned = urllib.parse.unquote(str(rel_path or "").split("#", 1)[0]).lstrip("/")
    if not cleaned:
        return None
    target = (base / cleaned).resolve()
    try:
        target.relative_to(base)
    except ValueError:
        return None
    if not target.is_file() or target.suffix.lower() != ".pdf":
        return None
    return target


def _parse_local_exam_meta(rel_parts: Tuple[str, ...], stem: str) -> Optional[Dict[str, Any]]:
    """Extract session, paperType, zone, level, and is_ms from a local exam PDF path."""
    lower_stem = stem.lower()
    is_ms = "markscheme" in lower_stem or "mark_scheme" in lower_stem or "mark-scheme" in lower_stem
    # Check folder session (e.g., "November 2025", "may-2025", "May 2025")
    session = ""
    year = 0
    for part in rel_parts[:-1]:
        m = re.match(r"^(may|nov|november)[-_\s]+(20\d\d)$", part.strip(), re.I)
        if m:
            month = "November" if m.group(1).lower().startswith("nov") else "May"
            year = int(m.group(2))
            session = f"{month} {year}"
            break
    if not session:
        return None

    # Match short pattern like "1-TZ3-paper" / "1A-TZ1-markscheme"
    short_m = re.match(r"^(\d[AB]?)[-_](TZ[123ABC])[-_](paper|markscheme)$", stem, re.I)
    if short_m:
        return {
            "session": session,
            "year": year,
            "paperType": short_m.group(1).upper(),
            "zone": short_m.group(2).upper(),
            "level": "HL",
            "isMs": short_m.group(3).lower() == "markscheme",
        }

    # Match full IB filename like "Mathematics_analysis_and_approaches_paper_1_TZ3_HL_markscheme"
    pm = re.search(r"paper[_\s-]+(\d[AB]?)(?=$|[^0-9A-Za-z]|_)", stem, re.I)
    if not pm:
        return None
    zm = re.search(r"(?:^|[^0-9A-Za-z]|_)(TZ[123ABC])(?=$|[^0-9A-Za-z]|_)", stem, re.I)
    lm = re.search(r"(?:^|[^0-9A-Za-z]|_)(HLSL|HL|SL)(?=$|[^0-9A-Za-z]|_)", stem, re.I)
    return {
        "session": session,
        "year": year,
        "paperType": pm.group(1).upper(),
        "zone": zm.group(1).upper() if zm else "",
        "level": lm.group(1).upper() if lm else "HL",
        "isMs": is_ms,
    }


def _scan_local_pdfs_into_catalog(subjects: Dict[str, Any]) -> None:
    """Merge local PDFs from pdf-library/files/ and inbox/ into the catalog."""
    sources = [("library", PDF_FILES_DIR), ("inbox", INBOX_DIR)]
    local_exams: Dict[Tuple[str, str, str, str, str], Dict[str, Any]] = {}
    local_topics: List[Tuple[str, Dict[str, Any]]] = []

    for src_name, base_dir in sources:
        if not base_dir.is_dir():
            continue
        for pdf_path in sorted(base_dir.rglob("*.pdf")):
            rel = pdf_path.relative_to(base_dir)
            parts = rel.parts
            if len(parts) < 2:
                continue
            subj_slug = SUBJECT_FOLDER_ALIASES.get(parts[0].lower())
            if not subj_slug or subj_slug not in subjects:
                continue
            local_url = (
                "/past-papers/pdf-library/files/" + urllib.parse.quote(rel.as_posix())
                if src_name == "library"
                else f"/api/pdf-file?source=inbox&path={urllib.parse.quote(rel.as_posix())}"
            )

            exam_meta = _parse_local_exam_meta(parts, pdf_path.stem)
            if exam_meta:
                key = (
                    subj_slug,
                    exam_meta["session"],
                    exam_meta["paperType"],
                    exam_meta["zone"],
                    exam_meta["level"],
                )
                rec = local_exams.setdefault(key, {
                    "session": exam_meta["session"],
                    "year": exam_meta["year"],
                    "paperType": exam_meta["paperType"],
                    "zone": exam_meta["zone"],
                    "level": exam_meta["level"],
                })
                if exam_meta["isMs"]:
                    rec.setdefault("markschemeUrl", local_url)
                else:
                    rec.setdefault("paperUrl", local_url)
                continue

            # Otherwise treat as a topical / study PDF (e.g. inbox/math-aa-hl/topic-4-stats-prob/...)
            stem = pdf_path.stem
            kind = "problems"
            clean_title = stem
            if stem.lower().endswith(" - problems"):
                clean_title = stem[:-len(" - problems")]
                kind = "problems"
            elif stem.lower().endswith(" - knowledge and practice"):
                clean_title = stem[:-len(" - knowledge and practice")]
                kind = "notes"
            topic_code_m = re.match(r"^((?:AHL|SL)\s+\d+\.\d+|[A-E]\.\d+|[SR]\d+\.\d+)\s+(.*)$", clean_title)
            topic_code = topic_code_m.group(1) if topic_code_m else ""
            topic_name = topic_code_m.group(2) if topic_code_m else clean_title
            group_label = parts[1].replace("-", " ").title()
            if "topic-4" in parts[1].lower() or "4 statistics" in parts[1].lower():
                group_label = "Topic 4 · Statistics & Probability"
            local_topics.append((subj_slug, {
                "id": "local-" + hashlib.sha256(f"{src_name}:{rel.as_posix()}".encode("utf-8")).hexdigest()[:12],
                "syllabus": "current",
                "paperType": "topics",
                "session": group_label,
                "year": 0,
                "level": "HL" if "AHL" in topic_code else ("SL" if "SL" in topic_code else ""),
                "zone": topic_code,
                "title": topic_name,
                "note": "Problem set" if kind == "problems" else "Knowledge & practice",
                "paperUrl": local_url,
                "source": "local",
                "localAvailable": True,
            }))

    # Merge local exams into matching catalog entries (preferring local URL while keeping remote fallback)
    for (subj_slug, session, ptype, zone, level), rec in local_exams.items():
        subj = subjects[subj_slug]
        matched = None
        for item in subj["items"]:
            if (
                item.get("session") == session
                and str(item.get("paperType", "")).upper() == ptype
                and str(item.get("zone", "")).upper() == zone
                and (not level or str(item.get("level", "")).upper() in (level, "HLSL", "HL & SL", ""))
            ):
                matched = item
                break
        if matched is not None:
            if rec.get("paperUrl"):
                if matched.get("paperUrl") and not str(matched["paperUrl"]).startswith("/"):
                    matched["remotePaperUrl"] = matched["paperUrl"]
                matched["paperUrl"] = rec["paperUrl"]
                matched["localAvailable"] = True
                matched["source"] = "local"
            if rec.get("markschemeUrl"):
                if matched.get("markschemeUrl") and not str(matched["markschemeUrl"]).startswith("/"):
                    matched["remoteMarkschemeUrl"] = matched["markschemeUrl"]
                matched["markschemeUrl"] = rec["markschemeUrl"]
                matched["localAvailable"] = True
        elif rec.get("paperUrl"):
            subj["items"].insert(0, {
                "id": f"local-{subj_slug}-{session.lower().replace(' ', '-')}-{ptype.lower()}-{zone.lower()}",
                "syllabus": "current",
                "paperType": ptype,
                "session": session,
                "year": rec["year"],
                "level": level,
                "zone": zone,
                "title": " · ".join([p for p in [f"Paper {ptype}", zone] if p]),
                "paperUrl": rec["paperUrl"],
                **({"markschemeUrl": rec["markschemeUrl"]} if rec.get("markschemeUrl") else {}),
                "source": "local",
                "localAvailable": True,
            })

    # Append local topic PDFs cleanly sorted by topic code + note
    local_topics.sort(key=lambda pair: (pair[1].get("zone", ""), pair[1].get("note", ""), pair[1].get("title", "")))
    for subj_slug, item in local_topics:
        subj = subjects[subj_slug]
        if not any(pt.get("id") == "topics" for pt in subj.get("paperTypes", [])):
            subj.setdefault("paperTypes", []).append({
                "id": "topics",
                "code": "TOPICS",
                "label": "Topic Sets",
                "subtitle": "Local problem sets & notes",
                "durationMin": 60,
                "hideIfEmpty": True,
            })
        subj["items"].append(item)


def build_pdf_library_payload(req_class: str = "") -> Dict[str, Any]:
    """Return merged current-syllabus PDF catalog across local library, inbox, and IB Docs."""
    if PDF_CATALOG_PATH.is_file():
        raw = json.loads(PDF_CATALOG_PATH.read_text(encoding="utf-8"))
    else:
        raw = {"version": 1, "subjects": {}}

    subjects: Dict[str, Any] = {}
    for slug, sdata in raw.get("subjects", {}).items():
        subjects[slug] = {
            **sdata,
            "paperTypes": [dict(pt) for pt in sdata.get("paperTypes", [])],
            "items": [dict(it) for it in sdata.get("items", []) if it.get("syllabus", "current") == "current"],
        }

    _scan_local_pdfs_into_catalog(subjects)

    # Compute per-paper-type counts & drop hideIfEmpty paperTypes with 0 items
    for slug, sdata in subjects.items():
        counts: Dict[str, int] = {}
        for it in sdata["items"]:
            pt = str(it.get("paperType", ""))
            counts[pt] = counts.get(pt, 0) + 1
        filtered_pts = []
        for pt in sdata["paperTypes"]:
            cnt = counts.get(pt["id"], 0)
            if pt.get("hideIfEmpty") and cnt == 0:
                continue
            pt["count"] = cnt
            filtered_pts.append(pt)
        sdata["paperTypes"] = filtered_pts
        sdata["totalCount"] = len(sdata["items"])
        sdata["localCount"] = sum(1 for it in sdata["items"] if it.get("localAvailable"))

    if req_class:
        return {"subject": subjects.get(req_class), "slug": req_class}
    return {"version": raw.get("version", 1), "subjects": subjects}


def proxy_ibdocs_pdf(raw_url: str, range_header: Optional[str] = None) -> Tuple[int, Dict[str, str], bytes]:
    """Strictly proxy allowlisted https://ibdocs.re/p/*.pdf (or resolve /documents/* to /p/*.pdf)."""
    cleaned = str(raw_url or "").split("#", 1)[0].strip()
    parsed = urllib.parse.urlsplit(cleaned)
    if parsed.scheme != "https" or parsed.netloc != "ibdocs.re":
        raise PermissionError("URL host is not allowlisted")

    target_pdf_url: Optional[str] = None
    if parsed.path.startswith("/p/") and parsed.path.lower().endswith(".pdf"):
        target_pdf_url = cleaned
    elif parsed.path.startswith("/documents/"):
        doc_req = urllib.request.Request(
            cleaned,
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; IBTeachingHub/1.0)",
                "Accept": "text/html,application/xhtml+xml",
            },
        )
        with urllib.request.urlopen(doc_req, timeout=20) as resp:
            html = resp.read().decode("utf-8", errors="replace")
        abs_m = re.search(r'https://ibdocs\.re(/p/[^"\'\\\s<>]+\.pdf)', html, re.I)
        if abs_m:
            target_pdf_url = "https://ibdocs.re" + abs_m.group(1)
        else:
            rel_m = re.search(r'["\'](/p/[^"\'\\\s<>]+\.pdf)["\']', html, re.I)
            if rel_m:
                target_pdf_url = "https://ibdocs.re" + rel_m.group(1)
        if not target_pdf_url:
            raise LookupError("Could not resolve PDF URL from document page")
    else:
        raise PermissionError("URL path is not allowlisted")

    headers = {
        "User-Agent": "Mozilla/5.0 (compatible; IBTeachingHub/1.0)",
        "Accept": "application/pdf,*/*",
        "Referer": "https://ibdocs.re/",
    }
    if range_header:
        headers["Range"] = range_header
    pdf_req = urllib.request.Request(target_pdf_url, headers=headers)
    with urllib.request.urlopen(pdf_req, timeout=45) as resp:
        body = resp.read()
        out_headers = {
            "Content-Type": resp.headers.get("Content-Type", "application/pdf"),
            "Cache-Control": "public, max-age=3600",
        }
        if resp.headers.get("Accept-Ranges"):
            out_headers["Accept-Ranges"] = resp.headers["Accept-Ranges"]
        if resp.headers.get("Content-Range"):
            out_headers["Content-Range"] = resp.headers["Content-Range"]
        return int(getattr(resp, "status", 200)), out_headers, body


def load_config() -> Dict[str, Any]:
    return json.loads(CONFIG_PATH.read_text(encoding="utf-8"))


def resolve_class_root(entry: Dict[str, Any]) -> Path:
    return (HUB_ROOT / entry["root"]).resolve()


def normalize_date_str(raw: Optional[str]) -> str:
    if raw:
        try:
            datetime.date.fromisoformat(raw)
            return raw
        except ValueError:
            pass
    return datetime.date.today().isoformat()


def infer_question_type(q: Dict[str, Any]) -> str:
    raw = str(q.get("questionType", "")).strip().lower()
    if raw in ("structured", "mcq"):
        return raw
    if any(isinstance(p.get("options"), list) and p.get("options") for p in q.get("parts", [])):
        return "mcq"
    return "structured"


def infer_paper(q: Dict[str, Any], pack: Dict[str, Any]) -> str:
    raw = str(q.get("paper") or pack.get("paper") or "").strip().lower()
    if q.get("pdfUrl") and raw in {"1", "1a", "1b", "2", "3"}:
        return f"paper{raw[0]}"
    if raw in ("paper1", "paper2", "paper3", "topic"):
        return raw
    if infer_question_type(q) == "mcq":
        return "paper1"
    return "paper2"


def infer_section(q: Dict[str, Any], pack: Dict[str, Any]) -> str:
    raw = str(q.get("section") or pack.get("section") or "").strip().lower()
    if raw in ("past-paper", "topic-practice"):
        return raw
    if infer_paper(q, pack) == "topic":
        return "topic-practice"
    return "past-paper"


MATH_AA_THEMES = {
    "1": "Topic 1 — Number & Algebra",
    "2": "Topic 2 — Functions",
    "3": "Topic 3 — Geometry & Trigonometry",
    "4": "Topic 4 — Statistics & Probability",
    "5": "Topic 5 — Calculus",
}

PHYSICS_THEMES = {
    "A": "Theme A: Space, Time and Motion",
    "B": "Theme B: The Particulate Nature of Matter",
    "C": "Theme C: Wave Behaviour",
    "D": "Theme D: Fields",
    "E": "Theme E: Nuclear and Quantum Physics",
}


def normalize_theme(slug: str, topic_code: str, raw_theme: str) -> str:
    tc = str(topic_code or "").strip()
    th = str(raw_theme or "").strip()
    if slug == "math-aa-hl":
        if tc in ("P1", "P2", "P3") or th.lower() == "past exam papers":
            return "Past Exam Papers"
        m = re.search(r"\b([1-5])\.\d+\b", tc)
        if m:
            return MATH_AA_THEMES[m.group(1)]
        m2 = re.match(r"^(?:topic\s+)?([1-5])\b", th, re.IGNORECASE)
        if m2:
            return MATH_AA_THEMES[m2.group(1)]
        return th or "Other Topics"
    if slug == "physics":
        m = re.match(r"^([A-E])\.\d+", tc)
        if m:
            return PHYSICS_THEMES[m.group(1)]
        m2 = re.match(r"^(?:theme\s+)?([A-E])\b", th, re.IGNORECASE)
        if m2:
            return PHYSICS_THEMES[m2.group(1)]
    return th or "General"


def topic_sort_key(topic_code: str) -> Tuple[int, str, int, int, str]:
    tc = str(topic_code or "").strip()
    if re.fullmatch(r"P\d+", tc):
        return (0, "P", int(tc[1:]), 0, tc)
    m_math = re.match(r"^(?:SL|AHL|HL)\s+(\d+)\.(\d+)", tc)
    if m_math:
        return (1, "", int(m_math.group(1)), int(m_math.group(2)), tc)
    m_alpha = re.match(r"^([A-Za-z]+)(\d*)\.(\d+)", tc)
    if m_alpha:
        prefix = m_alpha.group(1).upper()
        major = int(m_alpha.group(2)) if m_alpha.group(2) else 0
        minor = int(m_alpha.group(3))
        return (2, prefix, major, minor, tc)
    return (3, tc, 0, 0, tc)


def load_class_past_papers(cls: Dict[str, Any]) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """Return (topics_summary, flat_questions_full) for a class."""
    root = resolve_class_root(cls)
    pp_dir = root / "past-papers"
    slug = cls["slug"]
    topics_map: Dict[str, Dict[str, Any]] = {}
    questions_full: List[Dict[str, Any]] = []

    packs = []
    for pf in sorted(p for p in pp_dir.glob("*.json") if p.name != "manifest.json"):
        try:
            packs.append(json.loads(pf.read_text(encoding="utf-8")))
        except Exception:
            continue
    if PDF_QUESTION_INDEX.is_file() and (PDF_LIBRARY / "files").is_dir():
        pdf_index = json.loads(PDF_QUESTION_INDEX.read_text(encoding="utf-8"))
        packs.extend(pdf_index.get(slug, []))

    for pack in packs:
        tcode = pack.get("topicCode", "General")
        ttitle = pack.get("topicTitle", tcode)
        theme = normalize_theme(slug, tcode, pack.get("theme", ""))
        pack_source = pack.get("source", "")
        pack_archived = bool(pack.get("archived", False))
        pack_archive_note = pack.get("archiveNote", "")

        valid_questions = []
        for q in pack.get("questions", []):
            if q.get("pdfUrl") and not is_available_question_pdf(q["pdfUrl"]):
                continue
            valid_questions.append(q)

        if not valid_questions:
            continue

        if tcode not in topics_map:
            topics_map[tcode] = {
                "topicCode": tcode,
                "topicTitle": ttitle,
                "theme": theme,
                "questionCount": 0,
                "totalMarks": 0,
                "archivedQuestionCount": 0,
                "archivedTotalMarks": 0,
                "difficultyCounts": {"easy": 0, "medium": 0, "hard": 0},
                "typeCounts": {"structured": 0, "mcq": 0},
                "paperCounts": {"paper1": 0, "paper2": 0, "paper3": 0, "topic": 0},
                "section": infer_section({}, pack),
            }

        for q in valid_questions:
            diff = str(q.get("difficulty", "medium")).lower()
            qtype = infer_question_type(q)
            qpaper = infer_paper(q, pack)
            qsection = infer_section(q, pack)
            qmarks = int(q.get("totalMarks") or sum(int(p.get("marks", 0)) for p in q.get("parts", [])))
            q_archived = bool(q.get("archived") or pack_archived)
            if q_archived:
                topics_map[tcode]["archivedQuestionCount"] += 1
                topics_map[tcode]["archivedTotalMarks"] += qmarks
            else:
                topics_map[tcode]["questionCount"] += 1
                topics_map[tcode]["totalMarks"] += qmarks
                topics_map[tcode]["difficultyCounts"][diff] = topics_map[tcode]["difficultyCounts"].get(diff, 0) + 1
                topics_map[tcode]["typeCounts"][qtype] = topics_map[tcode]["typeCounts"].get(qtype, 0) + 1
                topics_map[tcode]["paperCounts"][qpaper] = topics_map[tcode]["paperCounts"].get(qpaper, 0) + 1

            enriched_q = dict(q)
            for field in ("markschemeUrl", "caseStudyUrl"):
                if enriched_q.get(field) and not is_available_question_pdf(enriched_q[field]):
                    enriched_q.pop(field)
            enriched_q["classSlug"] = slug
            enriched_q["className"] = cls["name"]
            enriched_q["topicCode"] = tcode
            enriched_q["topicTitle"] = ttitle
            enriched_q["theme"] = theme
            enriched_q["source"] = q.get("source") or pack_source
            enriched_q["archived"] = q_archived
            enriched_q["archiveNote"] = q.get("archiveNote") or pack_archive_note
            enriched_q["difficulty"] = diff
            enriched_q["questionType"] = qtype
            enriched_q["paper"] = qpaper
            if q.get("pdfUrl"):
                enriched_q["pdfPaper"] = q["paper"]
            enriched_q["section"] = qsection
            enriched_q["totalMarks"] = qmarks
            enriched_q["assetBase"] = f"/{slug}/"
            questions_full.append(enriched_q)

    # Always keep active (primary past-paper) questions ahead of archived secondary ones
    questions_full.sort(key=lambda item: (1 if item.get("archived") else 0, topic_sort_key(item.get("topicCode", ""))))
    topics_list = sorted(topics_map.values(), key=lambda t: topic_sort_key(t["topicCode"]))
    return topics_list, questions_full


def load_progress_raw() -> Dict[str, Any]:
    path = REQUEST_PROGRESS_PATH.get() or PROGRESS_PATH
    if path.is_file():
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                data.setdefault("schemaVersion", 1)
                solved = data.setdefault("solvedQuestions", {})
                starred = data.setdefault("starredQuestions", {})
                daily_log = data.setdefault("dailyLog", {})
                if "math-aa" in solved:
                    solved["math-aa-hl"] = {
                        **solved.pop("math-aa"),
                        **solved.get("math-aa-hl", {}),
                    }
                if "math-aa" in starred:
                    starred["math-aa-hl"] = {
                        **starred.pop("math-aa"),
                        **starred.get("math-aa-hl", {}),
                    }
                for entry in daily_log.values():
                    if not isinstance(entry, dict):
                        continue
                    assignments = entry.get("assignments", {})
                    if "math-aa" in assignments:
                        assignments.setdefault("math-aa-hl", assignments.pop("math-aa"))
                    for key in ("requiredClasses", "completedClasses"):
                        if "math-aa" in entry.get(key, []):
                            entry[key] = list(dict.fromkeys(
                                "math-aa-hl" if slug == "math-aa" else slug for slug in entry[key]
                            ))
                return data
        except Exception:
            pass
    return {
        "schemaVersion": 1,
        "solvedQuestions": {},
        "starredQuestions": {},
        "dailyLog": {},
    }


def save_progress_raw(data: Dict[str, Any]) -> None:
    path = REQUEST_PROGRESS_PATH.get() or PROGRESS_PATH
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)


DAILY_MCQ_PERCENT = 20  # ~80% Paper 2 (structured), ~20% Paper 1 (MCQ) when both exist


def get_daily_mcq_percent(progress: Dict[str, Any]) -> int:
    raw = progress.get("dailyMcqPercent")
    if isinstance(raw, (int, float)) and not isinstance(raw, bool):
        return max(0, min(100, int(raw)))
    return DAILY_MCQ_PERCENT


def get_daily_themes_map(progress: Dict[str, Any]) -> Dict[str, List[str]]:
    raw = progress.get("dailyThemes")
    if not isinstance(raw, dict):
        return {}
    out: Dict[str, List[str]] = {}
    for slug, themes in raw.items():
        if isinstance(slug, str) and isinstance(themes, list):
            cleaned = [str(t).strip() for t in themes if str(t).strip()]
            if cleaned:
                out[slug] = cleaned
    return out


def is_setup_completed(progress: Dict[str, Any]) -> bool:
    if isinstance(progress.get("setupCompleted"), bool):
        return progress["setupCompleted"]
    solved = progress.get("solvedQuestions") or {}
    if any(isinstance(v, dict) and v for v in solved.values()):
        return True
    starred = progress.get("starredQuestions") or {}
    if any(isinstance(v, dict) and v for v in starred.values()):
        return True
    if isinstance(progress.get("enrolledClasses"), list) or isinstance(progress.get("dailyClasses"), list):
        return True
    return False


def pick_deterministic_daily(
    date_str: str,
    slug: str,
    questions: List[Dict[str, Any]],
    solved_map: Dict[str, Any],
    allowed_themes: Optional[List[str]] = None,
    mcq_percent: int = DAILY_MCQ_PERCENT,
) -> Optional[str]:
    if not questions:
        return None
    primary = [q for q in questions if not q.get("archived")]
    eligible = primary if primary else questions
    if allowed_themes:
        allowed_set = set(allowed_themes)
        themed = [q for q in eligible if (q.get("theme") or "General") in allowed_set]
        if themed:
            eligible = themed
    unsolved = [q for q in eligible if q["id"] not in solved_map]
    pool = unsolved if unsolved else eligible
    if slug == "physics":
        pool = [q for q in pool if q.get("parts")] or pool

    structured_pool = [q for q in pool if q.get("questionType", "structured") != "mcq"]
    mcq_pool = [q for q in pool if q.get("questionType") == "mcq"]

    if mcq_percent <= 0:
        chosen_pool = structured_pool or mcq_pool or pool
    elif mcq_percent >= 100:
        chosen_pool = mcq_pool or structured_pool or pool
    elif structured_pool and mcq_pool:
        type_digest = hashlib.sha256(f"{date_str}::{slug}::type".encode("utf-8")).hexdigest()
        roll = int(type_digest[:8], 16) % 100
        chosen_pool = mcq_pool if roll < mcq_percent else structured_pool
    else:
        chosen_pool = structured_pool or mcq_pool or pool

    digest = hashlib.sha256(f"{date_str}::{slug}".encode("utf-8")).hexdigest()
    idx = int(digest[:12], 16) % len(chosen_pool)
    return chosen_pool[idx]["id"]


def compute_streak(daily_log: Dict[str, Any], today_str: str) -> Tuple[int, int]:
    checked_dates = sorted(
        d for d, rec in daily_log.items() if isinstance(rec, dict) and rec.get("dayChecked")
    )
    total_checked = len(checked_dates)
    if not checked_dates:
        return 0, 0

    checked_set = set(checked_dates)
    today = datetime.date.fromisoformat(today_str)
    cursor = today if today_str in checked_set else (today - datetime.timedelta(days=1))

    streak = 0
    while cursor.isoformat() in checked_set:
        streak += 1
        cursor -= datetime.timedelta(days=1)

    return streak, total_checked


def get_selected_daily_classes(progress: Dict[str, Any], active_slugs: List[str]) -> List[str]:
    """Return the user's selected daily class slugs (defaulting to all active classes)."""
    raw = progress.get("dailyClasses")
    if isinstance(raw, list):
        selected_set = set(raw)
        return [s for s in active_slugs if s in selected_set]
    return list(active_slugs)


def ensure_today_daily(progress: Dict[str, Any], today_str: str, cfg: Dict[str, Any]) -> Tuple[bool, Dict[str, List[Dict[str, Any]]]]:
    """
    Ensure today's daily assignments exist for every selected class that currently has questions.
    Never modifies past dates or retroactively un-checks a completed day.
    Returns (changed, questions_by_slug).
    """
    changed = False
    questions_by_slug: Dict[str, List[Dict[str, Any]]] = {}
    solved_root = progress.setdefault("solvedQuestions", {})
    daily_log = progress.setdefault("dailyLog", {})

    for cls in cfg.get("classes", []):
        slug = cls["slug"]
        _, qs = load_class_past_papers(cls)
        questions_by_slug[slug] = qs

    active_slugs = [cls["slug"] for cls in cfg.get("classes", []) if questions_by_slug.get(cls["slug"])]
    selected_slugs = get_selected_daily_classes(progress, active_slugs)
    entry = daily_log.get(today_str)

    if not isinstance(entry, dict):
        entry = {
            "requiredClasses": list(selected_slugs),
            "assignments": {},
            "completedClasses": [],
            "dayChecked": False,
        }
        daily_log[today_str] = entry
        changed = True
    else:
        entry.setdefault("requiredClasses", [])
        entry.setdefault("assignments", {})
        entry.setdefault("completedClasses", [])
        entry.setdefault("dayChecked", False)

        if isinstance(progress.get("dailyClasses"), list):
            if entry["requiredClasses"] != selected_slugs:
                entry["requiredClasses"] = list(selected_slugs)
                changed = True
        elif not entry["dayChecked"]:
            # If a new class gained questions today and today isn't checked off yet, include it.
            for slug in selected_slugs:
                if slug not in entry["requiredClasses"]:
                    entry["requiredClasses"].append(slug)
                    changed = True

    # Ensure every selected active class with questions has a valid pinned daily question id
    daily_themes_map = get_daily_themes_map(progress)
    mcq_percent = get_daily_mcq_percent(progress)

    for slug in selected_slugs:
        qs = questions_by_slug.get(slug, [])
        if not qs:
            continue
        q_by_id = {q["id"]: q for q in qs}
        active_qs = [q for q in qs if not q.get("archived")]
        active_ids = {q["id"] for q in active_qs}
        allowed_themes = daily_themes_map.get(slug)
        allowed_set = set(allowed_themes) if allowed_themes else None
        themed_active = [
            q for q in (active_qs or qs)
            if not allowed_set or (q.get("theme") or "General") in allowed_set
        ]
        effective_pool = themed_active or active_qs or qs

        assigned_id = entry["assignments"].get(slug)
        is_completed = slug in entry["completedClasses"]
        assigned_q = q_by_id.get(assigned_id) if assigned_id else None

        theme_mismatch = bool(
            not is_completed
            and assigned_q
            and allowed_set
            and themed_active
            and (assigned_q.get("theme") or "General") not in allowed_set
        )
        type_mismatch = False
        if not is_completed and assigned_q:
            q_type = assigned_q.get("questionType", "structured")
            if mcq_percent <= 0 and q_type == "mcq" and any(q.get("questionType", "structured") != "mcq" for q in effective_pool):
                type_mismatch = True
            elif mcq_percent >= 100 and q_type != "mcq" and any(q.get("questionType") == "mcq" for q in effective_pool):
                type_mismatch = True

        needs_reassign = (
            not assigned_id
            or assigned_id not in q_by_id
            or (not is_completed and active_ids and assigned_id not in active_ids)
            or theme_mismatch
            or type_mismatch
        )
        if needs_reassign:
            picked = pick_deterministic_daily(
                today_str,
                slug,
                qs,
                solved_root.get(slug, {}),
                allowed_themes=allowed_themes,
                mcq_percent=mcq_percent,
            )
            if picked:
                entry["assignments"][slug] = picked
                changed = True

    # Sync completedClasses with solvedQuestions for today's pinned assignment?
    # Keep completedClasses explicit when solved on or for today's daily.
    req = [s for s in entry["requiredClasses"] if entry["assignments"].get(s)]
    new_checked = bool(req) and all(s in entry["completedClasses"] for s in req)
    if new_checked != entry["dayChecked"]:
        entry["dayChecked"] = new_checked
        changed = True

    return changed, questions_by_slug


def build_progress_payload(today_str: str) -> Dict[str, Any]:
    cfg = load_config()
    with PROGRESS_LOCK:
        progress = load_progress_raw()
        changed, questions_by_slug = ensure_today_daily(progress, today_str, cfg)
        if changed:
            save_progress_raw(progress)

    solved_root = progress.get("solvedQuestions", {})
    starred_root = progress.get("starredQuestions", {})
    daily_log = progress.get("dailyLog", {})
    today_entry = daily_log.get(today_str, {})

    # Lookup map for question metadata across all classes
    q_lookup: Dict[str, Dict[str, Any]] = {}
    for slug, qs in questions_by_slug.items():
        for q in qs:
            q_lookup[f"{slug}::{q['id']}"] = {
                "id": q["id"],
                "label": q.get("label", q["id"]),
                "topicCode": q.get("topicCode", ""),
                "topicTitle": q.get("topicTitle", ""),
                "difficulty": q.get("difficulty", "medium"),
                "questionType": q.get("questionType", "structured"),
                "paper": q.get("paper"),
                "pdfPaper": q.get("pdfPaper"),
                "totalMarks": q.get("totalMarks", 0),
                "partCount": len(q.get("parts", [])),
            }

    active_slugs = [cls["slug"] for cls in cfg.get("classes", []) if questions_by_slug.get(cls["slug"])]
    selected_slugs = get_selected_daily_classes(progress, active_slugs)
    selected_set = set(selected_slugs)

    daily_cards: List[Dict[str, Any]] = []
    daily_options: List[Dict[str, Any]] = []
    class_stats: Dict[str, Dict[str, Any]] = {}
    class_themes: Dict[str, List[Dict[str, Any]]] = {}

    for cls in cfg.get("classes", []):
        slug = cls["slug"]
        qs = questions_by_slug.get(slug, [])
        active_qs = [q for q in qs if not q.get("archived")]
        archived_qs = [q for q in qs if q.get("archived")]
        theme_counts: Dict[str, int] = {}
        for q in active_qs:
            th = q.get("theme") or "General"
            theme_counts[th] = theme_counts.get(th, 0) + 1
        class_themes[slug] = [
            {"theme": th, "count": cnt}
            for th, cnt in sorted(theme_counts.items())
        ]
        solved_ids = set(solved_root.get(slug, {}).keys())
        starred_ids = set(starred_root.get(slug, {}).keys())
        active_ids = {q["id"] for q in active_qs}
        all_ids = {q["id"] for q in qs}
        solved_valid = len(solved_ids & active_ids)
        starred_valid = len(starred_ids & all_ids)

        class_stats[slug] = {
            "totalQuestions": len(active_qs),
            "archivedQuestions": len(archived_qs),
            "structuredQuestions": sum(1 for q in active_qs if q.get("questionType", "structured") != "mcq"),
            "mcqQuestions": sum(1 for q in active_qs if q.get("questionType") == "mcq"),
            "totalMarks": sum(q.get("totalMarks", 0) for q in active_qs),
            "solvedQuestions": solved_valid,
            "starredQuestions": starred_valid,
        }

        if not cls.get("hasQuestionBank", True):
            continue

        daily_options.append(
            {
                "classSlug": slug,
                "className": cls["name"],
                "shortCode": cls.get("shortCode", slug.upper()),
                "icon": cls.get("icon", "book"),
                "color": cls.get("color", ""),
                "accent": cls.get("accent", "#2c5282"),
                "hasQuestions": bool(qs),
                "selected": slug in selected_set,
            }
        )

        if slug not in selected_set:
            continue

        assigned_id = (today_entry.get("assignments") or {}).get(slug)
        assigned_meta = q_lookup.get(f"{slug}::{assigned_id}") if assigned_id else None
        is_completed_today = slug in (today_entry.get("completedClasses") or [])

        daily_cards.append(
            {
                "classSlug": slug,
                "className": cls["name"],
                "shortCode": cls.get("shortCode", slug.upper()),
                "icon": cls.get("icon", "book"),
                "color": cls.get("color", ""),
                "accent": cls.get("accent", "#2c5282"),
                "accentSoft": cls.get("accentSoft", "rgba(37, 99, 235, 0.14)"),
                "hasQuestions": bool(qs),
                "totalQuestions": len(active_qs),
                "archivedQuestions": len(archived_qs),
                "solvedCount": solved_valid,
                "dailyQuestion": assigned_meta,
                "completedToday": is_completed_today,
                "dailyUrl": (
                    f"/past-papers/?class={urllib.parse.quote(slug)}"
                    f"&q={urllib.parse.quote(assigned_id)}&mode=daily&date={urllib.parse.quote(today_str)}"
                    if assigned_id
                    else None
                ),
                "bankUrl": f"/past-papers/?class={urllib.parse.quote(slug)}",
            }
        )

    # Enrich dailyLog history entries with question labels for calendar inspection
    calendar_log: Dict[str, Any] = {}
    for d_str, rec in daily_log.items():
        if not isinstance(rec, dict):
            continue
        req = rec.get("requiredClasses", [])
        comp = rec.get("completedClasses", [])
        assigns = rec.get("assignments", {})
        items = []
        for s in req:
            qid = assigns.get(s)
            if not qid:
                continue
            cls_info = next((c for c in cfg.get("classes", []) if c["slug"] == s), None)
            qmeta = q_lookup.get(f"{s}::{qid}") or {"id": qid, "label": qid, "topicCode": "", "difficulty": ""}
            items.append(
                {
                    "classSlug": s,
                    "className": cls_info["name"] if cls_info else s,
                    "icon": cls_info.get("icon", "book") if cls_info else "book",
                    "color": cls_info.get("color", "") if cls_info else "",
                    "accent": cls_info.get("accent", "#2c5282") if cls_info else "#2c5282",
                    "questionId": qid,
                    "label": qmeta.get("label", qid),
                    "topicCode": qmeta.get("topicCode", ""),
                    "difficulty": qmeta.get("difficulty", ""),
                    "questionType": qmeta.get("questionType", "structured"),
                    "completed": s in comp,
                    "url": f"/past-papers/?class={urllib.parse.quote(s)}&q={urllib.parse.quote(qid)}&mode=daily&date={urllib.parse.quote(d_str)}",
                }
            )
        calendar_log[d_str] = {
            "requiredClasses": req,
            "completedClasses": comp,
            "dayChecked": bool(rec.get("dayChecked")),
            "items": items,
        }

    streak, total_checked = compute_streak(daily_log, today_str)
    valid_slugs = [c["slug"] for c in cfg.get("classes", [])]
    raw_enrolled = progress.get("enrolledClasses")
    enrolled_classes = (
        [s for s in valid_slugs if s in set(raw_enrolled)]
        if isinstance(raw_enrolled, list)
        else None
    )

    return {
        "today": today_str,
        "todayChecked": bool(today_entry.get("dayChecked")),
        "streak": streak,
        "totalCheckedDays": total_checked,
        "setupCompleted": is_setup_completed(progress),
        "enrolledClasses": enrolled_classes,
        "dailyClasses": selected_slugs,
        "dailyThemes": get_daily_themes_map(progress),
        "dailyMcqPercent": get_daily_mcq_percent(progress),
        "classThemes": class_themes,
        "dailyOptions": daily_options,
        "dailyCards": daily_cards,
        "classStats": class_stats,
        "solvedQuestions": solved_root,
        "starredQuestions": starred_root,
        "calendarLog": calendar_log,
    }


def build_classes_payload(today_str: str) -> Dict[str, Any]:
    cfg = load_config()
    prog = build_progress_payload(today_str)
    solved_root = prog.get("solvedQuestions", {})
    starred_root = prog.get("starredQuestions", {})

    enriched: List[Dict[str, Any]] = []
    total_topics = 0
    total_lessons = 0
    total_slides = 0
    total_past_papers = 0
    total_solved_past_papers = 0

    for cls in cfg.get("classes", []):
        slug = cls["slug"]
        root = resolve_class_root(cls)
        manifest_path = root / "lessons" / "manifest.json"
        lesson_topics: List[Dict[str, Any]] = []
        if manifest_path.exists():
            try:
                manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
                lesson_topics = manifest.get("topics", [])
            except Exception:
                lesson_topics = []

        pp_topics, pp_questions = load_class_past_papers(cls)
        solved_ids = set(solved_root.get(slug, {}).keys())
        starred_ids = set(starred_root.get(slug, {}).keys())
        active_pp = [q for q in pp_questions if not q.get("archived")]
        pp_solved_count = sum(1 for q in active_pp if q["id"] in solved_ids)
        pp_starred_count = sum(1 for q in pp_questions if q["id"] in starred_ids)

        lessons_flat: List[Dict[str, Any]] = []
        merged_topics: Dict[str, Dict[str, Any]] = {}

        for t in lesson_topics:
            tc = t.get("topicCode", "")
            merged_topics[tc] = {
                "topicCode": tc,
                "topicTitle": t.get("topicTitle", ""),
                "lessonCount": len(t.get("lessons", [])),
                "pastPaperCount": 0,
                "pastPaperMarks": 0,
            }
            for l in t.get("lessons", []):
                lessons_flat.append(
                    {
                        "id": l.get("id", ""),
                        "title": l.get("title", ""),
                        "topicCode": l.get("topicCode", tc),
                        "topicTitle": t.get("topicTitle", ""),
                        "lessonNumber": l.get("lessonNumber", 1),
                        "level": l.get("level", "HL"),
                        "goal": l.get("goal", ""),
                        "slideCounts": l.get("slideCounts", {}),
                        "generatedSlides": l.get("generatedSlides", 0),
                        "url": f"/{slug}/dist/{l.get('id', '')}.html",
                    }
                )

        for pt in pp_topics:
            tc = pt["topicCode"]
            if tc not in merged_topics:
                merged_topics[tc] = {
                    "topicCode": tc,
                    "topicTitle": pt["topicTitle"],
                    "theme": pt.get("theme", ""),
                    "section": pt.get("section", "past-paper"),
                    "lessonCount": 0,
                    "pastPaperCount": pt["questionCount"],
                    "pastPaperMarks": pt["totalMarks"],
                }
            else:
                merged_topics[tc]["theme"] = merged_topics[tc].get("theme") or pt.get("theme", "")
                merged_topics[tc]["section"] = pt.get("section", "past-paper")
                merged_topics[tc]["pastPaperCount"] = pt["questionCount"]
                merged_topics[tc]["pastPaperMarks"] = pt["totalMarks"]

        solved_by_topic: Dict[str, int] = {}
        for question in active_pp:
            if question["id"] in solved_ids:
                code = question["topicCode"]
                solved_by_topic[code] = solved_by_topic.get(code, 0) + 1
        for code, topic in merged_topics.items():
            topic["solvedPastPaperCount"] = solved_by_topic.get(code, 0)

        merged_topics_list = sorted(merged_topics.values(), key=lambda x: topic_sort_key(x["topicCode"]))
        cls_slides = sum((l.get("slideCounts") or {}).get("total", 0) for l in lessons_flat)
        cls_pp_count = len(active_pp)
        cls_pp_marks = sum(q.get("totalMarks", 0) for q in active_pp)

        paper_counts = {
            "paper1": sum(1 for q in active_pp if q.get("paper") == "paper1"),
            "paper2": sum(1 for q in active_pp if q.get("paper") == "paper2"),
            "paper3": sum(1 for q in active_pp if q.get("paper") == "paper3"),
            "topic": sum(1 for q in active_pp if q.get("paper") == "topic"),
        }

        theme_groups_map: Dict[str, Dict[str, Any]] = {}
        for mt in merged_topics_list:
            tc = mt["topicCode"]
            if slug == "physics" and "." in tc:
                grp_key = f"Theme {tc.split('.')[0]}"
            elif slug == "chemistry" and len(tc) >= 2 and tc[0] in ("S", "R"):
                grp_key = "Structure" if tc[0] == "S" else "Reactivity"
            else:
                grp_key = mt.get("theme") or tc
            if grp_key not in theme_groups_map:
                theme_groups_map[grp_key] = {"name": grp_key, "topicCount": 0, "pastPaperCount": 0, "lessonCount": 0}
            theme_groups_map[grp_key]["topicCount"] += 1
            theme_groups_map[grp_key]["pastPaperCount"] += mt["pastPaperCount"]
            theme_groups_map[grp_key]["lessonCount"] += mt["lessonCount"]

        total_topics += len(merged_topics_list)
        total_lessons += len(lessons_flat)
        total_slides += cls_slides
        total_past_papers += cls_pp_count
        total_solved_past_papers += pp_solved_count

        enriched.append(
            {
                "slug": slug,
                "name": cls["name"],
                "shortCode": cls.get("shortCode", slug.upper()),
                "icon": cls.get("icon", "book"),
                "color": cls.get("color", ""),
                "accent": cls.get("accent", "#2c5282"),
                "accentSoft": cls.get("accentSoft", "rgba(37, 99, 235, 0.14)"),
                "tagline": cls.get("tagline", ""),
                "layout": cls.get("layout", "standard"),
                "homeUrl": f"/{slug}/",
                "pastPapersUrl": (
                    f"/past-papers/?class={urllib.parse.quote(slug)}"
                    if cls.get("hasQuestionBank", True) else None
                ),
                "starredPapersUrl": (
                    f"/past-papers/?class={urllib.parse.quote(slug)}&starred=1"
                    if cls.get("hasQuestionBank", True) else None
                ),
                "topicCount": len(merged_topics_list),
                "lessonCount": len(lessons_flat),
                "slideCount": cls_slides,
                "pastPaperCount": cls_pp_count,
                "pastPaperMarks": cls_pp_marks,
                "solvedPastPaperCount": pp_solved_count,
                "starredPastPaperCount": pp_starred_count,
                "paperCounts": paper_counts,
                "themeGroups": list(theme_groups_map.values()),
                "topics": merged_topics_list,
                "lessons": lessons_flat,
            }
        )

    return {
        "hubTitle": cfg.get("hubTitle", "IB Teaching Hub"),
        "hubSubtitle": cfg.get("hubSubtitle", ""),
        "stats": {
            "classes": len(enriched),
            "topics": total_topics,
            "lessons": total_lessons,
            "slides": total_slides,
            "pastPapers": total_past_papers,
            "solvedPastPapers": total_solved_past_papers,
            "streak": prog["streak"],
            "checkedDays": prog["totalCheckedDays"],
        },
        "classes": enriched,
    }


class HubHandler(http.server.BaseHTTPRequestHandler):
    def _send_bytes(self, data: bytes, content_type: str, status: int = 200) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def _send_json(self, obj: Any, status: int = 200) -> None:
        payload = json.dumps(obj, ensure_ascii=False, indent=2).encode("utf-8")
        self._send_bytes(payload, "application/json; charset=utf-8", status=status)

    def _send_file(self, file_path: Path) -> None:
        if not file_path.is_file():
            self._send_bytes(b"404 Not Found", "text/plain; charset=utf-8", status=404)
            return
        ctype, _ = mimetypes.guess_type(str(file_path))
        if not ctype:
            ctype = "application/octet-stream"
        if ctype.startswith("text/") or ctype in ("application/json", "application/javascript", "image/svg+xml"):
            ctype = f"{ctype}; charset=utf-8"
        self._send_bytes(file_path.read_bytes(), ctype, status=200)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        req_path = urllib.parse.unquote(parsed.path)

        if req_path == "/api/progress/solve":
            length = int(self.headers.get("Content-Length", "0") or 0)
            raw_body = self.rfile.read(length) if length > 0 else b"{}"
            try:
                body = json.loads(raw_body.decode("utf-8"))
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return

            slug = str(body.get("classSlug", "")).strip()
            qid = str(body.get("questionId", "")).strip()
            solved = bool(body.get("solved", True))
            today_str = normalize_date_str(body.get("date"))

            if not slug or not qid:
                self._send_json({"error": "Missing classSlug or questionId"}, status=400)
                return

            cfg = load_config()
            with PROGRESS_LOCK:
                progress = load_progress_raw()
                ensure_today_daily(progress, today_str, cfg)

                cls_solved = progress.setdefault("solvedQuestions", {}).setdefault(slug, {})
                if solved:
                    existing = cls_solved.get(qid) or {}
                    cls_solved[qid] = {
                        "solvedAt": today_str,
                        "count": int(existing.get("count", 0)) + 1,
                    }
                else:
                    cls_solved.pop(qid, None)

                # Check if this question is today's pinned daily question for this class
                # (Also support marking a specific past date's daily if explicitly opened via ?date=...)
                target_date = normalize_date_str(body.get("dailyDate") or today_str)
                daily_entry = progress.setdefault("dailyLog", {}).get(target_date)
                daily_completed_now = False
                day_checked_now = False

                if isinstance(daily_entry, dict):
                    assigned = (daily_entry.get("assignments") or {}).get(slug)
                    if assigned == qid:
                        comp = daily_entry.setdefault("completedClasses", [])
                        if solved and slug not in comp:
                            comp.append(slug)
                            daily_completed_now = True
                        elif not solved and slug in comp and target_date == today_str:
                            comp.remove(slug)

                        req = [s for s in daily_entry.get("requiredClasses", []) if (daily_entry.get("assignments") or {}).get(s)]
                        was_checked = bool(daily_entry.get("dayChecked"))
                        is_checked = bool(req) and all(s in comp for s in req)
                        daily_entry["dayChecked"] = is_checked
                        day_checked_now = is_checked and not was_checked

                save_progress_raw(progress)

            result = build_progress_payload(today_str)
            result["event"] = {
                "classSlug": slug,
                "questionId": qid,
                "solved": solved,
                "dailyCompletedNow": daily_completed_now,
                "dayCheckedNow": day_checked_now,
            }
            self._send_json(result, status=200)
            return

        if req_path == "/api/progress/star":
            length = int(self.headers.get("Content-Length", "0") or 0)
            raw_body = self.rfile.read(length) if length > 0 else b"{}"
            try:
                body = json.loads(raw_body.decode("utf-8"))
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return

            slug = str(body.get("classSlug", "")).strip()
            qid = str(body.get("questionId", "")).strip()
            starred = bool(body.get("starred", True))
            today_str = normalize_date_str(body.get("date"))

            if not slug or not qid:
                self._send_json({"error": "Missing classSlug or questionId"}, status=400)
                return

            with PROGRESS_LOCK:
                progress = load_progress_raw()
                cls_starred = progress.setdefault("starredQuestions", {}).setdefault(slug, {})
                if starred:
                    cls_starred[qid] = {
                        "starredAt": today_str,
                    }
                else:
                    cls_starred.pop(qid, None)
                save_progress_raw(progress)

            result = build_progress_payload(today_str)
            result["event"] = {
                "classSlug": slug,
                "questionId": qid,
                "starred": starred,
            }
            self._send_json(result, status=200)
            return

        if req_path == "/api/progress/daily-classes":
            length = int(self.headers.get("Content-Length", "0") or 0)
            raw_body = self.rfile.read(length) if length > 0 else b"{}"
            try:
                body = json.loads(raw_body.decode("utf-8"))
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return

            raw_classes = body.get("dailyClasses")
            if not isinstance(raw_classes, list):
                self._send_json({"error": "dailyClasses must be a list"}, status=400)
                return

            today_str = normalize_date_str(body.get("date"))
            cfg = load_config()
            requested_set = {str(s).strip() for s in raw_classes if str(s).strip()}
            selected = [c["slug"] for c in cfg.get("classes", []) if c["slug"] in requested_set]

            with PROGRESS_LOCK:
                progress = load_progress_raw()
                progress["dailyClasses"] = selected
                ensure_today_daily(progress, today_str, cfg)
                save_progress_raw(progress)

            result = build_progress_payload(today_str)
            self._send_json(result, status=200)
            return

        if req_path == "/api/progress/preferences":
            length = int(self.headers.get("Content-Length", "0") or 0)
            raw_body = self.rfile.read(length) if length > 0 else b"{}"
            try:
                body = json.loads(raw_body.decode("utf-8"))
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return

            today_str = normalize_date_str(body.get("date"))
            cfg = load_config()
            valid_slugs = [c["slug"] for c in cfg.get("classes", [])]
            valid_set = set(valid_slugs)

            with PROGRESS_LOCK:
                progress = load_progress_raw()
                if "setupCompleted" in body:
                    progress["setupCompleted"] = bool(body["setupCompleted"])
                if "enrolledClasses" in body:
                    raw_en = body["enrolledClasses"]
                    if raw_en is None:
                        progress.pop("enrolledClasses", None)
                    elif isinstance(raw_en, list):
                        req_set = {str(s).strip() for s in raw_en if str(s).strip()}
                        progress["enrolledClasses"] = [s for s in valid_slugs if s in req_set]
                if "dailyClasses" in body and isinstance(body["dailyClasses"], list):
                    req_set = {str(s).strip() for s in body["dailyClasses"] if str(s).strip()}
                    progress["dailyClasses"] = [s for s in valid_slugs if s in req_set]
                if "dailyThemes" in body and isinstance(body["dailyThemes"], dict):
                    cleaned_themes: Dict[str, List[str]] = {}
                    for slug, th_list in body["dailyThemes"].items():
                        if slug in valid_set and isinstance(th_list, list):
                            vals = [str(t).strip() for t in th_list if str(t).strip()]
                            if vals:
                                cleaned_themes[slug] = vals
                    progress["dailyThemes"] = cleaned_themes
                if "dailyMcqPercent" in body:
                    raw_pct = body["dailyMcqPercent"]
                    if isinstance(raw_pct, (int, float)) and not isinstance(raw_pct, bool):
                        progress["dailyMcqPercent"] = max(0, min(100, int(raw_pct)))
                ensure_today_daily(progress, today_str, cfg)
                save_progress_raw(progress)

            result = build_progress_payload(today_str)
            self._send_json(result, status=200)
            return

        self._send_json({"error": "Not Found"}, status=404)

    def do_GET(self) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        req_path = urllib.parse.unquote(parsed.path)
        qs_params = urllib.parse.parse_qs(parsed.query)
        today_str = normalize_date_str((qs_params.get("date") or [None])[0])

        # 1. Root homepage
        if req_path in ("/", "/index.html"):
            self._send_file(HUB_ROOT / "index.html")
            return

        if req_path in {
            "/shared/tokens.css",
            "/shared/icons.js",
            "/shared/offline-runtime.js",
            "/shared/setup-wizard.js",
            "/shared/product-tour.js",
            "/shared/pdf-catalog.json",
            "/shared/pdf-drawer.css",
            "/shared/pdf-drawer.js",
            "/shared/pdfjs/pdf.min.js",
            "/shared/pdfjs/pdf.worker.min.js",
            "/subject-library/library.css",
            "/subject-library/library.js",
            "/subject-library/science.js",
            "/subject-library/math-aa.js",
        }:
            self._send_file(HUB_ROOT / req_path.lstrip("/"))
            return

        # 2. Shared Past Paper Viewer routes
        if req_path == "/past-papers":
            self.send_response(301)
            loc = "/past-papers/" + (f"?{parsed.query}" if parsed.query else "")
            self.send_header("Location", loc)
            self.end_headers()
            return

        if req_path == "/past-papers/pdfs":
            self.send_response(301)
            loc = "/past-papers/pdfs/" + (f"?{parsed.query}" if parsed.query else "")
            self.send_header("Location", loc)
            self.end_headers()
            return

        if req_path.startswith("/past-papers/"):
            if req_path == "/past-papers/pdf-library/index.html" and not (PDF_LIBRARY / "files").is_dir():
                self._send_bytes(
                    b'<p>The local past-paper PDFs are not installed.</p><a href="/past-papers/">Back to practice</a>',
                    "text/html; charset=utf-8",
                )
                return
            rel = req_path[len("/past-papers/"):]
            pp_root = (HUB_ROOT / "past-papers").resolve()
            if rel in ("pdfs", "pdfs/"):
                rel = "pdfs/index.html"
            target = (pp_root / ("viewer.html" if not rel or rel == "index.html" else rel)).resolve()
            try:
                target.relative_to(pp_root)
            except ValueError:
                self._send_bytes(b"403 Forbidden", "text/plain; charset=utf-8", status=403)
                return
            self._send_file(target)
            return

        if req_path == "/api/pdf-library":
            req_class = (qs_params.get("class") or [""])[0].strip()
            self._send_json(build_pdf_library_payload(req_class))
            return

        if req_path == "/api/pdf-file":
            src = (qs_params.get("source") or [""])[0].strip()
            rel_path = (qs_params.get("path") or [""])[0].strip()
            target = resolve_managed_pdf(src, rel_path)
            if not target:
                self._send_json({"error": "PDF not found"}, status=404)
                return
            self._send_file(target)
            return

        if req_path == "/api/pdf-proxy":
            raw_url = (qs_params.get("url") or [""])[0].strip()
            try:
                status, out_headers, body = proxy_ibdocs_pdf(raw_url, self.headers.get("Range"))
                self.send_response(status)
                for k, v in out_headers.items():
                    self.send_header(k, v)
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except PermissionError as exc:
                self._send_json({"error": str(exc)}, status=403)
            except urllib.error.HTTPError as exc:
                self._send_json({"error": f"Upstream returned {exc.code}"}, status=404 if exc.code == 404 else 502)
            except Exception as exc:
                self._send_json({"error": f"Proxy failed: {exc}"}, status=502)
            return

        if req_path == "/api/pdf-pages":
            raw_file = (qs_params.get("file") or [""])[0].strip()
            try:
                payload = get_or_render_pdf_pages(raw_file)
                self._send_json(payload)
            except FileNotFoundError as exc:
                self._send_json({"error": str(exc)}, status=404)
            except ValueError as exc:
                self._send_json({"error": str(exc)}, status=400)
            except Exception as exc:
                self._send_json({"error": f"Failed to render PDF: {exc}"}, status=500)
            return

        # 3. API: classes & lessons + past paper counts
        if req_path == "/api/classes":
            self._send_json(build_classes_payload(today_str))
            return

        # 4. API: offline progress & daily assignments
        if req_path == "/api/progress":
            self._send_json(build_progress_payload(today_str))
            return

        # 5. API: past paper questions bank
        if req_path == "/api/past-papers":
            cfg = load_config()
            req_class = (qs_params.get("class") or [""])[0].strip()
            req_topics_set = set()
            for raw_t in qs_params.get("topic", []) + qs_params.get("topics", []):
                for item in str(raw_t).split(","):
                    cleaned = item.strip()
                    if cleaned:
                        req_topics_set.add(cleaned)
            req_themes_set = set()
            for raw_th in qs_params.get("theme", []) + qs_params.get("themes", []):
                for item in str(raw_th).split(","):
                    cleaned = item.strip()
                    if cleaned:
                        req_themes_set.add(cleaned)
            req_paper = (qs_params.get("paper") or [""])[0].strip().lower()
            req_section = (qs_params.get("section") or [""])[0].strip().lower()
            req_tag = (qs_params.get("tag") or [""])[0].strip().lower()

            classes_cfg = [c for c in cfg.get("classes", []) if c.get("hasQuestionBank", True)]
            if req_class:
                cls = next((c for c in classes_cfg if c["slug"] == req_class), None)
                if cls is None:
                    self._send_json({"error": f"Unknown class '{req_class}'"}, status=404)
                    return
                topics, questions = load_class_past_papers(cls)
                if req_topics_set or req_themes_set:
                    questions = [
                        q for q in questions
                        if (q.get("topicCode") in req_topics_set) or (q.get("theme") in req_themes_set)
                    ]
                if req_paper:
                    questions = [q for q in questions if q.get("paper") == req_paper]
                if req_section:
                    questions = [q for q in questions if q.get("section") == req_section]
                if req_tag:
                    questions = [
                        q for q in questions
                        if any(req_tag in str(st).lower() for st in (q.get("subtopics") or []))
                    ]
                self._send_json(
                    {
                        "class": {
                            "slug": cls["slug"],
                            "name": cls["name"],
                            "shortCode": cls.get("shortCode", cls["slug"].upper()),
                            "icon": cls.get("icon", "book"),
                            "color": cls.get("color", ""),
                            "accent": cls.get("accent", "#2c5282"),
                            "accentSoft": cls.get("accentSoft", "rgba(37, 99, 235, 0.14)"),
                            "layout": cls.get("layout", "standard"),
                            "homeUrl": f"/{cls['slug']}/",
                        },
                        "allClasses": [
                            {
                                "slug": c["slug"],
                                "name": c["name"],
                                "icon": c.get("icon", "book"),
                                "color": c.get("color", ""),
                                "accent": c.get("accent", "#2c5282"),
                                "layout": c.get("layout", "standard"),
                            }
                            for c in classes_cfg
                        ],
                        "topics": topics,
                        "questions": questions,
                    }
                )
                return

            # No class filter: return summary across all classes
            out = []
            for c in classes_cfg:
                topics, questions = load_class_past_papers(c)
                out.append(
                    {
                        "slug": c["slug"],
                        "name": c["name"],
                        "icon": c.get("icon", "📚"),
                        "topics": topics,
                        "questionCount": len(questions),
                    }
                )
            self._send_json({"classes": out})
            return

        # 6. API: pick a random past paper question
        if req_path == "/api/past-papers/random":
            cfg = load_config()
            req_class = (qs_params.get("class") or [""])[0].strip()
            req_topics_set = set()
            for raw_t in qs_params.get("topic", []) + qs_params.get("topics", []):
                for item in str(raw_t).split(","):
                    cleaned = item.strip()
                    if cleaned:
                        req_topics_set.add(cleaned)
            req_themes_set = set()
            for raw_th in qs_params.get("theme", []) + qs_params.get("themes", []):
                for item in str(raw_th).split(","):
                    cleaned = item.strip()
                    if cleaned:
                        req_themes_set.add(cleaned)
            req_type = (qs_params.get("type") or [""])[0].strip().lower()
            req_paper = (qs_params.get("paper") or [""])[0].strip().lower()
            req_section = (qs_params.get("section") or [""])[0].strip().lower()
            req_tag = (qs_params.get("tag") or [""])[0].strip().lower()
            include_archived = (qs_params.get("includeArchived") or ["0"])[0].strip() in ("1", "true", "yes")
            use_saved_themes = (qs_params.get("useSavedThemes") or ["0"])[0].strip() in ("1", "true", "yes")
            exclude_id = (qs_params.get("exclude") or [""])[0].strip()

            classes_cfg = cfg.get("classes", [])
            target_classes = (
                [c for c in classes_cfg if c["slug"] == req_class] if req_class else classes_cfg
            )

            prog = build_progress_payload(today_str)
            if use_saved_themes and req_class and not req_topics_set and not req_themes_set:
                saved_themes = (prog.get("dailyThemes") or {}).get(req_class) or []
                req_themes_set.update(saved_themes)
            solved_root = prog.get("solvedQuestions", {})
            today_assigns = {
                card["classSlug"]: (card["dailyQuestion"]["id"] if card["dailyQuestion"] else None)
                for card in prog.get("dailyCards", [])
            }

            candidates: List[Dict[str, Any]] = []
            for c in target_classes:
                _, qs = load_class_past_papers(c)
                if req_topics_set or req_themes_set:
                    qs = [
                        q for q in qs
                        if (q.get("topicCode") in req_topics_set) or (q.get("theme") in req_themes_set)
                    ]
                if req_type in ("structured", "mcq"):
                    qs = [q for q in qs if q.get("questionType", "structured") == req_type]
                if req_paper in ("paper1", "paper2", "paper3", "topic"):
                    qs = [q for q in qs if q.get("paper") == req_paper]
                if req_section in ("past-paper", "topic-practice"):
                    qs = [q for q in qs if q.get("section") == req_section]
                if req_tag:
                    qs = [
                        q for q in qs
                        if any(req_tag in str(st).lower() for st in (q.get("subtopics") or []))
                    ]
                candidates.extend(qs)

            if not include_archived:
                active_candidates = [q for q in candidates if not q.get("archived")]
                if active_candidates:
                    candidates = active_candidates

            if not candidates:
                self._send_json({"error": "No past paper questions available for this filter"}, status=404)
                return

            # Prefer non-excluded, non-daily, unsolved questions when multiple choices exist
            pool = [q for q in candidates if q["id"] != exclude_id] or candidates
            non_daily = [q for q in pool if q["id"] != today_assigns.get(q["classSlug"])]
            if non_daily:
                pool = non_daily
            unsolved = [q for q in pool if q["id"] not in (solved_root.get(q["classSlug"]) or {})]
            if unsolved:
                pool = unsolved

            if req_class == "physics":
                pool = [q for q in pool if q.get("parts")] or pool

            picked = random.choice(pool)
            self._send_json(
                {
                    "classSlug": picked["classSlug"],
                    "questionId": picked["id"],
                    "topicCode": picked["topicCode"],
                    "questionType": picked.get("questionType", "structured"),
                    "label": picked.get("label", picked["id"]),
                    "url": f"/past-papers/?class={urllib.parse.quote(picked['classSlug'])}&q={urllib.parse.quote(picked['id'])}&mode=random",
                }
            )
            return

        # 7. Class-scoped routes: /<slug> or /<slug>/...
        parts = [p for p in req_path.split("/") if p]
        if parts:
            slug = parts[0]
            cfg = load_config()
            cls = next((c for c in cfg.get("classes", []) if c["slug"] == slug), None)
            if cls is not None:
                if req_path == f"/{slug}":
                    self.send_response(301)
                    self.send_header("Location", f"/{slug}/")
                    self.end_headers()
                    return

                cls_root = resolve_class_root(cls)
                rel_parts = parts[1:]
                if not rel_parts or (len(rel_parts) == 1 and rel_parts[0] == "index.html"):
                    target = cls_root / "src" / "library.html"
                else:
                    target = (cls_root / Path(*rel_parts)).resolve()
                    try:
                        target.relative_to(cls_root)
                    except ValueError:
                        self._send_bytes(b"403 Forbidden", "text/plain; charset=utf-8", status=403)
                        return

                self._send_file(target)
                return

        self._send_bytes(b"404 Not Found", "text/plain; charset=utf-8", status=404)


def main() -> int:
    cfg = load_config()
    default_port = int(cfg.get("port", 8765))

    parser = argparse.ArgumentParser(description="Serve the unified IB Teaching Hub.")
    parser.add_argument("--port", type=int, default=default_port, help=f"Port (default: {default_port})")
    args = parser.parse_args()

    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", args.port), HubHandler) as httpd:
        print(f"IB Teaching Hub running at http://127.0.0.1:{args.port}/")
        for c in cfg.get("classes", []):
            print(f"  - {c['name']}: http://127.0.0.1:{args.port}/{c['slug']}/")
        print(f"  - Past Papers Viewer: http://127.0.0.1:{args.port}/past-papers/")
        print("Press Ctrl+C to stop.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nHub server stopped.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
