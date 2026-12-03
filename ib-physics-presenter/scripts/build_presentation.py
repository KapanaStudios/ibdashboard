#!/usr/bin/env python3
"""
Zero-dependency IB Physics HL Presentation Builder.
Validates a lesson JSON file, bundles it with the HTML/CSS/JS engine into a
self-contained offline HTML presentation, and updates lessons/manifest.json.
"""

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Tuple

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "src"
LESSONS_DIR = ROOT / "lessons"
DIST_DIR = ROOT / "dist"

REQUIRED_META = ["id", "title", "theme", "topicCode", "topicTitle", "lessonNumber", "level"]
VALID_PHASES = {"learn", "check", "solidify"}
VALID_SOURCES = {"pdf", "generated-hl", "teacher-note"}
VALID_SLIDE_TYPES = {
    "hero",
    "concept",
    "worked-example",
    "question-mcq",
    "question-structured",
    "question-group",
    "synthesis-table",
    "summary",
}


def validate_lesson(data: Dict[str, Any], path: Path) -> None:
    if data.get("schemaVersion") != 1:
        raise ValueError(f"{path}: schemaVersion must be 1")

    meta = data.get("meta")
    if not isinstance(meta, dict):
        raise ValueError(f"{path}: missing 'meta' object")
    for key in REQUIRED_META:
        if key not in meta:
            raise ValueError(f"{path}: meta.{key} is required")

    slides = data.get("slides")
    if not isinstance(slides, list) or not slides:
        raise ValueError(f"{path}: 'slides' must be a non-empty list")

    seen_ids = set()
    for idx, slide in enumerate(slides):
        sid = slide.get("id")
        if not sid or sid in seen_ids:
            raise ValueError(f"{path}: slide #{idx} has missing or duplicate id '{sid}'")
        seen_ids.add(sid)
        if slide.get("phase") not in VALID_PHASES:
            raise ValueError(f"{path}: slide '{sid}' invalid phase '{slide.get('phase')}'")
        if slide.get("source") not in VALID_SOURCES:
            raise ValueError(f"{path}: slide '{sid}' invalid source '{slide.get('source')}'")
        if slide.get("slideType") not in VALID_SLIDE_TYPES:
            raise ValueError(f"{path}: slide '{sid}' invalid slideType '{slide.get('slideType')}'")


def build_html(lesson: Dict[str, Any]) -> str:
    template = (SRC_DIR / "template.html").read_text(encoding="utf-8")
    styles = (SRC_DIR / "styles.css").read_text(encoding="utf-8")
    math_js = (SRC_DIR / "math-renderer.js").read_text(encoding="utf-8")
    diagrams_js = (SRC_DIR / "diagrams.js").read_text(encoding="utf-8")
    app_js = (SRC_DIR / "app.js").read_text(encoding="utf-8")

    # Escape </script> defensively inside JSON payload
    lesson_json = json.dumps(lesson, ensure_ascii=False, indent=2).replace("</", "<\\/")

    title = f"{lesson['meta']['topicCode']} L{lesson['meta']['lessonNumber']} — {lesson['meta']['title']}"
    html = template.replace("__TITLE__", title)
    html = html.replace("__STYLES__", styles)
    html = html.replace("__LESSON_JSON__", lesson_json)
    html = html.replace("__MATH_JS__", math_js)
    html = html.replace("__DIAGRAMS_JS__", diagrams_js)
    html = html.replace("__APP_JS__", app_js)
    return html


def rebuild_manifest() -> Path:
    topics_map: Dict[str, Dict[str, Any]] = {}

    for json_path in sorted(LESSONS_DIR.glob("*.json")):
        if json_path.name == "manifest.json":
            continue
        data = json.loads(json_path.read_text(encoding="utf-8"))
        validate_lesson(data, json_path)

        meta = data["meta"]
        slides = data["slides"]
        topic_code = meta["topicCode"]

        if topic_code not in topics_map:
            topics_map[topic_code] = {
                "topicCode": topic_code,
                "topicTitle": meta["topicTitle"],
                "theme": meta["theme"],
                "lessons": [],
            }

        counts = {
            "total": len(slides),
            "learn": sum(1 for s in slides if s["phase"] == "learn"),
            "check": sum(1 for s in slides if s["phase"] == "check"),
            "solidify": sum(1 for s in slides if s["phase"] == "solidify"),
        }
        generated_slides = sum(1 for s in slides if s["source"] == "generated-hl")

        topics_map[topic_code]["lessons"].append(
            {
                "id": meta["id"],
                "title": meta["title"],
                "topicCode": topic_code,
                "lessonNumber": meta["lessonNumber"],
                "level": meta["level"],
                "goal": data.get("learningGoals", {}).get("goal", ""),
                "concepts": data.get("topicGraph", {}).get("concepts", []),
                "prerequisites": data.get("topicGraph", {}).get("prerequisites", []),
                "slideCounts": counts,
                "generatedSlides": generated_slides,
                "file": f"lessons/{json_path.name}",
                "dist": f"dist/{meta['id']}.html",
            }
        )

    topics_list: List[Dict[str, Any]] = []
    for code in sorted(topics_map.keys()):
        entry = topics_map[code]
        entry["lessons"].sort(key=lambda x: x["lessonNumber"])
        topics_list.append(entry)

    manifest = {"schemaVersion": 1, "topics": topics_list}
    manifest_path = LESSONS_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return manifest_path


RAW_MATH_PATTERNS = [
    (re.compile(r"[A-Za-z0-9]\^\([^)]+\)"), "raw caret-parenthesis exponent (e.g. e^(-Ea/RT) -> use LaTeX $e^{-\\frac{E_a}{RT}}$)"),
    (re.compile(r"(?:[A-Za-z0-9]|\))\^[-+]?[A-Za-z0-9]+"), "raw caret exponent (e.g. T^4, 10^-3 -> use LaTeX $T^4$, $10^{-3}$)"),
    (re.compile(r"[¹²³⁴⁵⁶⁷⁸⁹⁰⁻⁺]"), "raw Unicode superscript outside LaTeX (e.g. mol⁻¹ -> use $\\text{mol}^{-1}$)"),
    (re.compile(r"\b(?:ln|log|sin|cos|tan)\s+[A-Za-z]\b"), "plain-text math function (e.g. ln k -> use $\\ln k$)"),
    (re.compile(r"(?<![A-Za-z0-9/])\d+/[A-Za-z]\b"), "plain-text algebraic fraction (e.g. 1/T, 1/p -> use $\\frac{1}{T}$, $\\frac{1}{p}$)"),
    (re.compile(r"\b[A-Za-z]\s*=\s*[A-Za-z0-9][A-Za-z0-9\s/+\-−×·*]*[A-Za-z0-9]"), "plain-text equation outside $...$ (e.g. c = y - mx -> use $c = y - mx$)"),
]


def strip_latex_spans(text: str) -> str:
    """Remove $$...$$ and $...$ math spans so we only lint raw plain-text prose."""
    text = re.sub(r"\$\$[\s\S]+?\$\$", " ", text)
    text = re.sub(r"\$[^$\n]+?\$", " ", text)
    return text


def lint_math(data: Dict[str, Any]) -> List[Tuple[str, str, str]]:
    """Find plain-text ASCII math that should be written in handwritten-style LaTeX."""
    findings: List[Tuple[str, str, str]] = []
    skip_keys = {"id", "type", "source", "phase", "slideType", "sourcePdf", "topicCode", "level", "file", "dist", "color", "svg", "latex", "math", "concepts", "prerequisites", "nextTopics"}

    def walk(obj: Any, path_str: str, key: str = "") -> None:
        if key in skip_keys:
            return
        if isinstance(obj, str):
            prose = strip_latex_spans(obj)
            for rx, desc in RAW_MATH_PATTERNS:
                m = rx.search(prose)
                if m:
                    findings.append((path_str, m.group(0), desc))
        elif isinstance(obj, list):
            for idx, item in enumerate(obj):
                walk(item, f"{path_str}[{idx}]", key)
        elif isinstance(obj, dict):
            for k, v in obj.items():
                walk(v, f"{path_str}.{k}" if path_str else k, k)

    walk(data, "")
    return findings


def main() -> int:
    parser = argparse.ArgumentParser(description="Build standalone IB Physics HL HTML presentation.")
    parser.add_argument("lesson_json", help="Path to lesson JSON file")
    parser.add_argument("--out", help="Optional extra output path (e.g., Antigravity artifact path)")
    parser.add_argument(
        "--strict-math",
        action="store_true",
        help="Fail the build if raw ASCII/Unicode math is found outside LaTeX $...$ spans.",
    )
    args = parser.parse_args()

    lesson_path = Path(args.lesson_json).resolve()
    if not lesson_path.exists():
        print(f"Error: file not found: {lesson_path}", file=sys.stderr)
        return 1

    lesson = json.loads(lesson_path.read_text(encoding="utf-8"))
    validate_lesson(lesson, lesson_path)

    math_warnings = lint_math(lesson)
    if math_warnings:
        header = "ERROR" if args.strict_math else "WARNING"
        print(f"\n[{header}] Found {len(math_warnings)} raw non-LaTeX math expression(s) outside $...$:", file=sys.stderr)
        for loc, snippet, desc in math_warnings[:25]:
            print(f"  - {loc}: '{snippet}' -> {desc}", file=sys.stderr)
        if args.strict_math:
            print("Rewrite all raw math into proper LaTeX ($...$ / $$...$$) and re-run.", file=sys.stderr)
            return 2

    DIST_DIR.mkdir(parents=True, exist_ok=True)
    html = build_html(lesson)

    out_dist = DIST_DIR / f"{lesson['meta']['id']}.html"
    out_dist.write_text(html, encoding="utf-8")
    print(f"Built standalone presentation: {out_dist}")

    if args.out:
        extra_out = Path(args.out).resolve()
        extra_out.parent.mkdir(parents=True, exist_ok=True)
        extra_out.write_text(html, encoding="utf-8")
        print(f"Copied standalone presentation: {extra_out}")

    manifest_path = rebuild_manifest()
    print(f"Updated topic manifest: {manifest_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
