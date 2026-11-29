from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import json, threading, signal, sys

ROOT = Path(__file__).resolve().parent
servers = []
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
try:
    entries = [(8100, ROOT)] + [(r['port'], ROOT / r['folder']) for r in json.loads((ROOT / 'sites.json').read_text(encoding='utf-8'))]
    for port, directory in entries:
        servers.append(ThreadingHTTPServer(('127.0.0.1', port), partial(QuietHandler, directory=str(directory))))
except OSError as error:
    for server in servers: server.server_close()
    print(f'Cannot bind port {port}: {error}', flush=True)
    sys.exit(1)
for server in servers:
    threading.Thread(target=server.serve_forever, daemon=True).start()
print('Catalog: http://localhost:8100/ | 40 sites: localhost:8101 - localhost:8140', flush=True)
stop = threading.Event()
signal.signal(signal.SIGINT, lambda *_: stop.set())
signal.signal(signal.SIGTERM, lambda *_: stop.set())
try: stop.wait()
finally:
    for server in servers:
        server.shutdown()
        server.server_close()
