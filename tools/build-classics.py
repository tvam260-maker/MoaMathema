#!/usr/bin/env python3
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
catalog=json.loads((root/'content'/'catalog.json').read_text())
assert catalog['schemaVersion']==1
works=[]
for item in catalog['published']:
    assert item['rights']=='source-license-checked' and item['textReview']=='digital-edition-checked'
    data=json.loads((root/'content'/item['path']).read_text())
    assert data['schemaVersion']==1
    for work in data['works']:
        assert work['id']==item['id'] and work['rights']==item['rights']
        assert work['sourceLicense']=='CC BY-SA 4.0'
        ids=set()
        for p in work['passages']:
            assert p['id'] not in ids and p['original'] and p['source'].startswith('https://beta.perseus.tufts.edu/')
            assert all(p['translation'][l] and p['title'][l] and p['note'][l] for l in ('ko','en'))
            ids.add(p['id'])
        works.append(work)
assert len({w['id'] for w in works})==len(works)
payload={'schemaVersion':1,'contentVersion':catalog['contentVersion'],'works':works}
(root/'app'/'classics-data.js').write_text("'use strict';\nwindow.MOA_CLASSICS="+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+";\n")
print(f"{len(works)} works, {sum(len(w['passages']) for w in works)} excerpts")
