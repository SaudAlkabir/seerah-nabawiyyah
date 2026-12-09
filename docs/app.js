(function(){
'use strict';
var D=window.SEERAH,M=window.SEERAH_MAP,app=document.getElementById('app');
var L='ar',EN=null,KEEP=false;
function T(s){return L==='en'&&EN&&EN.ui[s]||s}
var ST=D.stations,PE=D.people,byS={},byP={},byE={};
ST.forEach(function(s,i){s.i=i;byS[s.id]=s});PE.forEach(function(p){byP[p.id]=p;p.st=[]});
D.eras.forEach(function(e,i){e.n=i+1;byE[e.id]=e});
ST.forEach(function(s){s.people.forEach(function(id){byP[id].st.push(s.id)})});
var AD='٠١٢٣٤٥٦٧٨٩';function ari(n){return String(n).replace(/\d/g,function(d){return AD[d]})}function ar(n){return L==='en'?String(n):ari(n)}
function escRaw(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function trHTML(rec){if(!rec||!rec.text)return'';var lab=rec.src==='sunnah'?'':'<span class="approx">Approximate translation. </span>';var body=escRaw(rec.text);if(rec.url)body='<a href="'+escRaw(rec.url)+'" target="_blank" rel="noopener">'+body+'</a>';return '<span class="ar-tr">'+lab+body+'</span>'}
function wrapAr(m,withTr){var punct='';if(/[.,]$/.test(m)){punct=m.slice(-1);m=m.slice(0,-1)}var rec=null;if(withTr&&L==='en'&&EN&&EN.nq){rec=EN.nq[m]||EN.nq[m.replace(/[«»]/g,'')]||EN.nq['«'+m.replace(/[«»]/g,'')+'»']}var inner=rec?m+trHTML(rec):m;var long=!!rec||m.length>40||m.charAt(0)==='«';return (long?'<span class="arq arq-b" dir="rtl">':'<span class="arq" dir="rtl">')+inner+'</span>'+(rec?'':punct)}
function esc(t){var s=escRaw(t);if(L==='en')s=s.replace(/«[^»]+»[.,]?|[\u0600-\u06FF](?:[\u0600-\u06FF\u064B-\u0652\u0670\u0640\s،؛؟,.…\-]|\.(?:\.\.)?)*[\u0600-\u06FF\u064B-\u0652؟»][.,]?/g,function(m){return wrapAr(m,true)});return s}
function escArOnly(t){var s=escRaw(t);if(L==='en')s=s.replace(/«[^»]+»[.,]?|[\u0600-\u06FF](?:[\u0600-\u06FF\u064B-\u0652\u0670\u0640\s،؛؟,.…\-]|\.(?:\.\.)?)*[\u0600-\u06FF\u064B-\u0652؟»][.,]?/g,function(m){return wrapAr(m,false)});return s}
function norm(t){return String(t||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()}
function pname(p){return p.name+(p.ra?' <small style="color:var(--muted);font-weight:400">('+p.ra+')</small>':'')}
function inCat(p,c){return p.cat===c||(p.also||[]).indexOf(c)>=0}
function pcard(p){return '<a class="pcard" href="#/p/'+p.id+'"><span class="av">'+p.icon+'</span><b>'+esc(p.name)+'</b><small>'+esc(p.title)+'</small></a>'}
function hadithBox(id){var h=D.hadith[id];if(!h)return'';
 var tr=(L==='en'&&EN&&EN.hbox&&EN.hbox[id])?trHTML(EN.hbox[id]):'';
 return '<div class="hadith"><div class="lbl">📜 '+esc(h.label||T('حديث'))+'</div><div class="matn">«'+escRaw(h.text)+'»</div>'+tr+'<div class="meta"><span class="grade">'+esc(h.grade)+T('</span>الراوي: ')+esc(h.narrator)+(h.muhaddith?T(' · المحدث: ')+esc(h.muhaddith):'')+T(' · المصدر: ')+esc(h.source)+(h.num?' ('+esc(ar(h.num))+')':'')+' · <a href="'+esc(h.url)+T('" target="_blank" rel="noopener">التحقق في الدرر السنية ↗</a></div></div>')}
function quranBox(id){var q=D.quran[id];if(!q)return'';
 var t=q.text.replace(/﴿(\d+)﴾/g,function(m,n){return '﴿'+ari(n)+'﴾'});var r=id.split(':');
 return '<div class="quran"><div class="ayat">'+esc(t)+'</div><div class="ref">'+esc(q.surah)+(r[1]?(L==='en'&&/-/.test(r[1])?' — verses ':T(' — الآية '))+ar(r[1]):'')+'</div></div>'}
function setNav(r){document.body.classList.toggle('journey-home',r==='home'&&(!location.hash||location.hash==='#/'||location.hash==='#'));[].forEach.call(document.querySelectorAll('.bottom-nav a'),function(a){a.classList.toggle('on',a.dataset.r===r)})}
function title(t){document.title=t?t+T(' — السيرة النبوية'):T('السيرة النبوية — حكاية خطوة بخطوة')}
function tl(list){return '<ol class="timeline">'+list.map(function(s){return '<li><a href="#/s/'+s.id+'"><span class="ticon">'+s.icon+T('</span><span><span class="tnum">المحطة ')+ar(s.i+1)+'</span><span class="ttitle">'+esc(s.title)+'</span><span class="tdate">'+esc(s.date)+'</span></span></a></li>'}).join('')+'</ol>'}

function copyHome(arabic,english){return L==='en'?english:arabic}
function home(){setNav('home');title();
 var last=null;try{last=localStorage.getItem('last')}catch(e){}
 var resume=last&&byS[last];
 var links=[['story','المحطات','Stations'],['map','الخريطة','Map'],['people','الصحابة','Companions']];
 var h='<section class="hero journey-hero"><div class="journey-eyebrow">'+copyHome('رحلة عبر '+ar(ST.length)+' محطة','A journey through '+ar(ST.length)+' stations')+'</div><h1>'+copyHome('السيرة النبوية','The Prophetic Biography')+'</h1><p>'+copyHome('اقرأ سيرة النبي محمد ﷺ<br>من مولده إلى وفاته.','Read the story of Prophet Muhammad ﷺ,<br>from his birth to his passing.')+'</p><a class="btn journey-start" href="#/s/'+(resume?resume.id:ST[0].id)+'">'+(resume?copyHome('أكمل القراءة','Continue reading'):copyHome('ابدأ القصة','Start the story'))+' <span aria-hidden="true" class="journey-arrow">'+copyHome('←','→')+'</span></a>';
 if(resume)h+='<p class="journey-resume">'+esc(resume.title)+' · <a href="#/s/'+ST[0].id+'">'+copyHome('ابدأ من جديد','Start from the beginning')+'</a></p>';
 h+='<nav class="journey-links" aria-label="'+copyHome('استكشف السيرة','Explore the biography')+'">'+links.map(function(x){return '<a href="#/'+x[0]+'">'+copyHome(x[1],x[2])+'</a>'}).join('')+'</nav></section>';
 h+='<div class="journey-chapters"><div class="journey-heading"><div><span>'+copyHome('تتبّع السيرة بالترتيب','Read in chronological order')+'</span><h2>'+copyHome('محطات الرحلة','Stations of the journey')+'</h2></div><a href="#/story">'+copyHome('كل المحطات ←','All stations →')+'</a></div>';
 D.eras.forEach(function(e){var l=ST.filter(function(s){return s.era===e.id});
  h+='<section class="era"><h2><span class="era-num">'+ar(e.n)+'</span>'+esc(e.title)+'</h2><p class="sub">'+esc(e.sub)+' · '+ar(l.length)+T(' محطات</p>')+tl(l.slice(0,3))+(l.length>3?'<p><a href="#/story/'+e.id+T('">عرض كل محطات هذه المرحلة (')+ar(l.length)+') ←</a></p>':'')+'</section>'});
 h+='<nav class="journey-more" aria-label="'+copyHome('أقسام إضافية','More sections')+'"><a href="#/people/ten">'+copyHome('العشرة المبشرون','The Ten Given Glad Tidings')+'</a><a href="#/family">'+copyHome('أسرة النبي ﷺ','The Prophet’s family')+'</a></nav></div>';
 app.innerHTML=h}

function story(eid){setNav('story');title(T('المحطات'));
 var h=T('<h1>📖 القصة كاملة</h1><p class="sub" style="color:var(--muted)">اقرأ المحطات بالترتيب، أو اختر مرحلة:</p><div class="tabs"><a href="#/story" class="')+(!eid?'on':'')+T('">الكل</a>')+D.eras.map(function(e){return '<a href="#/story/'+e.id+'" class="'+(eid===e.id?'on':'')+'">'+ar(e.n)+'. '+esc(e.title)+'</a>'}).join('')+'</div>';
 D.eras.forEach(function(e){if(eid&&eid!==e.id)return;var l=ST.filter(function(s){return s.era===e.id});
  h+='<section class="era"><h2><span class="era-num">'+ar(e.n)+'</span>'+esc(e.title)+'</h2><p class="sub">'+esc(e.sub)+'</p>'+tl(l)+'</section>'});
 app.innerHTML=h}

function station(id){var s=byS[id];if(!s)return notFound();setNav('story');title(s.title);
 try{localStorage.setItem('last',id)}catch(e){}
 var e=byE[s.era],prev=ST[s.i-1],next=ST[s.i+1],reg=M.region(s.place),rn=M.R[reg]?M.R[reg].n:'';
 var h='<div class="stbar">'+(prev?'<a class="sb-prev" href="#/s/'+prev.id+T('">→ السابقة</a>'):'<span></span>')+T('<a class="sb-home" href="#/">🏠 الرئيسية</a>')+(next?'<a class="sb-next" href="#/s/'+next.id+T('">التالية ←</a>'):T('<a class="sb-next" href="#/people">الصحابة ←</a>'))+'</div>';
 h+=T('<div class="crumbs"><a href="#/story">المحطات</a> › <a href="#/story/')+e.id+'">'+esc(e.title)+'</a></div>';
 h+=T('<div class="progress" aria-label="التقدم"><i style="width:')+((s.i+1)/ST.length*100)+'%"></i></div>';
 h+='<div style="display:flex;gap:.7rem;align-items:center"><span class="st-icon">'+s.icon+T('</span><div><div class="tnum">المحطة ')+ar(s.i+1)+T(' من ')+ar(ST.length)+'</div><h1 style="margin:0">'+esc(s.title)+'</h1></div></div>';
 h+='<div class="chips"><span class="chip">🗓️ '+esc(s.date)+'</span>'+(rn?'<a class="chip" href="#/map/'+reg+'">📍 '+esc(rn)+'</a>':'')+'</div>';
 h+='<div class="story">'+esc(s.intro)+'</div>';
 h+=T('<section class="sec"><h2>🧭 ماذا حدث؟</h2><ul class="events">')+s.events.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></section>';
 if(s.people.length)h+=T('<section class="sec"><h2>👥 شخصيات هذه المحطة</h2><p style="color:var(--muted);margin:.1rem 0 .5rem;font-size:.9rem">اضغط على الشخصية لتقرأ سيرتها</p><div class="people-row">')+s.people.map(function(p){return pcard(byP[p])}).join('')+'</div></section>';
 if(s.quran.length)h+=T('<section class="sec"><h2>📗 من القرآن الكريم</h2>')+s.quran.map(quranBox).join('')+'</section>';
 if(s.hadith.length)h+=T('<section class="sec"><h2>📜 من السنة النبوية</h2>')+s.hadith.map(hadithBox).join('')+'</section>';
 if(s.note)h+=T('<section class="sec"><div class="note">💡 <b>تنبيه علمي:</b> ')+esc(s.note)+'</div></section>';
 h+=T('<section class="sec"><h2>🌱 دروس وعبر</h2><ul class="lessons">')+s.lessons.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></section>';
 h+='<div class="pager">'+(next?'<a class="next" href="#/s/'+next.id+T('"><small>المحطة التالية ←</small><b>')+esc(next.title)+'</b></a>':T('<a class="next" href="#/people"><small>انتهت القصة ←</small><b>تعرّف على الصحابة</b></a>'))+(prev?'<a class="prev" href="#/s/'+prev.id+T('"><small>→ المحطة السابقة</small><b>')+esc(prev.title)+'</b></a>':T('<a class="prev" href="#/"><small>→</small><b>الرئيسية</b></a>'))+'</div>';
 app.innerHTML=h;swipe(next&&('#/s/'+next.id),prev&&('#/s/'+prev.id));
 [].forEach.call(app.querySelectorAll('a.pcard,a.chip,.crumbs a'),function(x){x.addEventListener('click',function(){try{sessionStorage.setItem('ret',JSON.stringify({id:id,y:window.scrollY}))}catch(e){}})})}

function people(cat){setNav('people');title(T('الشخصيات'));
 var h=T('<h1>👥 الشخصيات والصحابة</h1><div class="tabs"><a href="#/people" class="')+(!cat?'on':'')+T('">الكل</a>')+D.cats.map(function(c){return '<a href="#/people/'+c.id+'" class="'+(cat===c.id?'on':'')+'">'+esc(c.title)+'</a>'}).join('')+'</div>';
 D.cats.forEach(function(c){if(cat&&cat!==c.id)return;var l=PE.filter(function(p){return inCat(p,c.id)});
  h+='<section class="sec"><h2>'+esc(c.title)+' <small style="color:var(--muted);font-weight:400">('+ar(l.length)+')</small></h2>';
  if(c.id==='ten')h+=hadithBox('h-saeed');
  if(c.id==='bayt')h+=hadithBox('h-hasanayn');
  h+='<div class="people-row">'+l.map(pcard).join('')+'</div></section>'});
 app.innerHTML=h}

function family(){setNav('people');title(T('أسرة النبي ﷺ وأهل بيته'));
 var h=T('<h1>🏡 أسرة النبي ﷺ وأهل بيته</h1><p style="color:var(--muted)">زوجاته وأولاده وأحفاده وأعمامه وعماته ومواليه. اضغط على أي اسم لقراءة سيرته.</p><div class="tabs">')+D.family.map(function(id){var c=D.cats.filter(function(x){return x.id===id})[0];return '<a href="#/fam-'+id+'" data-jump="'+id+'">'+esc(c.title)+'</a>'}).join('')+'</div>';
 D.family.forEach(function(id){var c=D.cats.filter(function(x){return x.id===id})[0];var l=PE.filter(function(p){return inCat(p,id)});
  h+='<section class="sec" id="fam-'+id+'"><h2>'+esc(c.title)+' <small style="color:var(--muted);font-weight:400">('+ar(l.length)+')</small></h2>'+(id==='imaa'?T('<p class="note" style="margin:.3rem 0 .6rem">الإماء غير الزوجات؛ والمشهور أن مارية رضي الله عنها ليست من أمهات المؤمنين، وفيه خلاف.</p>'):'')+'<div class="people-row">'+l.map(pcard).join('')+'</div></section>'});
 app.innerHTML=h;
 [].forEach.call(app.querySelectorAll('[data-jump]'),function(x){x.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById('fam-'+x.dataset.jump);t&&t.scrollIntoView({behavior:'smooth'})})})}
function person(id){var p=byP[id];if(!p)return notFound();setNav('people');title(p.name);
 var c=D.cats.filter(function(x){return x.id===p.cat})[0];
 var h=T('<div class="crumbs"><a href="#/people">الشخصيات</a> › <a href="#/people/')+p.cat+'">'+esc(c.title)+'</a></div>';
 h+='<div class="person-head"><span class="av">'+p.icon+'</span><div><h1>'+pname(p)+'</h1><p>'+esc(p.title)+'</p></div></div>';
 h+='<div class="card" style="font-size:1.05rem">'+esc(p.bio)+'</div>';
 if(p.facts.length)h+=T('<section class="sec"><h2>📌 في سطور</h2><ul class="facts">')+p.facts.map(function(f){return '<li>'+esc(f)+'</li>'}).join('')+'</ul></section>';
 if(p.hadith.length)h+=T('<section class="sec"><h2>📜 من الأحاديث</h2>')+p.hadith.map(hadithBox).join('')+'</section>';
 if(p.st.length)h+=T('<section class="sec"><h2>🧭 يظهر في هذه المحطات</h2>')+tl(p.st.map(function(x){return byS[x]}))+'</section>';
 var same=PE.filter(function(x){return x.cat===p.cat&&x.id!==p.id});
 if(same.length)h+=T('<section class="sec"><h2>من ')+esc(c.title)+T(' أيضًا</h2><div class="people-row">')+same.map(pcard).join('')+'</div></section>';
 app.innerHTML=h}

function map(sel){setNav('map');title(T('الخريطة'));
 var h=T('<h1>🗺️ خريطة السيرة</h1><p class="map-hint">اضغط على أي مكان لترى ما حدث فيه. الرقم البرتقالي = عدد المحطات. الخط المنقّط = طريق الهجرة.</p><div class="map-wrap">')+svgT(M.svg(ST))+'</div><div class="map-panel" id="mp"></div>';
 app.innerHTML=h;
 function show(r){[].forEach.call(app.querySelectorAll('.pin'),function(g){g.classList.toggle('on',g.dataset.r===r)});
  var l=ST.filter(function(s){return M.region(s.place)===r}),n=M.R[r].n;
  document.getElementById('mp').innerHTML='<div class="card"><h2>📍 '+esc(n)+'</h2>'+(l.length?tl(l):T('<p>لا توجد محطات هنا بعد.</p>'))+'</div>';
  if(location.hash!=='#/map/'+r)history.replaceState(null,'','#/map/'+r)}
 [].forEach.call(app.querySelectorAll('.pin'),function(g){g.addEventListener('click',function(){show(g.dataset.r);document.getElementById('mp').scrollIntoView({behavior:'smooth',block:'start'})});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(g.dataset.r)}})});
 if(sel&&M.R[sel])show(sel)}

function search(q){setNav('');title(T('بحث'));
 app.innerHTML=T('<h1>🔍 بحث</h1><input class="search-box" id="q" type="search" placeholder="ابحث عن محطة أو شخصية أو حديث… مثل: بدر، خديجة، الحديبية" value="')+esc(q||'')+'" autofocus><div class="results" id="res"></div>';
 var inp=document.getElementById('q'),res=document.getElementById('res');
 function run(){var v=norm(inp.value.trim());if(v.length<2){res.innerHTML=T('<p style="color:var(--muted)">اكتب حرفين على الأقل.</p>');return}
  var out=[];
  ST.forEach(function(s){var t=norm(s.title),b=norm(s.intro+' '+s.events.join(' '));if(t.indexOf(v)>=0||b.indexOf(v)>=0)out.push({w:t.indexOf(v)>=0?0:2,h:'<a href="#/s/'+s.id+'">'+s.icon+' <b>'+esc(s.title)+T('</b><br><small>محطة · ')+esc(s.date)+'</small></a>'})});
  PE.forEach(function(p){var t=norm(p.name),b=norm(p.title+' '+p.bio);if(t.indexOf(v)>=0||b.indexOf(v)>=0)out.push({w:t.indexOf(v)>=0?1:3,h:'<a href="#/p/'+p.id+'">'+p.icon+' <b>'+esc(p.name)+T('</b><br><small>شخصية · ')+esc(p.title)+'</small></a>'})});
  Object.keys(D.hadith).forEach(function(k){var x=D.hadith[k];if(norm(x.text).indexOf(v)>=0){var s=ST.filter(function(s){return s.hadith.indexOf(k)>=0})[0],p=PE.filter(function(p){return p.hadith.indexOf(k)>=0})[0];var link=s?'#/s/'+s.id:p?'#/p/'+p.id:'#/';out.push({w:4,h:'<a href="'+link+'">📜 '+esc(x.text.slice(0,90))+T('…<br><small>حديث · ')+esc(x.source)+'</small></a>'})}});
  out.sort(function(a,b){return a.w-b.w});
  res.innerHTML=out.length?'<p style="color:var(--muted)">'+ar(out.length)+T(' نتيجة</p>')+out.map(function(o){return o.h}).join(''):T('<p>لا توجد نتائج.</p>')}
 inp.addEventListener('input',run);if(q)run()}

function about(){setNav('');title(T('عن الموقع'));
 var nh=Object.keys(D.hadith).length;
 app.innerHTML=T('<h1>ℹ️ عن الموقع</h1><div class="card"><p>موقع تعليمي مبسّط يحكي السيرة النبوية على صاحبها أفضل الصلاة والسلام كقصة مرتبة في ')+ar(ST.length)+T(' محطة، مع ')+ar(PE.length)+T(' شخصية، وخريطة كرتونية سهلة.</p><p><b>جهد فردي، يُراجَع ما فيه على أهل العلم.</b> وقد تقع فيه أخطاء أو تفاصيل تاريخية تحتاج إلى تدقيق، والمختلف فيه نبّهنا عليه بعبارة «على المشهور» أو «اختلف العلماء».</p><p>إن وجدت خطأً أو عندك ملاحظة، فراسلنا على: <a href="mailto:smfy.youforever@gmail.com" dir="ltr">smfy.youforever@gmail.com</a> وسنصحّحه بإذن الله.</p></div>')+
 T('<div class="card"><h2>منهج التحقق</h2><ul><li>كل حديث معروض (')+ar(nh)+T(' حديثًا) رُوجع في <a href="https://dorar.net/hadith" target="_blank" rel="noopener">الموسوعة الحديثية — الدرر السنية</a>، ويُذكر معه الراوي والمصدر والحكم كما ظهر هناك، مع رابط للتحقق.</li><li>الأحاديث التي ظهرت ضعيفة أو لم نتمكن من التحقق منها حُذفت.</li><li>نصوص الآيات منقولة بالرسم العثماني من مصحف رقمي معتمد (Tanzil).</li><li>التواريخ والأحداث الكبرى رُوجعت في <a href="https://dorar.net/history" target="_blank" rel="noopener">الموسوعة التاريخية — الدرر السنية</a>، وفي مواقع <a href="https://binbaz.org.sa" target="_blank" rel="noopener">الشيخ ابن باز</a> و<a href="https://binothaimeen.net" target="_blank" rel="noopener">الشيخ ابن عثيمين</a> رحمهما الله في المسائل التي تحتاج تنبيهًا (كتاريخ الإسراء، وغدير خم).</li><li>ما فيه خلاف بين أهل السير ذُكر بعبارة «على المشهور».</li></ul></div>')+
 T('<div class="card"><h2>المراجع العامة</h2><ul><li>صحيح البخاري، صحيح مسلم (عبر الدرر السنية)</li><li>السيرة النبوية لابن هشام، الرحيق المختوم للمباركفوري</li><li>الموسوعة التاريخية — الدرر السنية</li></ul><p style="color:var(--muted)">إن وجدت خطأ فنرجو التنبيه عليه على: <a href="mailto:smfy.youforever@gmail.com" dir="ltr">smfy.youforever@gmail.com</a></p></div>');
}
function notFound(){app.innerHTML=T('<div class="card"><h1>الصفحة غير موجودة</h1><a class="btn sec" href="#/">الرئيسية</a></div>')}

var sx=null,sy=null,goN=null,goP=null;
function swipe(n,p){goN=n;goP=p}
app.addEventListener('touchstart',function(e){if(!goN&&!goP)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
app.addEventListener('touchend',function(e){if(sx==null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;
 if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.8){var rx=L==='en'?-dx:dx;if(rx>0&&goN)location.hash=goN;else if(rx<0&&goP)location.hash=goP}},{passive:true});
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'&&goN)location.hash=goN;if(e.key==='ArrowLeft'&&goP)location.hash=goP});

function retBar(){var b=document.getElementById('retBar');if(b)b.remove();var r=null;try{r=JSON.parse(sessionStorage.getItem('ret')||'null')}catch(e){}
 if(!r||!byS[r.id])return;var cur=location.hash;if(cur==='#/s/'+r.id){try{sessionStorage.removeItem('ret')}catch(e){};return}
 b=document.createElement('a');b.id='retBar';b.className='retbar';b.href='#/s/'+r.id;b.innerHTML=T('↩ العودة إلى القصة: <b>')+esc(byS[r.id].title)+'</b>';
 b.addEventListener('click',function(){restoreY=r.y});document.body.appendChild(b)}
var restoreY=null,stack=[],ys={};
function route(){var h=location.hash.replace(/^#\/?/,'').split('/');goN=goP=null;closeMenu();var keep=KEEP,y0=window.scrollY;KEEP=false;
 switch(h[0]){case'':home();break;case's':station(h[1]);break;case'story':story(h[1]);break;case'p':person(h[1]);break;case'people':people(h[1]);break;case'family':family();break;case'map':map(h[1]);break;case'search':search(decodeURIComponent(h[1]||''));break;case'about':about();break;default:notFound()}
 document.body.dataset.journeyView=h[0]||'home';
 if(h[0]){
  var heading=app.querySelector(':scope > h1');
  if(heading){
   var lead=heading.firstChild;
   if(lead&&lead.nodeType===3)lead.nodeValue=lead.nodeValue.replace(/^(?:📖|🗺️|👥|🏡|🔍|ℹ️)\s*/u,'');
   var label=document.createElement('span');
   label.className='inside-kicker';label.textContent=copyHome('السيرة النبوية','The Prophetic Biography');
   heading.before(label);
  }
 }
 document.documentElement.classList.remove('opening','opening-home');
 if(keep){window.scrollTo(0,y0);retBar();return}
 var key=location.hash||'#/';if(stack.length>1&&stack[stack.length-2]===key){stack.pop();if(restoreY==null&&ys[key]!=null)restoreY=ys[key]}else stack.push(key);
 if(restoreY!=null){var y=restoreY;restoreY=null;setTimeout(function(){window.scrollTo(0,y)},30)}else if(h[0]!=='map'||!h[1])window.scrollTo(0,0);
 retBar()}
window.addEventListener('scroll',function(){ys[location.hash||'#/']=window.scrollY},{passive:true});
window.addEventListener('hashchange',route);

var menuBtn=document.getElementById('menuBtn'),drawer=document.getElementById('drawer');
function closeMenu(){drawer.hidden=true;menuBtn.setAttribute('aria-expanded','false')}
menuBtn.addEventListener('click',function(e){e.stopPropagation();drawer.hidden=!drawer.hidden;menuBtn.setAttribute('aria-expanded',String(!drawer.hidden))});
document.addEventListener('click',function(e){if(!drawer.hidden&&!drawer.contains(e.target))closeMenu()});
document.getElementById('themeBtn').addEventListener('click',function(){var r=document.documentElement,d=(r.dataset.theme==='dark'||(!r.dataset.theme&&document.body.classList.contains('journey-home')))?'light':'dark';r.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}});
[].forEach.call(document.querySelectorAll('[data-fs]'),function(b){b.addEventListener('click',function(){var cur=parseFloat(getComputedStyle(document.documentElement).fontSize)||17;var n=Math.max(14,Math.min(24,cur+(+b.dataset.fs)));document.documentElement.style.setProperty('--fs',n+'px');try{localStorage.setItem('fs',n)}catch(e){}})});
if(!localStorage.getItem('theme')&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';

/* ---- English layer: lazy-loaded (en.js), Arabic visitors download nothing extra ---- */
var ORIG=null,SN=null,descM=document.querySelector('meta[name=description]'),langBtn=document.getElementById('langBtn');
function svgT(h){if(L!=='en'||!EN)return h;Object.keys(EN.maptxt).forEach(function(k){h=h.split(k).join(EN.maptxt[k])});return h}
function backup(){if(ORIG)return;ORIG={st:{},pe:{},er:{},ca:{},ha:{},qu:{},rg:{}};
 ST.forEach(function(s){ORIG.st[s.id]={title:s.title,date:s.date,intro:s.intro,events:s.events,lessons:s.lessons,note:s.note}});
 PE.forEach(function(p){ORIG.pe[p.id]={name:p.name,title:p.title,bio:p.bio,facts:p.facts,ra:p.ra}});
 D.eras.forEach(function(e){ORIG.er[e.id]={title:e.title,sub:e.sub}});D.cats.forEach(function(c){ORIG.ca[c.id]=c.title});
 Object.keys(D.hadith).forEach(function(k){var h=D.hadith[k];ORIG.ha[k]={label:h.label,grade:h.grade,muhaddith:h.muhaddith,source:h.source,narrator:h.narrator}});
 Object.keys(D.quran).forEach(function(k){ORIG.qu[k]=D.quran[k].surah});Object.keys(M.R).forEach(function(k){ORIG.rg[k]=M.R[k].n})}
function swapData(en){backup();
 ST.forEach(function(s){var o=ORIG.st[s.id],e=en&&EN.st[s.id];for(var k in o)s[k]=e&&e[k]!=null?e[k]:o[k]});
 PE.forEach(function(p){var o=ORIG.pe[p.id],e=en&&EN.pe[p.id];for(var k in o)p[k]=e&&e[k]!=null?e[k]:o[k];if(en)p.ra=EN.ra[o.ra]||o.ra});
 D.eras.forEach(function(x){var o=ORIG.er[x.id],e=en&&EN.eras[x.id];x.title=e?e.title:o.title;x.sub=e?e.sub:o.sub});
 D.cats.forEach(function(c){c.title=en&&EN.cats[c.id]||ORIG.ca[c.id]});
 Object.keys(D.hadith).forEach(function(k){var h=D.hadith[k],o=ORIG.ha[k];
  h.label=en&&EN.hl[k]||o.label;h.grade=en&&EN.grade[o.grade]||o.grade;h.muhaddith=en&&EN.muh[o.muhaddith]||o.muhaddith;h.source=en&&EN.src[o.source]||o.source;h.narrator=en&&EN.narr[o.narrator]||o.narrator});
 Object.keys(D.quran).forEach(function(k){D.quran[k].surah=en&&EN.surah[k.split(':')[0]]||ORIG.qu[k]});
 Object.keys(M.R).forEach(function(k){M.R[k].n=en&&EN.regions[ORIG.rg[k]]||ORIG.rg[k]})}
function statics(){if(!SN){SN=[];[].forEach.call(document.querySelectorAll('.top,.drawer,.bottom-nav,.foot'),function(r){
  var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),n;while(n=w.nextNode()){if(/[\u0621-\u064A]/.test(n.nodeValue))SN.push({n:n,o:n.nodeValue})}
  [].forEach.call(r.querySelectorAll('[aria-label]'),function(e){var v=e.getAttribute('aria-label');if(/[\u0621-\u064A]/.test(v))SN.push({e:e,o:v})})})}
 SN.forEach(function(x){var t=x.o.trim(),v=L==='en'&&EN.ui[t]?x.o.replace(t,EN.ui[t]):x.o;if(x.n)x.n.nodeValue=v;else x.e.setAttribute('aria-label',v)})}
function apply(l){L=l;var r=document.documentElement;r.lang=l;r.dir=l==='en'?'ltr':'rtl';swapData(l==='en');statics();
 if(descM){if(!descM.dataset.o)descM.dataset.o=descM.content;descM.content=l==='en'?'The Prophetic Biography told as a story: ordered stations, people, a cartoon map, the Ten Given Glad Tidings and the Prophet’s family, with hadith verified on Dorar.net.':descM.dataset.o}
 if(langBtn){langBtn.textContent=l==='en'?'عربي':'English';langBtn.setAttribute('aria-label',l==='en'?'التبديل إلى العربية':'Switch to English')}}
function loadEN(cb){if(EN)return cb(true);var sc=document.createElement('script');sc.src='en.js?v=3';sc.onload=function(){EN=window.SEERAH_EN;if(EN&&EN.css){var st=document.createElement('style');st.textContent=EN.css;document.head.appendChild(st)}cb(!!EN)};sc.onerror=function(){cb(false)};document.head.appendChild(sc)}
function setLang(l,first){
 if(l==='en'){loadEN(function(ok){if(!ok){apply('ar');try{localStorage.removeItem('lang')}catch(e){}if(!first)alert('English is not available offline yet. Connect once to load it.');if(first)boot();return}
  apply('en');try{localStorage.setItem('lang','en')}catch(e){}if(first)boot();else{KEEP=true;route()}})}
 else{apply('ar');try{localStorage.setItem('lang','ar')}catch(e){}if(first)boot();else{KEEP=true;route()}}}
if(langBtn)langBtn.addEventListener('click',function(){setLang(L==='en'?'ar':'en')});
function boot(){route();

if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('sw.js').then(function(reg){
 }).catch(function(){});
 var hadCtl=!!navigator.serviceWorker.controller,reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(reloaded||!hadCtl)return;reloaded=true;location.reload()});
}
}
var sl=null;try{sl=localStorage.getItem('lang')}catch(e){}
if(sl==='en')setLang('en',true);else boot();
})();
