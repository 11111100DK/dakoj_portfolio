#!/usr/bin/env python3
"""
Local static server: /projects/slug serves projects/slug.html (same as Netlify/Vercel rewrites).
Do not use: python -m http.server 3000  (that returns 404 for extensionless URLs)

Run from repo root:
  python dev-server.py
  PORT=8080 python dev-server.py
"""
from __future__ import annotations

import os
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("PORT", "3000"))


class PortfolioRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self) -> None:
        original = self.path
        try:
            parsed = urllib.parse.urlparse(self.path)
            p = urllib.parse.unquote(parsed.path)
            if ".." in p:
                self.send_error(400, explain=False)
                return

            if p.startswith("/projects/") and p.endswith(".html"):
                loc = p[:-5] if len(p) > 5 else "/"
                q = f"?{parsed.query}" if parsed.query else ""
                self.send_response(302)
                self.send_header("Location", loc + q)
                self.end_headers()
                return

            if p.startswith("/projects/"):
                _, ext = os.path.splitext(p)
                if not ext:
                    slug = p[len("/projects/") :].strip("/")
                    if slug and "/" not in slug:
                        html = ROOT / "projects" / f"{slug}.html"
                        if html.is_file():
                            new_path = f"/projects/{slug}.html"
                            self.path = urllib.parse.urlunparse(
                                parsed._replace(path=new_path)
                            )
            super().do_GET()
        finally:
            self.path = original


def main() -> None:
    try:
        httpd = ThreadingHTTPServer(("", PORT), PortfolioRequestHandler)
    except OSError as e:
        in_use = e.errno in (48, 98) or getattr(e, "winerror", None) == 10048
        if in_use:
            print(f"Port {PORT} is in use. Stop the other server, or:")
            print("  PORT=5173 python dev-server.py   (Unix)")
            print("  $env:PORT=5173; python dev-server.py   (PowerShell)")
        raise SystemExit(1) from e

    print(f"Portfolio dev (Python): http://localhost:{PORT}")
    print("  /projects/connectortag → projects/connectortag.html")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
