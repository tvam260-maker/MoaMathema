#!/usr/bin/env python3
"""Local PWA server with a stable loopback origin and no external exposure."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading, webbrowser, sys
APP=Path(__file__).resolve().parent/'app'
PORT=8765
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        self.send_header('X-Content-Type-Options','nosniff')
        super().end_headers()
try:
    server=ThreadingHTTPServer(('127.0.0.1',PORT),partial(Handler,directory=str(APP)))
except OSError as exc:
    print(f'Port {PORT} is already in use or unavailable: {exc}. Close the other server and retry.')
    sys.exit(1)
url=f'http://127.0.0.1:{PORT}/index.html'
print(f'MoaMathema v0.122: {url}\nKeep this window open. Press Ctrl+C to stop.')
threading.Timer(.4,lambda:webbrowser.open(url)).start()
try:server.serve_forever()
except KeyboardInterrupt:pass
finally:server.server_close()
