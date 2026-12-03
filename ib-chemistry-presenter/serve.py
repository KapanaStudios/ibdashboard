#!/usr/bin/env python3
"""
Local zero-dependency server for the IB Chemistry HL Interactive Lesson Library.
"""

import argparse
import http.server
import socketserver
from pathlib import Path

ROOT = Path(__file__).resolve().parent


class LibraryHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self.path = "/src/library.html"
        return super().do_GET()


def main():
    parser = argparse.ArgumentParser(description="Serve the IB Chemistry HL Lesson Library.")
    parser.add_argument("--port", type=int, default=8766, help="Port to listen on (default: 8766)")
    args = parser.parse_args()

    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", args.port), LibraryHandler) as httpd:
        print(f"IB Chemistry HL Lesson Library running at http://127.0.0.1:{args.port}")
        print("Press Ctrl+C to stop.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
