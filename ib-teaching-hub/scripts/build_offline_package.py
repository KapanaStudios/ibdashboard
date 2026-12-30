#!/usr/bin/env python3
"""
Build a 100% self-contained, serverless offline static bundle of the IB Teaching Hub
for iPhone / iPad (or any offline browser).

Outputs:
  - dist-offline/IB-Teaching-Hub-Offline/            (unzipped folder)
  - dist-offline/IB-Teaching-Hub-iPhone-Offline.zip  (ready to AirDrop / send to iPhone)

No Python server, internet connection, or nearby computer is required to run the
generated bundle. All /api/* endpoints and inline SVG fetches are served in-browser
by shared/offline-runtime.js + offline-data/*.js with localStorage persistence.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import sys
import zipfile
from pathlib import Path
from typing import Any, Dict, List, Set

SCRIPT_DIR = Path(__file__).resolve().parent
HUB_ROOT = SCRIPT_DIR.parent
REPO_ROOT = HUB_ROOT.parent
sys.path.insert(0, str(HUB_ROOT))

import serve  # noqa: E402


DEFAULT_OUT_ROOT = REPO_ROOT / "dist-offline"
BUNDLE_FOLDER_NAME = "IB-Teaching-Hub-Offline"
ZIP_FILE_NAME = "IB-Teaching-Hub-iPhone-Offline.zip"


def js_json(obj: Any) -> str:
    """Serialize JSON safely for embedding inside a <script> / .js file."""
    text = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    return (
        text.replace("\u2028", "\\u2028")
        .replace("\u2029", "\\u2029")
        .replace("</", "<\\/")
    )


def root_prefix_for_depth(depth: int) -> str:
    return "./" if depth == 0 else "../" * depth


def rewrite_root_url(raw_url: str, root_prefix: str, known_slugs: Set[str]) -> str:
    """Convert a hub root-relative URL ('/...') to a depth-relative URL with explicit index.html."""
    if not raw_url.startswith("/") or raw_url.startswith("//"):
        return raw_url

    path_part = raw_url
    hash_part = ""
    if "#" in path_part:
        path_part, hash_rest = path_part.split("#", 1)
        hash_part = "#" + hash_rest
    query_part = ""
    if "?" in path_part:
        path_part, query_rest = path_part.split("?", 1)
        query_part = "?" + query_rest

    if path_part in ("/", "/index.html"):
        return f"{root_prefix}index.html{query_part}{hash_part}"
    if path_part in ("/past-papers", "/past-papers/", "/past-papers/index.html"):
        return f"{root_prefix}past-papers/index.html{query_part}{hash_part}"
    if path_part in ("/past-papers/pdf-library", "/past-papers/pdf-library/"):
        return f"{root_prefix}past-papers/pdf-library/index.html{query_part}{hash_part}"
    if path_part in ("/past-papers/pdfs", "/past-papers/pdfs/"):
        return f"{root_prefix}past-papers/pdfs/index.html{query_part}{hash_part}"

    trimmed = path_part.lstrip("/")
    segs = [s for s in trimmed.split("/") if s]
    if len(segs) == 1 and segs[0] in known_slugs:
        return f"{root_prefix}{segs[0]}/index.html{query_part}{hash_part}"

    trimmed = trimmed.replace("/.page-cache/", "/page-cache/")
    return f"{root_prefix}{trimmed}{query_part}{hash_part}"


def rewrite_html(
    html: str,
    depth: int,
    known_slugs: Set[str],
    inject_runtime: bool = True,
) -> str:
    """Rewrite root-relative href/src attributes and inject the offline runtime scripts."""
    rp = root_prefix_for_depth(depth)

    # Rewrite href="/..." and src="/..."
    def repl_attr(match: re.Match[str]) -> str:
        attr = match.group(1)
        quote = match.group(2)
        val = match.group(3)
        if not val.startswith("/") or val.startswith("//"):
            return match.group(0)
        return f"{attr}={quote}{rewrite_root_url(val, rp, known_slugs)}{quote}"

    out = re.sub(r"""(\b(?:href|src))=(["'])(/[^"']*)\2""", repl_attr, html)

    # Rewrite explicit relative directory links like href="../" -> href="../index.html"
    out = re.sub(r"""href=(["'])\.\./\1""", r'href=\1../index.html\1', out)

    if inject_runtime:
        bootstrap = (
            f'\n  <script>window.__IB_ROOT__ = "{rp}";</script>'
            f'\n  <script src="{rp}offline-data/core.js"></script>'
            f'\n  <script src="{rp}shared/offline-runtime.js"></script>'
        )
        # Insert right after <meta name="viewport"...> if present, else right after <head>
        m_vp = re.search(r"<meta[^>]+name=[\"']viewport[\"'][^>]*>", out, re.IGNORECASE)
        if m_vp:
            idx = m_vp.end()
            out = out[:idx] + bootstrap + out[idx:]
        else:
            out = re.sub(r"(<head\b[^>]*>)", r"\1" + bootstrap, out, count=1, flags=re.IGNORECASE)

    return out


def rewrite_lesson_html(html: str) -> str:
    """Adapt compiled standalone lesson presentations (<slug>/dist/*.html) for offline links."""
    out = html.replace('href="/shared/tokens.css"', 'href="../../shared/tokens.css"')
    out = out.replace("href='/shared/tokens.css'", "href='../../shared/tokens.css'")
    # Always render Hub & Library back buttons even on file://
    out = out.replace(
        "const backLinkHtml = window.location.protocol.startsWith('http')",
        "const backLinkHtml = true",
    )
    out = out.replace('<a href="/" class="icon-btn"', '<a href="../../index.html" class="icon-btn"')
    out = out.replace('<a href="../" class="icon-btn"', '<a href="../index.html" class="icon-btn"')
    return out


def collect_pdf_pages() -> Dict[str, Any]:
    """Ensure all local PDFs in pdf-library/files/ are pre-rendered and return metadata."""
    pdf_pages: Dict[str, Any] = {}
    if not serve.PDF_FILES_DIR.is_dir():
        return pdf_pages

    for pdf_path in sorted(serve.PDF_FILES_DIR.rglob("*.pdf")):
        rel = pdf_path.relative_to(serve.PDF_FILES_DIR).as_posix()
        try:
            payload = serve.get_or_render_pdf_pages(rel)
            pdf_pages[rel] = {
                "pageCount": payload["pageCount"],
                "pages": [
                    p.lstrip("/").replace("/.page-cache/", "/page-cache/")
                    for p in payload["pages"]
                ],
                "pdfUrl": payload["pdfUrl"].lstrip("/"),
            }
        except Exception as exc:
            print(f"  [warn] Could not pre-render PDF {rel}: {exc}")
    return pdf_pages


def build_readme_text() -> str:
    return """IB Teaching Hub — Offline iPhone Package
========================================

iOS Files (Quick Look) disables JavaScript when tapping raw .html files directly,
and iOS Safari blocks opening local file:// pages from Files.

To run this entire app 100% offline on your iPhone (no computer or internet needed):

OPTION 1 (Recommended — Free App Store app: Pagira)
  1. Install "Pagira" (HTML Viewer & Document Reader) from the iOS App Store.
  2. AirDrop or save IB-Teaching-Hub-iPhone-Offline.zip to your iPhone (Files -> On My iPhone).
  3. Import the ZIP directly into Pagira (or unzip it in Files and pick the
     "IB-Teaching-Hub-Offline" folder inside Pagira).
  4. Open index.html inside Pagira. Everything runs locally offline — all 6 classes,
     daily questions, study calendar, past paper bank, diagrams, data booklet,
     interactive lessons, and English guides.

OPTION 2 (Alternative — Free App Store app: Koder Code Editor)
  1. Install "Koder Code Editor" from the App Store.
  2. Unzip IB-Teaching-Hub-iPhone-Offline.zip into Koder's local folder (via Files -> On My iPhone -> Koder).
  3. Open IB-Teaching-Hub-Offline/index.html in Koder and tap the Preview (eye) icon.

TIPS
  - Phone layout activates automatically on iPhone (adjustable anytime in Settings).
  - All progress, solved questions, and daily streaks are saved automatically on your iPhone.
  - Open Settings -> "Offline Progress" to Export or Import a progress.json backup
    (compatible with ib-teaching-hub/data/progress.json on your Mac).
"""


def build_package(out_root: Path, include_progress: bool = True, include_lessons: bool = False) -> Path:
    cfg = serve.load_config()
    classes = cfg.get("classes", [])
    known_slugs = {c["slug"] for c in classes}

    bundle_dir = out_root / BUNDLE_FOLDER_NAME
    if bundle_dir.exists():
        shutil.rmtree(bundle_dir)
    bundle_dir.mkdir(parents=True, exist_ok=True)

    # 1. Shared CSS & JS
    shared_out = bundle_dir / "shared"
    shared_out.mkdir(parents=True, exist_ok=True)
    for fname in (
        "tokens.css",
        "icons.js",
        "offline-runtime.js",
        "setup-wizard.js",
        "product-tour.js",
        "pdf-catalog.json",
        "pdf-drawer.css",
        "pdf-drawer.js",
    ):
        src_shared = HUB_ROOT / "shared" / fname
        if src_shared.is_file():
            shutil.copy2(src_shared, shared_out / fname)
    pdfjs_src = HUB_ROOT / "shared" / "pdfjs"
    if pdfjs_src.is_dir():
        shutil.copytree(pdfjs_src, shared_out / "pdfjs", dirs_exist_ok=True)

    # 2. Subject-library CSS & JS (rewritten for relative paths)
    sublib_out = bundle_dir / "subject-library"
    sublib_out.mkdir(parents=True, exist_ok=True)

    lib_css = (HUB_ROOT / "subject-library" / "library.css").read_text(encoding="utf-8")
    lib_css = lib_css.replace("@import url('/shared/tokens.css');", "@import url('../shared/tokens.css');")
    (sublib_out / "library.css").write_text(lib_css, encoding="utf-8")

    lib_js = (HUB_ROOT / "subject-library" / "library.js").read_text(encoding="utf-8")
    lib_js = lib_js.replace(
        "return '/past-papers/?' + new URLSearchParams({ class: slug, ...filters });",
        "return (window.IBOffline ? window.IBOffline.toRelative('/past-papers/?' + new URLSearchParams({ class: slug, ...filters })) : '../past-papers/index.html?' + new URLSearchParams({ class: slug, ...filters }));",
    )
    (sublib_out / "library.js").write_text(lib_js, encoding="utf-8")

    sci_js = (HUB_ROOT / "subject-library" / "science.js").read_text(encoding="utf-8")
    sci_js = sci_js.replace('href="/past-papers/?', 'href="../past-papers/index.html?')
    (sublib_out / "science.js").write_text(sci_js, encoding="utf-8")

    shutil.copy2(HUB_ROOT / "subject-library" / "math-aa.js", sublib_out / "math-aa.js")

    # 3. Root Hub index.html
    hub_html = (HUB_ROOT / "index.html").read_text(encoding="utf-8")
    (bundle_dir / "index.html").write_text(
        rewrite_html(hub_html, depth=0, known_slugs=known_slugs, inject_runtime=True),
        encoding="utf-8",
    )

    # 4. Past Papers Viewer
    pp_out = bundle_dir / "past-papers"
    pp_out.mkdir(parents=True, exist_ok=True)

    viewer_css = (HUB_ROOT / "past-papers" / "viewer.css").read_text(encoding="utf-8")
    viewer_css = viewer_css.replace("@import url('/shared/tokens.css');", "@import url('../shared/tokens.css');")
    (pp_out / "viewer.css").write_text(viewer_css, encoding="utf-8")

    viewer_js = (HUB_ROOT / "past-papers" / "viewer.js").read_text(encoding="utf-8")
    viewer_js = viewer_js.replace('href="/"', 'href="../index.html"')
    viewer_js = viewer_js.replace("'/past-papers/pdf-library/index.html'", "'pdf-library/index.html'")
    viewer_js = viewer_js.replace("`/past-papers/pdf-library/viewer.html?", "`pdf-library/viewer.html?")
    viewer_js = viewer_js.replace("'/past-papers/pdfs/'", "'pdfs/index.html'")
    viewer_js = viewer_js.replace("`/past-papers/pdfs/viewer.html?", "`pdfs/viewer.html?")
    (pp_out / "viewer.js").write_text(viewer_js, encoding="utf-8")

    shutil.copy2(HUB_ROOT / "past-papers" / "math-renderer.js", pp_out / "math-renderer.js")
    shutil.copy2(HUB_ROOT / "past-papers" / "data-booklets.js", pp_out / "data-booklets.js")

    viewer_html_raw = (HUB_ROOT / "past-papers" / "viewer.html").read_text(encoding="utf-8")
    viewer_html_rewritten = rewrite_html(viewer_html_raw, depth=1, known_slugs=known_slugs, inject_runtime=True)
    (pp_out / "index.html").write_text(viewer_html_rewritten, encoding="utf-8")
    (pp_out / "viewer.html").write_text(viewer_html_rewritten, encoding="utf-8")

    # 5. Local PDF Library (original) & Modern Past Paper PDFs + Pre-rendered Page Cache
    pdf_out = pp_out / "pdf-library"
    pdf_out.mkdir(parents=True, exist_ok=True)
    pdf_pages = collect_pdf_pages()

    for pdf_html_name in ("index.html", "viewer.html"):
        src_p = serve.PDF_LIBRARY / pdf_html_name
        if src_p.is_file():
            raw = src_p.read_text(encoding="utf-8")
            (pdf_out / pdf_html_name).write_text(
                rewrite_html(raw, depth=2, known_slugs=known_slugs, inject_runtime=True),
                encoding="utf-8",
            )

    pdfs_src_dir = HUB_ROOT / "past-papers" / "pdfs"
    pdfs_out = pp_out / "pdfs"
    pdfs_out.mkdir(parents=True, exist_ok=True)
    for pdf_html_name in ("index.html", "viewer.html"):
        src_p = pdfs_src_dir / pdf_html_name
        if src_p.is_file():
            raw = src_p.read_text(encoding="utf-8")
            (pdfs_out / pdf_html_name).write_text(
                rewrite_html(raw, depth=2, known_slugs=known_slugs, inject_runtime=True),
                encoding="utf-8",
            )

    sync_tags: Dict[str, Any] = {}
    sync_tags_path = serve.PDF_LIBRARY / "sync-tags.json"
    if sync_tags_path.is_file():
        sync_tags = json.loads(sync_tags_path.read_text(encoding="utf-8"))
        shutil.copy2(sync_tags_path, pdf_out / "sync-tags.json")

    if serve.PDF_FILES_DIR.is_dir():
        shutil.copytree(serve.PDF_FILES_DIR, pdf_out / "files", dirs_exist_ok=True)

    # Copy pre-rendered page PNGs without leading dot (page-cache/ instead of .page-cache/)
    if serve.PDF_PAGE_CACHE_DIR.is_dir():
        shutil.copytree(serve.PDF_PAGE_CACHE_DIR, pdf_out / "page-cache", dirs_exist_ok=True)

    # 6. Per-class libraries, assets, compiled lessons, and offline JS data bundles
    data_out = bundle_dir / "offline-data"
    data_out.mkdir(parents=True, exist_ok=True)

    class_summaries: Dict[str, Any] = {}
    lesson_manifests: Dict[str, Any] = {}
    pp_manifests: Dict[str, Any] = {}

    total_questions = 0
    total_lessons = 0
    total_svgs = 0
    total_images = 0

    for cls in classes:
        slug = cls["slug"]
        cls_root = serve.resolve_class_root(cls)
        cls_out = bundle_dir / slug
        cls_out.mkdir(parents=True, exist_ok=True)

        # Class homepage (src/library.html -> <slug>/index.html)
        lib_html_path = cls_root / "src" / "library.html"
        if lib_html_path.is_file():
            raw = lib_html_path.read_text(encoding="utf-8")
            (cls_out / "index.html").write_text(
                rewrite_html(raw, depth=1, known_slugs=known_slugs, inject_runtime=True),
                encoding="utf-8",
            )

        # Extra root-level HTML pages (e.g. English A literature study pages)
        for extra_html in sorted(cls_root.glob("*.html")):
            raw = extra_html.read_text(encoding="utf-8")
            (cls_out / extra_html.name).write_text(
                rewrite_html(raw, depth=1, known_slugs=known_slugs, inject_runtime=True),
                encoding="utf-8",
            )

        # Extra src CSS/JS needed by class pages (e.g. english/src/literature.{css,js})
        src_dir = cls_root / "src"
        if src_dir.is_dir():
            for asset_name in ("literature.css", "literature.js"):
                ap = src_dir / asset_name
                if ap.is_file():
                    (cls_out / "src").mkdir(parents=True, exist_ok=True)
                    shutil.copy2(ap, cls_out / "src" / asset_name)

        # Compiled interactive lesson decks (dist/*.html) — omitted from web/static build by default
        dist_dir = cls_root / "dist"
        if include_lessons and dist_dir.is_dir():
            dist_out = cls_out / "dist"
            dist_out.mkdir(parents=True, exist_ok=True)
            for deck in sorted(dist_dir.glob("*.html")):
                raw = deck.read_text(encoding="utf-8")
                (dist_out / deck.name).write_text(rewrite_lesson_html(raw), encoding="utf-8")
                total_lessons += 1

        # Lesson manifest & Past Paper manifest
        lm_path = cls_root / "lessons" / "manifest.json"
        if include_lessons and lm_path.is_file():
            lesson_manifests[slug] = json.loads(lm_path.read_text(encoding="utf-8"))
        else:
            lesson_manifests[slug] = {"topics": []}

        ppm_path = cls_root / "past-papers" / "manifest.json"
        if ppm_path.is_file():
            pp_manifests[slug] = json.loads(ppm_path.read_text(encoding="utf-8"))
        else:
            pp_manifests[slug] = {"topics": []}

        # Past paper bank data (reusing serve.py's exact normalization & sorting)
        topics_list, questions_full = serve.load_class_past_papers(cls)
        total_questions += len(questions_full)

        # Lightweight stubs for core.js (powers homepage, calendar, daily picker, and random picker)
        question_stubs = [
            {
                "id": q["id"],
                "label": q.get("label", q["id"]),
                "topicCode": q.get("topicCode", ""),
                "topicTitle": q.get("topicTitle", ""),
                "theme": q.get("theme", ""),
                "difficulty": q.get("difficulty", "medium"),
                "questionType": q.get("questionType", "structured"),
                "paper": q.get("paper"),
                "pdfPaper": q.get("pdfPaper"),
                "section": q.get("section", "past-paper"),
                "totalMarks": q.get("totalMarks", 0),
                "partCount": len(q.get("parts", [])),
                "archived": bool(q.get("archived", False)),
                "subtopics": q.get("subtopics", []),
            }
            for q in questions_full
        ]
        class_summaries[slug] = {
            "topics": topics_list,
            "questions": question_stubs,
        }

        # Write full per-class bank JS
        bank_js = (
            "window.__IB_OFFLINE_BANKS__ = window.__IB_OFFLINE_BANKS__ || {};\n"
            f"window.__IB_OFFLINE_BANKS__[{js_json(slug)}] = {js_json({'topics': topics_list, 'questions': questions_full})};\n"
        )
        (data_out / f"bank-{slug}.js").write_text(bank_js, encoding="utf-8")

        # Copy all raster assets & bundle all SVGs into svgs-<slug>.js (avoids file:// fetch CORS!)
        svg_map: Dict[str, str] = {}
        assets_src = cls_root / "past-papers" / "assets"
        if assets_src.is_dir():
            assets_dst = cls_out / "past-papers" / "assets"
            for fpath in sorted(assets_src.rglob("*")):
                if not fpath.is_file() or fpath.name.startswith("."):
                    continue
                rel_asset = fpath.relative_to(cls_root).as_posix()
                dest_file = cls_out / rel_asset
                dest_file.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(fpath, dest_file)
                if fpath.suffix.lower() == ".svg":
                    svg_key = f"{slug}/{rel_asset}"
                    svg_map[svg_key] = fpath.read_text(encoding="utf-8")
                    total_svgs += 1
                else:
                    total_images += 1

        svgs_js = (
            "window.__IB_OFFLINE_SVGS__ = window.__IB_OFFLINE_SVGS__ || {};\n"
            f"Object.assign(window.__IB_OFFLINE_SVGS__, {js_json(svg_map)});\n"
        )
        (data_out / f"svgs-{slug}.js").write_text(svgs_js, encoding="utf-8")

    # 7. Write offline-data/core.js
    seed_progress = serve.load_progress_raw() if include_progress else {
        "schemaVersion": 1,
        "solvedQuestions": {},
        "dailyLog": {},
    }
    # Build clean bundle-safe PDF library payload (excluding unbundled inbox/ paths)
    raw_pdf_lib = serve.build_pdf_library_payload()
    bundle_pdf_subjects: Dict[str, Any] = {}
    for s_slug, s_data in raw_pdf_lib.get("subjects", {}).items():
        clean_items = []
        for it in s_data.get("items", []):
            item_copy = dict(it)
            p_url = str(item_copy.get("paperUrl", ""))
            m_url = str(item_copy.get("markschemeUrl", ""))
            if p_url.startswith("/api/pdf-file?source=inbox"):
                if item_copy.get("remotePaperUrl"):
                    item_copy["paperUrl"] = item_copy.pop("remotePaperUrl")
                    item_copy["localAvailable"] = False
                    item_copy["source"] = "ibdocs"
                else:
                    continue
            if m_url.startswith("/api/pdf-file?source=inbox"):
                if item_copy.get("remoteMarkschemeUrl"):
                    item_copy["markschemeUrl"] = item_copy.pop("remoteMarkschemeUrl")
                else:
                    item_copy.pop("markschemeUrl", None)
            clean_items.append(item_copy)
        counts: Dict[str, int] = {}
        for it in clean_items:
            pt_id = str(it.get("paperType", ""))
            counts[pt_id] = counts.get(pt_id, 0) + 1
        clean_pts = []
        for pt in s_data.get("paperTypes", []):
            cnt = counts.get(pt["id"], 0)
            if pt.get("hideIfEmpty") and cnt == 0:
                continue
            clean_pts.append({**pt, "count": cnt})
        bundle_pdf_subjects[s_slug] = {
            **s_data,
            "paperTypes": clean_pts,
            "items": clean_items,
            "totalCount": len(clean_items),
            "localCount": sum(1 for it in clean_items if it.get("localAvailable")),
        }

    core_payload = {
        "config": cfg,
        "seedProgress": seed_progress,
        "classSummaries": class_summaries,
        "lessonManifests": lesson_manifests,
        "ppManifests": pp_manifests,
        "syncTags": sync_tags,
        "pdfPages": pdf_pages,
        "pdfLibrary": {"version": raw_pdf_lib.get("version", 1), "subjects": bundle_pdf_subjects},
    }
    (data_out / "core.js").write_text(
        f"window.__IB_OFFLINE_CORE__ = {js_json(core_payload)};\n",
        encoding="utf-8",
    )

    # 8. Write README-IPHONE.txt
    (bundle_dir / "README-IPHONE.txt").write_text(build_readme_text(), encoding="utf-8")

    # 9. Create ZIP archive
    zip_path = out_root / ZIP_FILE_NAME
    if zip_path.exists():
        zip_path.unlink()

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for file_path in sorted(bundle_dir.rglob("*")):
            if file_path.is_file():
                arcname = file_path.relative_to(out_root).as_posix()
                zf.write(file_path, arcname)

    folder_bytes = sum(p.stat().st_size for p in bundle_dir.rglob("*") if p.is_file())
    zip_bytes = zip_path.stat().st_size

    print("IB Teaching Hub — Offline iPhone Package Built Successfully")
    print(f"  Classes bundled:   {len(classes)}")
    print(f"  Questions bundled: {total_questions}")
    print(f"  Lessons bundled:   {total_lessons}")
    print(f"  Diagrams bundled:  {total_svgs} SVGs + {total_images} images")
    print(f"  Local PDFs cached: {len(pdf_pages)}")
    print(f"  Progress seeded:   {'yes (from data/progress.json)' if include_progress else 'no (fresh)'}")
    print(f"  Folder size:       {folder_bytes / (1024 * 1024):.1f} MB -> {bundle_dir}")
    print(f"  ZIP size:          {zip_bytes / (1024 * 1024):.1f} MB -> {zip_path}")
    return zip_path


def main() -> int:
    parser = argparse.ArgumentParser(description="Build an offline static iPhone package of the IB Teaching Hub.")
    parser.add_argument(
        "--out",
        type=Path,
        default=DEFAULT_OUT_ROOT,
        help=f"Output directory (default: {DEFAULT_OUT_ROOT})",
    )
    parser.add_argument(
        "--fresh-progress",
        action="store_true",
        help="Start with empty progress instead of seeding from ib-teaching-hub/data/progress.json",
    )
    parser.add_argument(
        "--include-lessons",
        action="store_true",
        help="Include interactive lesson presentation decks in the static bundle (omitted by default for web).",
    )
    args = parser.parse_args()
    build_package(args.out.resolve(), include_progress=not args.fresh_progress, include_lessons=args.include_lessons)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
