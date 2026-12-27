#!/usr/bin/env python3
"""
Reusable end-user QA auditor for IB Dashboard past paper JSON packs.

Uses the real production math-renderer.js via Swift JavaScriptCore (no Node/Chrome needed)
plus structural, MCQ, media path, and optional static SVG checks.

Examples:
  python3 ib-teaching-hub/scripts/audit_past_papers.py --all
  python3 ib-teaching-hub/scripts/audit_past_papers.py --all --media-report
  python3 ib-teaching-hub/scripts/audit_past_papers.py --subject chemistry
  python3 ib-teaching-hub/scripts/audit_past_papers.py --file ib-chemistry-presenter/past-papers/s14-stoichiometry-hl-p1-2015-2019.json
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
MATH_RENDERER_JS = REPO_ROOT / "ib-teaching-hub" / "past-papers" / "math-renderer.js"
RENDER_MATH_SWIFT = REPO_ROOT / "ib-teaching-hub" / "scripts" / "render_math_check.swift"
RENDER_MATH_BIN = Path("/tmp/render_math_check")

SUBJECT_DIRS = {
    "physics": "ib-physics-presenter",
    "chemistry": "ib-chemistry-presenter",
    "math-aa-hl": "ib-math-aa-hl-presenter",
    "math-ai": "ib-math-ai-presenter",
    "english": "ib-english-presenter",
    "computer-science": "ib-computer-science-presenter",
}

RAW_MD_TABLE_RE = re.compile(r"(?m)^\|.*\|.*\|\s*\n\|[\s:-]+\|")
RAW_HTML_LATEX_TABLE_RE = re.compile(r"<table\b|\\begin\{tabular\}|\\begin\{array\}", re.I)
CONTROL_CHAR_RE = re.compile(r"[\x08\x0c\x0b]")
SUBPART_CTX_RE = re.compile(r"\b(In part \([a-z]\)|For part \([a-z]\))|^\*\*\([a-z]\)\*\*", re.M | re.I)
DIAGRAM_REF_RE = re.compile(
    r"\b(shown in the diagram|the diagram below|the graph below|shown below|the figure below|diagram shows|graph shows)\b",
    re.I,
)
TABLE_REF_RE = re.compile(r"\b(the table below|table shows|shown in the table)\b", re.I)


def ensure_math_bin() -> Path:
    need_build = (
        not RENDER_MATH_BIN.exists()
        or RENDER_MATH_BIN.stat().st_mtime < RENDER_MATH_SWIFT.stat().st_mtime
    )
    if need_build:
        env = os.environ.copy()
        env["CLANG_MODULE_CACHE_PATH"] = "/tmp/clang-cache"
        Path("/tmp/clang-cache").mkdir(parents=True, exist_ok=True)
        Path("/tmp/swift-cache").mkdir(parents=True, exist_ok=True)
        cmd = [
            "swiftc",
            "-module-cache-path",
            "/tmp/swift-cache",
            str(RENDER_MATH_SWIFT),
            "-o",
            str(RENDER_MATH_BIN),
        ]
        res = subprocess.run(cmd, env=env, capture_output=True, text=True)
        if res.returncode != 0:
            print("ERROR: Failed to compile render_math_check.swift:", file=sys.stderr)
            print(res.stderr, file=sys.stderr)
            sys.exit(2)
    return RENDER_MATH_BIN


def collect_pack_files(args: argparse.Namespace) -> list[Path]:
    if args.file:
        p = Path(args.file)
        if not p.is_absolute():
            p = REPO_ROOT / p
        if not p.exists():
            print(f"ERROR: File not found: {p}", file=sys.stderr)
            sys.exit(2)
        return [p]
    if args.subject:
        subj_dir = SUBJECT_DIRS.get(args.subject, args.subject)
        pattern = str(REPO_ROOT / subj_dir / "past-papers" / "*.json")
    else:
        pattern = str(REPO_ROOT / "*" / "past-papers" / "*.json")
    files = sorted(Path(p) for p in glob.glob(pattern) if os.path.basename(p) != "manifest.json")
    return files


def walk_renderable_text(obj, path=""):
    if isinstance(obj, str):
        yield path, obj
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from walk_renderable_text(v, f"{path}[{i}]")
    elif isinstance(obj, dict):
        for k, v in obj.items():
            if k in (
                "id",
                "pdfUrl",
                "markschemeUrl",
                "caseStudyUrl",
                "src",
                "url",
                "svg",
                "type",
                "questionType",
                "difficulty",
                "correctOption",
                "paper",
                "section",
                "commandTerm",
                "code",
                "language",
                "alt",
            ):
                continue
            yield from walk_renderable_text(v, f"{path}.{k}" if path else k)


def resolve_media_path(subj_root: Path, src: str) -> Path | None:
    clean = src.lstrip("/")
    for cand in (subj_root / clean, subj_root / "past-papers" / clean, REPO_ROOT / clean):
        if cand.exists():
            return cand
    return None


def audit_svg_static(svg_path: Path) -> list[str]:
    issues = []
    txt = svg_path.read_text(encoding="utf-8", errors="replace")
    if "viewBox=" not in txt:
        issues.append("missing_viewBox")
    if "<feGaussianBlur" in txt:
        issues.append("has_feGaussianBlur")
    if re.search(r"<tspan[^>]+dy=", txt):
        issues.append("has_tspan_dy")
    if re.search(r"(?:fill|stroke)\s*:\s*var\(--[^,)]+\)", txt):
        issues.append("css_var_no_fallback")
    if re.search(r'<rect[^>]+(?:fill="#fff(?:fff)?"|fill="white")[^>]*width="100%"', txt, re.I):
        issues.append("opaque_white_bg_rect")
    return issues


def main() -> int:
    parser = argparse.ArgumentParser(description="End-user QA auditor for IB past paper packs")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--all", action="store_true", help="Audit all past paper packs")
    group.add_argument("--subject", help="Audit one subject slug or presenter dir")
    group.add_argument("--file", help="Audit a single JSON pack")
    parser.add_argument("--media-report", action="store_true", help="Include static SVG/raster checks")
    parser.add_argument("--max-samples", type=int, default=10, help="Max sample lines per issue kind")
    args = parser.parse_args()

    files = collect_pack_files(args)
    if not files:
        print("No pack files matched.")
        return 0

    math_items = []
    issues = defaultdict(list)  # kind -> list of strings
    warnings = defaultdict(list)
    media_counts = defaultdict(lambda: {"svg": 0, "raster": 0})
    svg_flags = defaultdict(list)
    seen_svgs = set()
    total_q = 0
    total_parts = 0
    total_pdf_only = 0

    for fp in files:
        rel_fp = fp.relative_to(REPO_ROOT).as_posix()
        subj_dir = rel_fp.split("/")[0]
        subj_root = REPO_ROOT / subj_dir
        try:
            data = json.loads(fp.read_text(encoding="utf-8"))
        except Exception as e:
            issues["invalid_json"].append(f"{rel_fp}: {e}")
            continue
        qs = data.get("questions", []) if isinstance(data, dict) else data
        for q in qs:
            total_q += 1
            qid = q.get("id", "?")
            parts = q.get("parts") or []
            total_parts += len(parts)
            is_pdf_only = bool(not parts and q.get("pdfUrl"))
            if is_pdf_only:
                total_pdf_only += 1
                if not q.get("markschemeUrl"):
                    warnings["pdf_only_missing_markscheme_url"].append(f"{rel_fp} [{qid}]")
            elif not parts and not q.get("stem"):
                issues["missing_parts_and_stem"].append(f"{rel_fp} [{qid}]")

            ctx = q.get("context") or ""
            if SUBPART_CTX_RE.search(ctx):
                warnings["context_mentions_subpart"].append(f"{rel_fp} [{qid}]")

            def check_media(m_list, where):
                if not m_list:
                    return
                if isinstance(m_list, dict):
                    m_list = [m_list]
                for m in m_list:
                    src = m.get("src") or m.get("url") or "" if isinstance(m, dict) else str(m)
                    if not src:
                        continue
                    resolved = resolve_media_path(subj_root, src)
                    if not resolved:
                        issues["broken_media_path"].append(f"{rel_fp} [{qid}] {where}: {src}")
                    else:
                        if resolved.suffix.lower() == ".svg":
                            media_counts[subj_dir]["svg"] += 1
                            if args.media_report and resolved not in seen_svgs:
                                seen_svgs.add(resolved)
                                for flag in audit_svg_static(resolved):
                                    svg_flags[flag].append(resolved.relative_to(REPO_ROOT).as_posix())
                        else:
                            media_counts[subj_dir]["raster"] += 1

            check_media(q.get("media"), "q.media")
            for p_idx, p in enumerate(parts):
                check_media(p.get("media"), f"parts[{p_idx}].media")
                opts = p.get("options") or []
                is_mcq = p.get("type") == "mcq" or bool(opts)
                if is_mcq:
                    if len(opts) != 4:
                        issues["mcq_not_4_options"].append(f"{rel_fp} [{qid}] parts[{p_idx}]: {len(opts)} options")
                    valid_keys = {
                        str(o.get("key") or o.get("label") or "").strip().upper()
                        for o in opts
                        if isinstance(o, dict)
                    }
                    correct = p.get("correctOption")
                    if correct is None:
                        correct = p.get("correct")
                    if correct is None or str(correct).strip().upper() not in (valid_keys | {"A", "B", "C", "D"}):
                        issues["mcq_missing_or_bad_correct"].append(
                            f"{rel_fp} [{qid}] parts[{p_idx}]: correct={correct!r}"
                        )
                    for o in opts:
                        txt = (o.get("text") if isinstance(o, dict) else str(o)) or ""
                        has_opt_media = isinstance(o, dict) and bool(o.get("media") or o.get("svg"))
                        if not txt.strip() and not has_opt_media:
                            issues["mcq_empty_option"].append(f"{rel_fp} [{qid}] parts[{p_idx}]")
                if not (p.get("steps") or []) and not p.get("markscheme"):
                    warnings["part_missing_steps_and_ms"].append(
                        f"{rel_fp} [{qid}] parts[{p_idx}]"
                    )
                for s_idx, st in enumerate(p.get("steps") or []):
                    check_media(st.get("media"), f"parts[{p_idx}].steps[{s_idx}].media")

            has_any_media = bool(q.get("media") or any(p.get("media") for p in parts))
            has_any_table = bool(q.get("table") or any(p.get("table") for p in parts))

            for path, txt in walk_renderable_text(q):
                if not txt.strip():
                    continue
                if RAW_MD_TABLE_RE.search(txt):
                    issues["raw_markdown_table"].append(f"{rel_fp} [{qid}] {path}")
                if RAW_HTML_LATEX_TABLE_RE.search(txt):
                    issues["raw_html_or_latex_table"].append(f"{rel_fp} [{qid}] {path}")
                if CONTROL_CHAR_RE.search(txt):
                    issues["control_char_bug"].append(f"{rel_fp} [{qid}] {path}: {txt[:60]!r}")
                if path in ("context", "stem") or path.endswith(".prompt") or path.endswith(".context"):
                    if DIAGRAM_REF_RE.search(txt) and not has_any_media:
                        warnings["mentions_diagram_no_media"].append(f"{rel_fp} [{qid}] {path}")
                    elif TABLE_REF_RE.search(txt) and not has_any_table and not has_any_media:
                        warnings["mentions_table_no_table"].append(f"{rel_fp} [{qid}] {path}")
                # Queue for real PhysicsMath check (block mode for *.math, rich mode for everything else)
                is_math_block = path.endswith(".math")
                if is_math_block or any(ch in txt for ch in ("$", "\\")):
                    math_items.append({
                        "id": f"{rel_fp} [{qid}] {path}",
                        "text": txt,
                        "mode": "block" if is_math_block else "rich",
                    })

    # Run real math-renderer.js via JavaScriptCore
    if math_items:
        bin_path = ensure_math_bin()
        proc = subprocess.run(
            [str(bin_path), str(MATH_RENDERER_JS)],
            input=json.dumps(math_items),
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0:
            print("ERROR: render_math_check failed:", file=sys.stderr)
            print(proc.stderr, file=sys.stderr)
            return 2
        math_issues = json.loads(proc.stdout or "[]")
        for mi in math_issues:
            issues[f"math:{mi['kind']}"].append(f"{mi['id']} -> {mi['detail']}")

    print(
        f"Audited {len(files)} packs | {total_q} questions | {total_parts} parts "
        f"| {total_pdf_only} PDF-only | {len(math_items)} math/text fields rendered via PhysicsMath"
    )

    err_count = sum(len(v) for v in issues.values())
    warn_count = sum(len(v) for v in warnings.values())
    print(f"Errors: {err_count} | Warnings: {warn_count}")

    if issues:
        print("\n=== ERRORS ===")
        for kind in sorted(issues):
            vals = issues[kind]
            print(f"\n[{kind}] ({len(vals)}):")
            for line in vals[: args.max_samples]:
                print(f"  - {line}")
            if len(vals) > args.max_samples:
                print(f"  ... ({len(vals) - args.max_samples} more)")

    if warnings:
        print("\n=== WARNINGS ===")
        for kind in sorted(warnings):
            vals = warnings[kind]
            print(f"\n[{kind}] ({len(vals)}):")
            for line in vals[: args.max_samples]:
                print(f"  - {line}")
            if len(vals) > args.max_samples:
                print(f"  ... ({len(vals) - args.max_samples} more)")

    if args.media_report:
        print("\n=== MEDIA SUMMARY ===")
        for subj in sorted(media_counts):
            mc = media_counts[subj]
            print(f"  {subj:32s}: {mc['svg']:4d} svg, {mc['raster']:4d} raster")
        if svg_flags:
            print("\n=== STATIC SVG FLAGS ===")
            for flag in sorted(svg_flags):
                vals = svg_flags[flag]
                print(f"  [{flag}] ({len(vals)}):")
                for line in vals[: args.max_samples]:
                    print(f"    - {line}")
                if len(vals) > args.max_samples:
                    print(f"    ... ({len(vals) - args.max_samples} more)")
        else:
            print("\n=== STATIC SVG FLAGS ===\n  None.")

    return 0 if err_count == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
