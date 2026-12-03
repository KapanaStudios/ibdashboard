#!/usr/bin/env python3
"""
Rebuild all lessons and manifests across every class registered in classes.json.
"""

import json
import subprocess
import sys
from pathlib import Path

HUB_ROOT = Path(__file__).resolve().parent
CONFIG_PATH = HUB_ROOT / "classes.json"


def main() -> int:
    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    total_rebuilt = 0
    errors = 0

    for cls in cfg.get("classes", []):
        cls_root = (HUB_ROOT / cls["root"]).resolve()
        builder = cls_root / "scripts" / "build_presentation.py"
        lessons_dir = cls_root / "lessons"

        print(f"\n=== {cls['name']} ({cls_root.name}) ===")
        if not builder.exists() or not lessons_dir.exists():
            print(f"  Skipping (missing builder or lessons dir): {cls_root}")
            continue

        json_files = [p for p in sorted(lessons_dir.glob("*.json")) if p.name != "manifest.json"]
        if not json_files:
            print("  No lesson JSON files found.")
            continue

        for jf in json_files:
            res = subprocess.run([sys.executable, str(builder), str(jf)], capture_output=True, text=True)
            if res.returncode == 0:
                total_rebuilt += 1
                print(f"  ✓ {jf.name}")
            else:
                errors += 1
                print(f"  ✗ {jf.name}: {res.stderr.strip()}", file=sys.stderr)

    print(f"\nFinished lessons: rebuilt {total_rebuilt} lesson(s) with {errors} error(s).")

    pp_builder = HUB_ROOT / "scripts" / "rebuild_past_paper_manifest.py"
    if pp_builder.exists():
        print("\n=== Rebuilding Past Paper Manifests ===")
        res = subprocess.run([sys.executable, str(pp_builder), "--all"], text=True)
        if res.returncode != 0:
            errors += 1

    return 0 if errors == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
