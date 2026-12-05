#!/usr/bin/env python3
"""Builds docs/en.js (English layer, lazy-loaded) from content-en/*.py. Run after build.py."""
import json,os,re
ROOT=os.path.dirname(os.path.abspath(__file__))
C=os.path.join(ROOT,'content-en')
ST_EN={};PE_EN={}
for f in sorted(os.listdir(C)):
    if re.match(r'(st|pe)\d+\.py$',f): exec(open(os.path.join(C,f),encoding='utf-8').read())
exec(open(os.path.join(C,'misc.py'),encoding='utf-8').read())
exec(open(os.path.join(C,'translations.py'),encoding='utf-8').read())
exec(open(os.path.join(C,'ui.py'),encoding='utf-8').read())
lits=json.load(open(os.path.join(C,'ui_keys.json'),encoding='utf-8'))
ui={lits[i]:v for i,v in UI_BY_IDX.items()}
ui.update(UI_STATIC)
s=open(os.path.join(ROOT,'docs/data.js'),encoding='utf-8').read()
D=json.loads(s[len('window.SEERAH='):].rstrip().rstrip(';'))
for x in D['stations']:
    e=ST_EN[x['id']];assert len(e['events'])==len(x['events']) and len(e['lessons'])==len(x['lessons']) and bool(e['note'])==bool(x['note']),x['id']
for x in D['people']:
    e=PE_EN[x['id']];assert len(e['facts'])==len(x['facts']),x['id']
assert set(ST_EN)=={x['id'] for x in D['stations']} and set(PE_EN)=={x['id'] for x in D['people']}
assert set(HBOX)==set(D['hadith']),('hbox',set(HBOX)^set(D['hadith']))
out=dict(ui=ui,eras={k:dict(title=a,sub=b) for k,(a,b) in ERAS_EN.items()},cats=CATS_EN,regions=REGIONS_EN,maptxt=MAPTXT_EN,
 st=ST_EN,pe={k:{kk:vv for kk,vv in v.items()} for k,v in PE_EN.items()},hl=HLABEL_EN,grade=GRADE_EN,muh=MUH_EN,src=SRC_EN,narr=NARR_EN,ra=RA_EN,surah={str(k):v for k,v in SURAH_EN.items()},hbox=HBOX,nq=NQ,css=open(os.path.join(C,'en.css'),encoding='utf-8').read().replace('\n',''))
open(os.path.join(ROOT,'docs/en.js'),'w',encoding='utf-8').write('window.SEERAH_EN='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print('en.js ok',len(ST_EN),len(PE_EN))
