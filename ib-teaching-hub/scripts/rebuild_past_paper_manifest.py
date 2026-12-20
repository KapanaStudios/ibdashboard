#!/usr/bin/env python3
"""
Validate past-paper JSON packs inside a class directory's `past-papers/` folder
and rebuild `past-papers/manifest.json`.

Usage:
  python3 rebuild_past_paper_manifest.py /path/to/ib-chemistry-presenter
  python3 rebuild_past_paper_manifest.py --all
"""

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Tuple
from urllib.parse import urlsplit

HUB_ROOT = Path(__file__).resolve().parent.parent
CLASSES_CONFIG = HUB_ROOT / "classes.json"

VALID_DIFFICULTIES = {"easy", "medium", "hard", "sl", "hl", "unrated"}
VALID_QUESTION_TYPES = {"structured", "mcq"}
VALID_PAPERS = {"paper1", "paper2", "paper3", "topic"}
VALID_SECTIONS = {"past-paper", "topic-practice"}

MD_PIPE_TABLE_RE = re.compile(r"\|[^\n]+\|\s*\n\s*\|[\s:\-|]+\|")
RAW_TABLE_TAG_RE = re.compile(r"(<table\b|\\begin\{tabular\})", re.IGNORECASE)
PART_LOCAL_CTX_RE = re.compile(
    r"(?:^|\W)(?:in|for)\s+part\s+\([a-z]\)|\*\*\([a-z]\)\*\*",
    re.IGNORECASE,
)


def validate_rich_text(text: Any, loc: str, errors: List[str]) -> None:
    if not text or not isinstance(text, str):
        return
    if MD_PIPE_TABLE_RE.search(text):
        errors.append(
            f"{loc}: raw Markdown pipe table found in text; use structured 'table: {{headers, rows}}' instead"
        )
    if RAW_TABLE_TAG_RE.search(text):
        errors.append(
            f"{loc}: raw HTML/LaTeX table found in text; use structured 'table: {{headers, rows}}' instead"
        )


def infer_question_type(q: Dict[str, Any]) -> str:
    raw = str(q.get("questionType", "")).strip().lower()
    if raw in VALID_QUESTION_TYPES:
        return raw
    if any(isinstance(p.get("options"), list) and p.get("options") for p in q.get("parts", [])):
        return "mcq"
    return "structured"


def infer_paper(q: Dict[str, Any], pack: Dict[str, Any]) -> str:
    raw = str(q.get("paper") or pack.get("paper") or "").strip().lower()
    if q.get("pdfUrl") and raw in {"1", "1a", "1b", "2", "3"}:
        return f"paper{raw[0]}"
    if raw in VALID_PAPERS:
        return raw
    if infer_question_type(q) == "mcq":
        return "paper1"
    return "paper2"


def infer_section(q: Dict[str, Any], pack: Dict[str, Any]) -> str:
    raw = str(q.get("section") or pack.get("section") or "").strip().lower()
    if raw in VALID_SECTIONS:
        return raw
    if infer_paper(q, pack) == "topic":
        return "topic-practice"
    return "past-paper"


def validate_media_list(
    media_list: Any, class_root: Path, loc: str, errors: List[str]
) -> None:
    if not media_list:
        return
    if not isinstance(media_list, list):
        errors.append(f"{loc}: media must be a list")
        return
    for idx, item in enumerate(media_list):
        if not isinstance(item, dict):
            errors.append(f"{loc}.media[{idx}]: must be an object")
            continue
        src = item.get("src", "")
        if not src:
            errors.append(f"{loc}.media[{idx}]: missing 'src'")
            continue
        asset_path = (class_root / src).resolve()
        try:
            asset_path.relative_to(class_root.resolve())
        except ValueError:
            errors.append(f"{loc}.media[{idx}]: path escapes class root: {src}")
            continue
        if not asset_path.is_file():
            errors.append(f"{loc}.media[{idx}]: missing asset file: {src}")


def validate_pack(pack_path: Path, class_root: Path) -> Tuple[Dict[str, Any], List[str]]:
    errors: List[str] = []
    try:
        data = json.loads(pack_path.read_text(encoding="utf-8"))
    except Exception as exc:
        return {}, [f"{pack_path.name}: invalid JSON ({exc})"]

    for field in ("topicCode", "topicTitle", "questions"):
        if not data.get(field):
            errors.append(f"{pack_path.name}: missing required field '{field}'")

    questions = data.get("questions", [])
    if not isinstance(questions, list):
        errors.append(f"{pack_path.name}: 'questions' must be a list")
        return data, errors

    seen_ids = set()
    for qi, q in enumerate(questions):
        qloc = f"{pack_path.name}:questions[{qi}]"
        qid = q.get("id", "")
        if not qid:
            errors.append(f"{qloc}: missing 'id'")
        elif qid in seen_ids:
            errors.append(f"{qloc}: duplicate question id '{qid}'")
        seen_ids.add(qid)

        diff = str(q.get("difficulty", "medium")).lower()
        if diff not in VALID_DIFFICULTIES:
            errors.append(f"{qloc} ({qid}): invalid difficulty '{diff}'")

        raw_qtype = q.get("questionType")
        if raw_qtype is not None and str(raw_qtype).strip().lower() not in VALID_QUESTION_TYPES:
            errors.append(f"{qloc} ({qid}): invalid questionType '{raw_qtype}'")

        validate_media_list(q.get("media"), class_root, f"{qloc} ({qid})", errors)
        validate_rich_text(q.get("context"), f"{qloc} ({qid}).context", errors)
        validate_rich_text(q.get("stem"), f"{qloc} ({qid}).stem", errors)

        parts = q.get("parts", [])
        if (
            isinstance(parts, list)
            and len(parts) > 1
            and isinstance(q.get("context"), str)
            and PART_LOCAL_CTX_RE.search(q["context"])
        ):
            errors.append(
                f"{qloc} ({qid}).context: part-specific data/marker found in top-level context; move to part.context/part.table/part.media"
            )
        if parts == [] and isinstance(q.get("pdfUrl"), str):
            url = urlsplit(q["pdfUrl"])
            if (
                url.scheme == "https"
                and url.netloc == "ibdocs.re"
                and url.path.startswith("/p/")
                and url.path.lower().endswith(".pdf")
                and re.fullmatch(r"page=[1-9]\d*", url.fragment)
            ):
                continue
        if not isinstance(parts, list) or not parts:
            errors.append(f"{qloc} ({qid}): must have at least one part")
            continue

        part_marks_sum = 0
        for pi, part in enumerate(parts):
            ploc = f"{qloc} ({qid}).parts[{pi}]"
            if not part.get("prompt"):
                errors.append(f"{ploc}: missing 'prompt'")
            else:
                validate_rich_text(part.get("prompt"), f"{ploc}.prompt", errors)
            validate_rich_text(part.get("context"), f"{ploc}.context", errors)
            marks = part.get("marks", 0)
            if isinstance(marks, (int, float)):
                part_marks_sum += int(marks)
            validate_media_list(part.get("media"), class_root, ploc, errors)

            options = part.get("options")
            if options is not None:
                if not isinstance(options, list) or len(options) < 2:
                    errors.append(f"{ploc}: 'options' must be a list of at least 2 choices")
                else:
                    opt_keys = set()
                    for oi, opt in enumerate(options):
                        if not isinstance(opt, dict) or not opt.get("key") or not opt.get("text"):
                            errors.append(f"{ploc}.options[{oi}]: each option requires 'key' and 'text'")
                        else:
                            opt_keys.add(str(opt["key"]).strip().upper())
                            validate_rich_text(opt.get("text"), f"{ploc}.options[{oi}].text", errors)
                    corr = str(part.get("correctOption", "")).strip().upper()
                    if not corr or corr not in opt_keys:
                        errors.append(f"{ploc}: 'correctOption' ({corr!r}) must match an option key {sorted(opt_keys)}")

            steps = part.get("steps", [])
            if not isinstance(steps, list) or not steps:
                errors.append(f"{ploc}: must have at least one solution step")
            else:
                for si, step in enumerate(steps):
                    sloc = f"{ploc}.steps[{si}]"
                    if not step.get("label"):
                        errors.append(f"{sloc}: missing 'label'")
                    if not step.get("explanation") and not step.get("math") and not step.get("media"):
                        errors.append(f"{sloc}: step must contain explanation, math, or media")
                    validate_rich_text(step.get("explanation"), f"{sloc}.explanation", errors)
                    validate_media_list(step.get("media"), class_root, sloc, errors)

        declared_total = q.get("totalMarks")
        if declared_total is not None and int(declared_total) != part_marks_sum:
            errors.append(
                f"{qloc} ({qid}): totalMarks ({declared_total}) != sum of part marks ({part_marks_sum})"
            )

    return data, errors


def rebuild_for_class(class_root: Path) -> Tuple[int, int, List[str]]:
    pp_dir = class_root / "past-papers"
    pp_dir.mkdir(parents=True, exist_ok=True)
    (pp_dir / "assets").mkdir(parents=True, exist_ok=True)

    pack_files = sorted(p for p in pp_dir.glob("*.json") if p.name != "manifest.json")
    all_errors: List[str] = []
    topics_map: Dict[str, Dict[str, Any]] = {}
    global_ids = set()

    for pf in pack_files:
        data, errs = validate_pack(pf, class_root)
        all_errors.extend(errs)
        if errs:
            continue

        tcode = data["topicCode"]
        ttitle = data["topicTitle"]
        theme = data.get("theme", "")
        pack_archived = bool(data.get("archived", False))
        pack_archive_note = data.get("archiveNote", "")

        if tcode not in topics_map:
            topics_map[tcode] = {
                "topicCode": tcode,
                "topicTitle": ttitle,
                "theme": theme,
                "packs": [],
                "questionCount": 0,
                "totalMarks": 0,
                "archivedQuestionCount": 0,
                "archivedTotalMarks": 0,
                "difficultyCounts": {"easy": 0, "medium": 0, "hard": 0},
                "typeCounts": {"structured": 0, "mcq": 0},
                "paperCounts": {"paper1": 0, "paper2": 0, "paper3": 0, "topic": 0},
                "section": infer_section({}, data),
                "questions": [],
            }

        topic_entry = topics_map[tcode]
        pack_questions = data.get("questions", [])
        pack_marks = 0

        for q in pack_questions:
            qid = q["id"]
            if qid in global_ids:
                all_errors.append(f"{pf.name}: duplicate question id across packs: '{qid}'")
                continue
            global_ids.add(qid)

            diff = str(q.get("difficulty", "medium")).lower()
            qtype = infer_question_type(q)
            qpaper = infer_paper(q, data)
            qsection = infer_section(q, data)
            qmarks = int(q.get("totalMarks") or sum(int(p.get("marks", 0)) for p in q.get("parts", [])))
            q_archived = bool(q.get("archived") or pack_archived)
            pack_marks += qmarks
            if q_archived:
                topic_entry["archivedQuestionCount"] += 1
                topic_entry["archivedTotalMarks"] += qmarks
            else:
                topic_entry["questionCount"] += 1
                topic_entry["totalMarks"] += qmarks
                topic_entry["difficultyCounts"][diff] = topic_entry["difficultyCounts"].get(diff, 0) + 1
                topic_entry["typeCounts"][qtype] = topic_entry["typeCounts"].get(qtype, 0) + 1
                topic_entry["paperCounts"][qpaper] = topic_entry["paperCounts"].get(qpaper, 0) + 1

            topic_entry["questions"].append(
                {
                    "id": qid,
                    "label": q.get("label", qid),
                    "difficulty": diff,
                    "questionType": qtype,
                    "paper": qpaper,
                    "section": qsection,
                    "totalMarks": qmarks,
                    "partCount": len(q.get("parts", [])),
                    "subtopics": q.get("subtopics", []),
                    "archived": q_archived,
                    "hasMedia": bool(
                        q.get("media")
                        or any(p.get("media") for p in q.get("parts", []))
                        or any(
                            st.get("media")
                            for p in q.get("parts", [])
                            for st in p.get("steps", [])
                        )
                    ),
                    "source": q.get("source") or data.get("source", ""),
                    "packFile": f"past-papers/{pf.name}",
                }
            )

        topic_entry["packs"].append(
            {
                "id": pf.stem,
                "file": f"past-papers/{pf.name}",
                "source": data.get("source", ""),
                "archived": pack_archived,
                "archiveNote": pack_archive_note,
                "questionCount": len(pack_questions),
                "totalMarks": pack_marks,
            }
        )

    for t in topics_map.values():
        t["questions"].sort(key=lambda item: (1 if item.get("archived") else 0))

    topics_list = sorted(topics_map.values(), key=lambda t: t["topicCode"])
    total_questions = sum(t["questionCount"] for t in topics_list)
    total_marks = sum(t["totalMarks"] for t in topics_list)
    archived_questions = sum(t["archivedQuestionCount"] for t in topics_list)
    archived_marks = sum(t["archivedTotalMarks"] for t in topics_list)

    manifest = {
        "schemaVersion": 1,
        "totalQuestions": total_questions,
        "totalMarks": total_marks,
        "archivedQuestions": archived_questions,
        "archivedMarks": archived_marks,
        "topics": topics_list,
    }

    manifest_path = pp_dir / "manifest.json"
    if not all_errors:
        manifest_path.write_text(
            json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )

    return total_questions, total_marks, all_errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate & rebuild past-papers manifests.")
    parser.add_argument("class_root", nargs="?", help="Path to a class root folder")
    parser.add_argument("--all", action="store_true", help="Rebuild all classes from classes.json")
    args = parser.parse_args()

    targets: List[Tuple[str, Path]] = []
    if args.all:
        cfg = json.loads(CLASSES_CONFIG.read_text(encoding="utf-8"))
        for cls in cfg.get("classes", []):
            if not cls.get("hasQuestionBank", True):
                continue
            targets.append((cls["name"], (HUB_ROOT / cls["root"]).resolve()))
    elif args.class_root:
        p = Path(args.class_root).resolve()
        targets.append((p.name, p))
    else:
        parser.error("Provide a class_root path or --all")

    had_errors = False
    for name, root in targets:
        q_count, m_count, errs = rebuild_for_class(root)
        if errs:
            had_errors = True
            print(f"✗ {name}: {len(errs)} validation error(s):", file=sys.stderr)
            for e in errs:
                print(f"  - {e}", file=sys.stderr)
        else:
            print(f"✓ {name}: {q_count} past-paper question(s), {m_count} marks indexed")

    return 1 if had_errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
