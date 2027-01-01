#!/usr/bin/env python3
"""Verify served byte identity, standalone preview and declared text color pairs."""
from pathlib import Path
import json,threading,functools,urllib.request,http.server,re,hashlib,base64
root=Path(__file__).resolve().parents[1]
app=root/'app'
checks=[]
def record(id,description,ok):
    checks.append({'id':id,'result':'PASS' if ok else 'FAIL','observed':description})
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(app)))
threading.Thread(target=server.serve_forever,daemon=True).start()
origin=f'http://127.0.0.1:{server.server_port}'
paths=['index.html','app.js','styles.css','locales.js','guide-data.js','classics-data.js','constructions.js','sw.js','manifest.webmanifest','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png']
for p in paths:
    try:
        with urllib.request.urlopen(origin+'/'+p) as res:
            record('HTTP-'+p,f'HTTP 200 및 파일 바이트 일치: {p}',res.status==200 and res.read()==(app/p).read_bytes())
    except Exception as exc: record('HTTP-'+p,str(exc),False)
server.shutdown();server.server_close()
s=(root/'preview.html').read_text()
for label,tag in [('CSS','style'),('JS','script')]:
    content=re.search(r'<'+tag+r'>(.*?)</'+tag+r'>',s,re.S).group(1)
    h=base64.b64encode(hashlib.sha256(content.encode()).digest()).decode()
    record('PREVIEW-'+label,'내장 '+label+' CSP SHA-256 대조',('sha256-'+h) in s)
record('PREVIEW-DEPENDENCY','단일 HTML: 외부 파일/manifest 의존성 없음','rel="manifest"' not in s and 'src="./' not in s and 'window.MOA_PREVIEW=true' in s)
css=(app/'styles.css').read_text()
def tokens(block):
    raw=dict(re.findall(r'--([\w-]+):(#[0-9a-f]{3,6})(?:;|})',block+';'))
    return {k:('#'+''.join(c*2 for c in v[1:]) if len(v)==4 else v) for k,v in raw.items()}
light=tokens(css.split('}\n',1)[0]);dark=tokens(css.split(':root[data-theme=dark]{',1)[1].split('}',1)[0])
def luminance(rgb):
    values=[int(rgb[i:i+2],16)/255 for i in (1,3,5)]
    a=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
    return .2126*a[0]+.7152*a[1]+.0722*a[2]
def contrast(a,b):
    l,h=sorted([luminance(a),luminance(b)])
    return (h+.05)/(l+.05)
for name,t in [('light',light),('dark',dark)]:
    for fg,bg in [('ink','bg'),('muted','surface'),('ink','soft'),('primary','surface'),('hero-ink','hero')]:
        ratio=contrast(t[fg],t[bg])
        record(f'COLOR-{name}-{fg}-{bg}',f'{name} {fg}/{bg}: {ratio:.2f}:1 (정의된 색상 쌍만 검사)',ratio>=4.5)
(root/'tests'/'packaging-results.json').write_text(json.dumps({'build':'0.126-20270101.1','scope':'HTTP byte checks, preview hash, declared CSS text color pairs; not browser rendering','results':checks},ensure_ascii=False,indent=2))
for r in checks:print(r['result'],r['id'],r['observed'])
passed=sum(r['result']=='PASS' for r in checks);print(f'{passed}/{len(checks)} passed')
raise SystemExit(0 if passed==len(checks) else 1)
