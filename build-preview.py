#!/usr/bin/env python3
"""Build a self-contained non-PWA file preview from the app shell."""
from pathlib import Path
import re, hashlib, base64
root=Path(__file__).resolve().parent
app=root/'app'
html=(app/'index.html').read_text()
style=(app/'styles.css').read_text()
script="window.MOA_PREVIEW=true;\n"+'\n'.join((app/p).read_text() for p in ['locales.js','guide-data.js','classics-data.js','constructions.js','app.js'])
# File previews should never attempt to install a local PWA, even when served.
h=lambda s:base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()
icon='data:image/png;base64,'+base64.b64encode((app/'assets/icon-192.png').read_bytes()).decode()
html=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>',f'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-{h(script)}\'; style-src \'sha256-{h(style)}\'; img-src data:; object-src \'none\'; base-uri \'none\'; form-action \'none\'">',html)
html=re.sub(r'\s*<link rel="manifest"[^>]*>','',html)
html=re.sub(r'\s*<link rel="apple-touch-icon"[^>]*>','',html)
html=html.replace('./assets/icon-192.png',icon)
html=html.replace('<link rel="stylesheet" href="./styles.css">','<style>'+style+'</style>')
html=re.sub(r'\s*<script src="\./(?:locales|guide-data|classics-data|constructions|app)\.js" defer></script>','',html)
html=html.replace('</body>','<script>'+script+'</script>\n</body>')
(root/'preview.html').write_text(html)
