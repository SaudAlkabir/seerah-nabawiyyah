#!/usr/bin/env python3
"""Builds docs/data.js from content/*.py + verified hadith/quran json."""
import json,re,os,sys
ROOT=os.path.dirname(os.path.abspath(__file__))
T=os.path.join(ROOT,'verify-data')
exec(open(os.path.join(ROOT,'content/stations.py'),encoding='utf-8').read())
exec(open(os.path.join(ROOT,'content/people.py'),encoding='utf-8').read())
comp=json.load(open(os.path.join(T,'hadith_compact.json')))
matn=json.load(open(os.path.join(T,'hadith_matn.json')))
quran=json.load(open(os.path.join(T,'quran.json')))
NR='[\u064B-\u0652\u0670\u0640]'
def nmap(o):
    n=[];idx=[]
    for i,ch in enumerate(o):
        if re.match(NR,ch): continue
        n.append(ch);idx.append(i)
    return ''.join(n),idx
SPEC={'h-monday':('ذاك يوم ولدت','علي فيه'),'h-sharh-sadr':('أتاه جبريل','في مكانه'),'h-wahy':('أول ما بدئ','فلق الصبح'),
'h-safa':('أرأيتكم','عذاب شديد'),'h-taif':('بل أرجو','شيئا'),'h-badr':('اللهم أنجز لي','ما وعدتني'),'h-khaybar':('لأعطين الراية','ورسوله'),
'h-ghadir-muslim':('أما بعد','في أهل بيتي'),'h-umar':('والذي نفسي بيده ما لقيك','غير فجك'),'h-uthman':('ألا أستحي','الملائكة'),'h-jafar':('أشبهت','وخلقي'),
'h-rafiq':('اللهم الرفيق','الأعلى'),'h-salman':('لو كان الإيمان','هؤلاء'),'h-ammar':('ويح عمار','إلى النار'),'h-hunayn':('أنا النبي','عبد المطلب'),
'h-saad-muadh':('اهتز العرش','معاذ'),'h-muakhat':('وآخى','في أهلك'),'h-najashi':('نعى لنا','لأخيكم'),'h-ibrahim':('إن العين','لمحزونون'),'h-umamah':('كان يصلي','حملها'),'h-zaynabjahsh':('أسرعكن','يدا'),'h-usamah':('إن تطعنوا','لخليقا لها'),'h-abuayyub':('وكأني أنظر','بفناء أبي أيوب')}
LABEL={'h-monday':'عن يوم الاثنين','h-sharh-sadr':'حادثة شق الصدر','h-ghanam':'رعي الغنم','h-wahy':'بدء الوحي','h-safa':'خطبة الصفا','h-taif':'يوم الطائف','h-aqabah':'نص البيعة','h-cave':'في الغار','h-muakhat':'المؤاخاة','h-badr':'دعاء بدر','h-uhud':'جبل أحد','h-khandaq':'يوم الخندق','h-qurayza':'الأمر بالمسير إلى قريظة','h-shajarah':'أصحاب الشجرة','h-heraclius':'رسالة هرقل','h-khaybar':'راية خيبر','h-mutah':'نعي أمراء مؤتة','h-fath':'تحطيم الأصنام','h-hunayn':'ثبات حنين','h-harun':'لعلي في تبوك','h-wada':'خطبة الوداع','h-akmaltu':'آية إكمال الدين','h-ghadir-muslim':'خطبة غدير خم','h-mawla':'في فضل علي','h-rafiq':'آخر كلماته ﷺ','h-age63':'عمره ﷺ','h-saeed':'العشرة المبشرون','h-hasanayn':'سيدا شباب أهل الجنة','h-hasan-sulh':'الحسن المُصلح','h-khalil':'فضل أبي بكر','h-umar':'فضل عمر','h-uthman':'حياء عثمان','h-amin':'أمين الأمة','h-hawari':'حواري النبي ﷺ','h-saad':'ارمِ فداك أبي وأمي','h-talha':'أوجب طلحة','h-khadijah':'فضل خديجة','h-fatimah':'فضل فاطمة','h-bilal':'بلال في الجنة','h-jafar':'جعفر','h-aishah':'فضل عائشة','h-saad-muadh':'موت سعد','h-najashi':'الصلاة على النجاشي','h-salman':'سلمان وقومه','h-ammar':'عمار','h-ibrahim':'حزنه ﷺ على إبراهيم','h-kusuf':'كسوف الشمس يوم موت إبراهيم','h-umamah':'حمل أمامة في الصلاة','h-zaynabjahsh':'أطولكن يدًا','h-zawwajani':'زوّجني الله من فوق سبع سماوات','h-sawdah':'هبة سودة يومها','h-usamah':'إمارة أسامة','h-ruqayyah':'عثمان ورقية يوم بدر','h-kab':'قصة كعب بن مالك','h-abuayyub':'نزوله ﷺ عند أبي أيوب'}
def excerpt(k):
    o=matn[k]
    if k in SPEC:
        n,idx=nmap(o);a,b=SPEC[k]
        i=n.find(a)
        if i<0: print('SPEC start miss',k,file=sys.stderr); return o
        j=n.find(b,i+len(a))
        if j<0: print('SPEC end miss',k,file=sys.stderr); return o
        j+=len(b); s=o[idx[i]:(idx[j] if j<len(idx) else len(o))].strip(' ،,.')
        return ('… ' if i>0 else '')+s+(' …' if j<len(n)-2 else '')
    return o
SKIP={'h-hamzah':'سند الرواية التي ظهرت أولًا في الدرر ضعيف؛ لم نعرضه','h-khalid':'الرواية التي ظهرت في الدرر ضعيفة؛ لم نعرضها','h-ten':'استُعمل بدلًا منه حديث سعيد بن زيد'}
H={}
for k,v in comp.items():
    if k in SKIP or k not in matn: continue
    H[k]=dict(label=LABEL.get(k,''),text=excerpt(k),narrator=v['narrator'],grade=v['grade'].strip('[]'),muhaddith=v['muhaddith'] or '',source=v['source'],num=v['num'],url=v['url'])
used=set(h for s in S for h in s['hadith'])|set(h for p in P for h in p['hadith'])
miss=[h for h in used if h not in H]
if miss: print('UNVERIFIED hadith referenced (dropped):',miss,file=sys.stderr)
for s in S: s['hadith']=[h for h in s['hadith'] if h in H]
for p in P: p['hadith']=[h for h in p['hadith'] if h in H]
Q={k:dict(surah=v['surah'],text=v['text'],ref=k) for k,v in quran.items()}
pids={p['id'] for p in P}
for s in S:
    for x in s['people']:
        assert x in pids,(s['id'],x)
    for x in s['quran']: assert x in Q,(s['id'],x)
data=dict(family=FAMILY,eras=[dict(id=a,title=b,sub=c) for a,b,c in ERAS],stations=S,people=P,cats=[dict(id=a,title=b) for a,b in CATS],hadith=H,quran=Q)
open(os.path.join(ROOT,'docs/data.js'),'w',encoding='utf-8').write('window.SEERAH='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('stations',len(S),'people',len(P),'hadith',len(H),'quran',len(Q))
