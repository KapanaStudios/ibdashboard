#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

cd "$REPO_ROOT"
echo "Building IB Teaching Hub Offline iPhone Package..."
python3 "$REPO_ROOT/ib-teaching-hub/scripts/build_offline_package.py"
echo ""
echo "Opening output folder in Finder..."
open "$REPO_ROOT/dist-offline"
