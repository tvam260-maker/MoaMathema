#!/usr/bin/env python3
"""Compile authored bilingual text, with paired stable section IDs and source validation."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]
src=root/'content'/'guide'
sources=json.loads((src/'sources.json').read_text())
tables=json.loads((src/'tables.json').read_text())
allowed={'history','concept','example','reflection','exercise','answer'}
chapters=[]
for i in range(1,13):
    path=src/f'{i:02d}.txt';raw=path.read_text().strip()
    header,*blocks=raw.split('\n@@ ')
    fields=dict(line.split(': ',1) for line in header.splitlines() if line)
    assert fields.keys()=={'id','ko-title','en-title','ko-summary','en-summary','tags','related'},(i,fields.keys())
    assert re.fullmatch(r'[a-z-]+',fields['id'])
    sections=[]
    for j,block in enumerate(blocks,1):
        title,*body=block.split('\n',1)
        kind,ko,en,refs=[s.strip() for s in title.split('|')]
        assert kind in allowed,(i,j,kind)
        assert len(body)==1 and body[0].count('\n===\n')==1,(i,j)
        ko_body,en_body=[s.strip() for s in body[0].split('\n===\n')]
        refids=[r.strip() for r in refs.split(',') if r.strip()]
        assert all(r in sources for r in refids),(i,j,refids)
        assert len(ko_body)>20 and len(en_body)>20,(i,j)
        sections.append({'id':f'{fields["id"]}-{j:02d}','kind':kind,'ko':{'title':ko,'text':ko_body},'en':{'title':en,'text':en_body},'sources':refids})
    assert len(sections)>=6 and sections[-2]['kind']=='exercise' and sections[-1]['kind']=='answer',(i,'exercise/answer')
    table=tables[fields['id']]
    for lang in ['ko','en']:
        assert 2<=len(table[lang]['columns'])<=3
        assert len(table[lang]['rows'])>=2 and all(len(row)==len(table[lang]['columns']) for row in table[lang]['rows'])
    assert len(table['ko']['rows'])==len(table['en']['rows'])
    chapters.append({'table':table,'id':fields['id'],'number':i,'ko':{'title':fields['ko-title'],'summary':fields['ko-summary']},'en':{'title':fields['en-title'],'summary':fields['en-summary']},'tags':fields['tags'],'related':[v.strip() for v in fields['related'].split(',')],'sections':sections})
assert len({c['id'] for c in chapters})==12
allrefs={r for c in chapters for s in c['sections'] for r in s['sources']}
assert allrefs<=sources.keys()
data={'schemaVersion':1,'version':'0.1-draft','status':'editorial-draft','koTitle':'수학적 사고의 탄생과 진화','enTitle':'The Birth and Evolution of Mathematical Thought','koSubtitle':'수와 도형에서 구조와 관계로','enSubtitle':'From Numbers and Figures to Structures and Relations','chapters':chapters,'sources':{k:sources[k] for k in sorted(allrefs)}}
(root/'app'/'guide-data.js').write_text("'use strict';\nwindow.MOA_GUIDE = "+json.dumps(data,ensure_ascii=False,indent=2)+';\n')
stats={'chapters':len(chapters),'sections':sum(len(c['sections']) for c in chapters),'sourceCount':len(allrefs),'tableCount':len(chapters),'koBodyChars':sum(len(s['ko']['text']) for c in chapters for s in c['sections']),'enBodyChars':sum(len(s['en']['text']) for c in chapters for s in c['sections']),'enBodyWords':sum(len(s['en']['text'].split()) for c in chapters for s in c['sections']),'perChapter':[{'chapter':c['number'],'id':c['id'],'koBodyChars':sum(len(s['ko']['text']) for s in c['sections']),'enBodyWords':sum(len(s['en']['text'].split()) for s in c['sections'])} for c in chapters]}
(root/'content'/'guide'/'manifest.json').write_text(json.dumps({'version':data['version'],'status':data['status'],'historicalSourceReview':'selected secondary sources checked; no primary source transcription','expertReview':'pending','translationReview':'pending','stats':stats},ensure_ascii=False,indent=2))
# Convenient editorial reading copies, never confused with verified classics.
for lang,filename in [('ko','수학적_사고의_탄생과_진화_초고.md'),('en','The_Birth_and_Evolution_of_Mathematical_Thought_draft.md')]:
    title=data[lang+'Title'];subtitle=data[lang+'Subtitle']
    lines=['# '+title,'',subtitle,'','편집 검토용 초고. 출처 조사에 기반한 독자적 현대 해설이며 전문가 검토·번역 감수 미완료.' if lang=='ko' else 'Editorial draft. Original explanatory text based on selected sources; specialist and bilingual editorial review pending.','']
    for c in chapters:
        lines += [f"## {c['number']}. {c[lang]['title']}",'',c[lang]['summary'],'']
        for s in c['sections']:
            lines += ['### '+s[lang]['title'],'',s[lang]['text'],'']
            if s['sources']:
                lines += ['; '.join(f"[{sources[r]['title']}]({sources[r]['url']})" for r in s['sources']),'']
        t=c['table'][lang]
        lines+=['### '+t['title'],'','| '+' | '.join(t['columns'])+' |','| '+' | '.join(['---']*len(t['columns']))+' |']
        lines+=['| '+' | '.join(row)+' |' for row in t['rows']]+['']
    (root/'docs'/filename).write_text('\n'.join(lines))
print(json.dumps(stats,ensure_ascii=False,indent=2))
