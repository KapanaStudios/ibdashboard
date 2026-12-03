#!/bin/zsh
HUB_DIR="$(cd "$(dirname "$0")/.." && pwd)"
URL="http://127.0.0.1:8765/"

cd "$HUB_DIR" || exit 1

# If the unified Hub is already running, notify and exit
if pgrep -f "$HUB_DIR/serve.py" >/dev/null 2>&1; then
  echo "IB Teaching Hub is already running at $URL"
  exit 0
fi

# If an older standalone presenter server is still using port 8765, stop it cleanly
OLD_PIDS=$(lsof -tiTCP:8765 -sTCP:LISTEN 2>/dev/null)
if [ -n "$OLD_PIDS" ]; then
  echo "Stopping previous server on port 8765..."
  kill $OLD_PIDS 2>/dev/null
  sleep 0.5
fi

echo "Starting IB Teaching Hub at $URL ..."
echo "(Keep this window open while using the hub, or press Ctrl+C to stop.)"
echo ""

python3 "$HUB_DIR/serve.py"
