#!/usr/bin/env python3
"""Generate immutable shell asset hashes before packaging."""
from pathlib import Path
import hashlib,json
root=Path(__file__).resolve().parents[1]
app=root/'app'
files=['index.html','styles.css','locales.js','guide-data.js','classics-data.js','constructions.js','app.js','manifest.webmanifest','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png']
hashes={'./'+f:hashlib.sha256((app/f).read_bytes()).hexdigest() for f in files}
src=(root/'tools'/'sw.template.js').read_text()
assert src.count('/*__ASSET_HASHES__*/{}')==1
(app/'sw.js').write_text(src.replace('/*__ASSET_HASHES__*/{}',json.dumps(hashes,indent=2)))
