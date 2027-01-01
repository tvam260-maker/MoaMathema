#!/usr/bin/env python3
from pathlib import Path
import json,re,xml.etree.ElementTree as ET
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
        assert work['books'] and len({b['number'] for b in work['books']})==len(work['books'])
        ids=set()
        def plain(e):
            buf=e.text or ''
            for ch in e:
                t=plain(ch)
                buf+=('['+t.strip()+']' if ch.tag=='del' else t)+(ch.tail or '')
            return re.sub(r'\s+',' ',buf).strip()
        xml=ET.parse(root/'content/classics/euclid-book1-excerpt.xml').getroot()
        greek={(int(xml.get('n')),t.get('n'),int(n.get('n'))):[plain(p) for p in n.findall('p')] for t in xml.findall('div') for n in t.findall('div')}
        assert len(greek)==len(work['passages'])

        for p in work['passages']:
            assert p['id'] not in ids and p['original'] and p['source'].startswith('https://beta.perseus.tufts.edu/')
            assert all(p['translation'][l] and p['title'][l] and p['note'][l] for l in ('ko','en'))
            assert p['book'] in {b['number'] for b in work['books']}
            assert p['kind'] in ('def','post','comm_not','prop')
            original=greek[p['book'],p['kind'],p['number']]
            assert p['original']==original[0]
            if p['kind']=='prop':
                assert p['proof']['original']=='\n\n'.join(original[1:])
                assert all(p['proof']['translation'][l] for l in ('ko','en'))
                assert all(len(p['proof']['translation'][l].split('\n\n'))==len(original)-1 for l in ('ko','en'))
            else: assert len(original)==1 and 'proof' not in p
            ids.add(p['id'])
        works.append(work)
assert len({w['id'] for w in works})==len(works)
payload={'schemaVersion':1,'contentVersion':catalog['contentVersion'],'works':works}
(root/'app'/'classics-data.js').write_text("'use strict';\nwindow.MOA_CLASSICS="+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+";\n")
print(f"{len(works)} works, {sum(len(w['passages']) for w in works)} excerpts")
