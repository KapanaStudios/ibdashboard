"""Hosted entry point for the teaching hub."""

import io
import os
import re
from http import HTTPStatus
from http.cookies import CookieError, SimpleCookie
from pathlib import Path
from urllib.parse import quote
from uuid import uuid4

from serve import HubHandler, REQUEST_PROGRESS_PATH


DATA_DIR = Path(os.environ.get("IB_DATA_DIR", "/tmp/ib-teaching-hub"))
COOKIE_NAME = "ib_progress"
BROWSER_ID = re.compile(r"[a-f0-9]{32}")


class HostedRequest(HubHandler):
    """Reuse the local hub's routes with WSGI request and response streams."""

    def __init__(self, environ):
        path = quote(environ["PATH_INFO"], encoding="latin-1")
        query = environ.get("QUERY_STRING", "")
        self.path = f"{path}?{query}" if query else path
        self.headers = {"Content-Length": environ.get("CONTENT_LENGTH", "")}
        self.rfile = environ["wsgi.input"]
        self.wfile = io.BytesIO()
        self.response_headers = []
        self.status = HTTPStatus.INTERNAL_SERVER_ERROR

    def send_response(self, code, message=None):
        self.status = HTTPStatus(code)

    def send_header(self, keyword, value):
        self.response_headers.append((keyword, value))

    def end_headers(self):
        pass


def app(environ, start_response):
    request = HostedRequest(environ)
    method = environ["REQUEST_METHOD"]
    if method not in ("GET", "HEAD", "POST"):
        start_response("405 Method Not Allowed", [
            ("Allow", "GET, HEAD, POST"),
            ("Content-Type", "text/plain"),
        ])
        return [b"Method Not Allowed"]

    cookies = SimpleCookie()
    try:
        cookies.load(environ.get("HTTP_COOKIE", ""))
    except CookieError:
        cookies.clear()
    existing = cookies.get(COOKIE_NAME)
    browser_id = existing.value if existing and BROWSER_ID.fullmatch(existing.value) else None

    new_browser = browser_id is None
    browser_id = browser_id or uuid4().hex
    token = REQUEST_PROGRESS_PATH.set(DATA_DIR / browser_id / "progress.json")
    try:
        if new_browser:
            browser_cookie = SimpleCookie({COOKIE_NAME: browser_id})
            browser_cookie[COOKIE_NAME]["path"] = "/"
            browser_cookie[COOKIE_NAME]["max-age"] = 365 * 24 * 60 * 60
            browser_cookie[COOKIE_NAME]["httponly"] = True
            browser_cookie[COOKIE_NAME]["samesite"] = "Lax"
            browser_cookie[COOKIE_NAME]["secure"] = environ["wsgi.url_scheme"] == "https"
            request.send_header("Set-Cookie", browser_cookie[COOKIE_NAME].OutputString())

        if method == "POST":
            request.do_POST()
        else:
            request.do_GET()
    finally:
        REQUEST_PROGRESS_PATH.reset(token)

    headers = request.response_headers
    if new_browser or request.path.startswith("/api/"):
        headers = [(key, value) for key, value in headers if key != "Cache-Control"]
        headers.append(("Cache-Control", "private, no-store"))
    if request.status in (HTTPStatus.MOVED_PERMANENTLY, HTTPStatus.FOUND):
        headers += [("Content-Type", "text/plain"), ("Content-Length", "0")]
    start_response(f"{request.status.value} {request.status.phrase}", headers)
    return [b"" if method == "HEAD" else request.wfile.getvalue()]
