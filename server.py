#!/usr/bin/env python3
"""Lightweight LAN server for Kitchen Appliance Planner with cross-device state persistence."""

import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
STATE_FILE = BASE_DIR / "data" / "state.json"
HOST = "0.0.0.0"
PORT = int(os.environ.get("PORT", "8101"))


class PlannerHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        # Prevent aggressive mobile caching of HTML/JS/CSS
        path = urlparse(self.path).path
        if path == "/" or path.endswith((".html", ".js", ".css", "/api/state")):
            self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return

        if path == "/api/state":
            try:
                if STATE_FILE.exists():
                    data = STATE_FILE.read_text(encoding="utf-8")
                    # Validate JSON
                    json.loads(data)
                else:
                    data = "{}"
                body = data.encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except Exception as exc:
                err = json.dumps({"error": str(exc)}).encode("utf-8")
                self.send_response(500)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(err)))
                self.end_headers()
                self.wfile.write(err)
            return

        super().do_GET()

    def _handle_state_write(self):
        path = urlparse(self.path).path
        if path != "/api/state":
            self.send_error(404, "Not Found")
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(min(length, 256_000)).decode("utf-8")
            parsed = json.loads(raw)
            if not isinstance(parsed, dict):
                raise ValueError("State payload must be a JSON object")

            STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
            tmp_file = STATE_FILE.with_suffix(".json.tmp")
            tmp_file.write_text(
                json.dumps(parsed, indent=2, ensure_ascii=False), encoding="utf-8"
            )
            tmp_file.replace(STATE_FILE)

            resp = json.dumps({"ok": True}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(resp)))
            self.end_headers()
            self.wfile.write(resp)
        except Exception as exc:
            err = json.dumps({"error": str(exc)}).encode("utf-8")
            self.send_response(400)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(err)))
            self.end_headers()
            self.wfile.write(err)

    def do_PUT(self):
        self._handle_state_write()

    def do_POST(self):
        self._handle_state_write()


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), PlannerHandler)
    print(f"Kitchen Appliance Planner serving on http://{HOST}:{PORT} (state: {STATE_FILE})", flush=True)
    server.serve_forever()
