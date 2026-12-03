#!/usr/bin/env python3
"""Baut offline/Atrium-Latein.html aus den Dateien in atrium/.

Die Offline-Datei enthält Stile, Schriften, Bilder und Skripte als eine einzige HTML-Datei.
Lernkonten sind dort nicht verfügbar, darum fehlen account*.js und die Kontoschaltfläche.
Aufruf im Repository: python3 tools/build-offline.py
"""
import base64, mimetypes, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
app = root / 'atrium'
mimetypes.add_type('image/webp', '.webp')
mimetypes.add_type('font/ttf', '.ttf')

def data_uri(rel):
    path = app / rel
    mime = mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()

def inline_assets(text):
    return re.sub(r'assets/[\w.-]+\.(?:webp|ttf|svg|png)', lambda m: data_uri(m.group(0)), text)

html = (app / 'index.html').read_text(encoding='utf8')
scripts = [s for s in re.findall(r'<script defer src="([^"]+)"></script>', html) if not s.startswith('account')]
js = '\n'.join((app / s).read_text(encoding='utf8').rstrip() + '\n' for s in scripts)
css = (app / 'style.css').read_text(encoding='utf8')

html = re.sub(r'<script defer src="[^"]+"></script>', '', html)
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + inline_assets(css) + '</style>')
html = re.sub(r'<button id="account"[^>]*>[^<]*</button>', '', html)
html = inline_assets(html)
licenses = '\n'.join((app / 'assets' / f).read_text(encoding='utf8') for f in ('DM-Sans-OFL.txt', 'Baskervville-OFL.txt'))
html = html.replace('</body>', '<script>' + inline_assets(js) + '</script><!--\n' + licenses.replace('--', '- -') + '\n-->\n</body>')

(root / 'offline' / 'Atrium-Latein.html').write_text(html, encoding='utf8')
print('offline/Atrium-Latein.html', len(html), 'Zeichen')
