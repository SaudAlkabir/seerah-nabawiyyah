import json,re,os,sys
NR='[\u064B-\u0652\u0670\u0640]'
checks={c['id']:c['k'] for f in sys.argv[1:] for c in json.load(open(f)) if c['site']=='dorar-h'}
comp=json.load(open('verify-data/hadith_compact.json'));matn=json.load(open('verify-data/hadith_matn.json'))
for k,keys in checks.items():
    f=f'/tmp/raw_{k}.txt'
    if not os.path.exists(f): print('noraw',k);continue
    o=open(f).read()
    bs=[b for b in re.split(r'\n(?=\d+ - )',o) if 'خلاصة' in re.sub(NR,'',b) and all(re.sub(NR,'',x) in re.sub(NR,'',b) for x in keys)]
    bs.sort(key=lambda b:0 if re.search('صحيح البخاري|صحيح مسلم',b) else 1)
    if not bs: print('miss',k);continue
    b=bs[0];n=re.sub(NR,'',b)
    g=re.search(r'خلاصة حكم المحدث : (.+)',n);r=re.search(r'الراوي : ([^|\n]+)',n);m=re.search(r'\| المحدث : ([^|\n]+)',n);s=re.search(r'المصدر : ([^|\n]+)',n);num=re.search(r'الصفحة أو الرقم : (\S+)',n)
    url='https://dorar.net/hadith/search?q='+__import__('urllib.parse').parse.quote(json.load(open(sys.argv[1]))[0]['q']) if False else None
    comp[k]=dict(grade=g.group(1).strip(),narrator=r.group(1).strip(),muhaddith=m.group(1).strip() if m else '',source=s.group(1).strip(),num=num.group(1) if num else '',url='')
    matn[k]=re.sub(r'^\d+ - ','',b.split('\n')[0].strip().lstrip('\ufeff'))
    print(k,'|',comp[k]['grade'][:30],'|',comp[k]['narrator'],'|',comp[k]['muhaddith'],'|',comp[k]['source'],comp[k]['num'])
# urls
import urllib.parse
for f in sys.argv[1:]:
    for c in json.load(open(f)):
        if c['id'] in comp and c['site']=='dorar-h' and not comp[c['id']].get('url'): comp[c['id']]['url']='https://dorar.net/hadith/search?q='+urllib.parse.quote(c['q'])
json.dump(comp,open('verify-data/hadith_compact.json','w'),ensure_ascii=False,indent=0);json.dump(matn,open('verify-data/hadith_matn.json','w'),ensure_ascii=False,indent=0)
