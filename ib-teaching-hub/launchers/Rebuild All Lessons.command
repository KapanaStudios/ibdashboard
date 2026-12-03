#!/bin/zsh
HUB_DIR="$(cd "$(dirname "$0")/.." && pwd)"

cd "$HUB_DIR" || exit 1
echo "Rebuilding all IB Physics & IB Chemistry lessons..."
python3 "$HUB_DIR/rebuild_all.py"

echo ""
echo "All done! Press any key to close this window."
read -k 1
