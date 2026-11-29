from pathlib import Path
import subprocess, sys, time, urllib.request, webbrowser

root = Path(__file__).resolve().parent
def ready():
    try:
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        with opener.open('http://127.0.0.1:8100/sites.json', timeout=1) as response:
            return response.status == 200
    except OSError:
        return False
if not ready():
    (root / '.runtime').mkdir(exist_ok=True)
    with (root / '.runtime' / 'server.log').open('a', encoding='utf-8') as log:
        subprocess.Popen([sys.executable, str(root / 'serve_all.py')], cwd=root,
                         stdout=log, stderr=log, creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))
    for _ in range(50):
        if ready(): break
        time.sleep(.2)
if ready():
    webbrowser.open('http://localhost:8100/')
else:
    print('Could not start websites. See .runtime/server.log')
    input('Press Enter to close.')

