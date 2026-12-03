/* Cartoon map of Hijaz & neighbours — hand-drawn style SVG, no tiles, no API keys */
window.SEERAH_MAP=(function(){
 var R={
  makkah:{n:'مكة المكرمة',x:475,y:790,big:1,e:'🕋'},
  madinah:{n:'المدينة المنورة',x:420,y:465,big:1,e:'🕌'},
  taif:{n:'الطائف',x:562,y:822,e:'⛰️'},
  hunayn:{n:'حُنين',x:545,y:712,e:'🏹'},
  banusad:{n:'بادية بني سعد',x:515,y:905,e:'🐑'},
  hudaybiyyah:{n:'الحديبية',x:392,y:760,e:'📜'},
  ghadir:{n:'غدير خُمّ',x:365,y:680,e:'💧'},
  muraysi:{n:'المريسيع',x:458,y:640,e:'💧'},
  abwa:{n:'الأبواء / ودّان',x:335,y:608,e:'🕊️'},
  badr:{n:'بدر',x:300,y:538,e:'⚔️'},
  khaybar:{n:'خيبر',x:400,y:360,e:'🏰'},
  dumat:{n:'دومة الجندل',x:455,y:150,e:'🐾'},
  tabuk:{n:'تبوك',x:165,y:250,e:'🏜️'},
  mutah:{n:'مؤتة (الشام)',x:110,y:65,e:'🗡️'},
  habasha:{n:'إلى الحبشة',x:215,y:885,e:'⛵',far:1}
 };
 var ALIAS={hira:'makkah',thawr:'makkah',arafat:'makkah',uhud:'madinah'};
 function region(p){return ALIAS[p]||p}
 function svg(stations){
  var cnt={};stations.forEach(function(s){var r=region(s.place);cnt[r]=(cnt[r]||0)+1});
  var o=[];
  o.push('<svg viewBox="0 0 600 960" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="خريطة كرتونية لمحطات السيرة">');
  o.push('<defs><pattern id="waves" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M0 10 q10 -8 20 0 t20 0" fill="none" stroke="#9fd3e6" stroke-width="2" stroke-linecap="round"/></pattern>'+
   '<filter id="rough"><feTurbulence baseFrequency="0.03" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="6"/></filter></defs>');
  // sea background
  o.push('<rect width="600" height="960" fill="#bfe6f2"/><rect width="600" height="960" fill="url(#waves)" opacity=".7"/>');
  // land (Arabia) — hand-drawn coast
  o.push('<path filter="url(#rough)" d="M30 0 L600 0 L600 960 L520 960 C500 930 470 900 440 870 C410 840 380 810 360 780 C345 750 330 720 315 690 C300 655 285 620 270 590 C250 550 230 510 210 480 C185 440 160 410 140 385 C110 345 85 310 60 280 C45 255 35 220 32 190 C30 140 30 70 30 0 Z" fill="#f6dfa6" stroke="#b8894a" stroke-width="5" stroke-linejoin="round"/>');
  // Sinai / Africa bits
  o.push('<path filter="url(#rough)" d="M0 120 L22 160 L28 230 L0 260 Z" fill="#f1d595" stroke="#b8894a" stroke-width="4"/>');
  o.push('<path filter="url(#rough)" d="M0 760 C40 800 90 850 130 890 C160 920 190 945 205 960 L0 960 Z" fill="#f1d595" stroke="#b8894a" stroke-width="4"/>');
  o.push('<text x="20" y="925" font-size="20" fill="#8a6a3a" font-weight="700">أفريقيا</text>');
  // dunes
  [[520,300],[480,380],[540,470],[500,640],[560,700],[300,200],[350,330],[250,360],[520,560],[470,620]].forEach(function(d){o.push('<path d="M'+d[0]+' '+d[1]+' q18 -16 36 0 q18 -12 34 0" fill="none" stroke="#d9b56c" stroke-width="4" stroke-linecap="round"/>')});
  // mountains (Sarawat)
  [[520,560],[578,640],[592,760],[480,420],[340,420],[545,470]].forEach(function(m){o.push('<path d="M'+(m[0]-16)+' '+m[1]+' l16 -26 l16 26 z" fill="#c9a06a" stroke="#8b6a3e" stroke-width="2.5" stroke-linejoin="round"/><path d="M'+(m[0]-5)+' '+(m[1]-18)+' l5 -8 l5 8 z" fill="#fff8e6"/>')});
  // palms
  [[462,492],[365,482],[438,352],[193,242],[488,142]].forEach(function(p){o.push('<text x="'+p[0]+'" y="'+p[1]+'" font-size="22">🌴</text>')});
  // sea labels & ship & camel & compass
  o.push('<text x="95" y="560" font-size="26" fill="#3d8aa6" font-weight="800" transform="rotate(55 95 560)">البحر الأحمر</text>');
  o.push('<text x="200" y="560" font-size="30">⛵</text><text x="520" y="250" font-size="30">🐪</text><text x="290" y="400" font-size="26">🐫</text>');
  o.push('<g transform="translate(540 70)"><circle r="30" fill="#fff8e6" stroke="#8b6a3e" stroke-width="3"/><path d="M0 -24 L7 0 L0 24 L-7 0 Z" fill="#c0392b"/><text y="-34" text-anchor="middle" font-size="16" font-weight="800" fill="#8b6a3e">ش</text></g>');
  o.push('<text x="300" y="110" font-size="22" fill="#8a6a3a" font-weight="700">بلاد الشام</text><text x="505" y="335" font-size="22" fill="#8a6a3a" font-weight="700">نجد</text><text x="262" y="455" font-size="20" fill="#8a6a3a" font-weight="700" transform="rotate(-55 262 455)">الحجاز</text>');
  // Hijrah route
  o.push('<path d="M475 790 C420 760 380 720 360 670 C340 620 300 580 320 530 C340 495 390 480 420 465" fill="none" stroke="#0f5d4e" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>');
  o.push('<text x="222" y="640" font-size="17" fill="#0f5d4e" font-weight="700">طريق الهجرة</text>');
  // habasha arrow
  o.push('<path d="M380 860 C330 870 290 880 248 885" stroke="#3d8aa6" stroke-width="3" fill="none" stroke-dasharray="6 6"/>');
  // pins
  Object.keys(R).forEach(function(k){var r=R[k];var c=cnt[k]||0;var rad=r.big?31:25;
   o.push('<g class="pin" data-r="'+k+'" tabindex="0" role="button" aria-label="'+r.n+' — '+c+' محطة">');
   o.push('<circle class="b" cx="'+r.x+'" cy="'+r.y+'" r="'+rad+'" fill="#fffdf6" stroke="#0f5d4e" stroke-width="3.5"/>');
   o.push('<text x="'+r.x+'" y="'+(r.y+ (r.big?11:9))+'" text-anchor="middle" font-size="'+(r.big?30:24)+'">'+r.e+'</text>');
   var lx=r.x, ly=r.up?r.y-rad-8:r.y+rad+20;
   o.push('<text x="'+lx+'" y="'+ly+'" text-anchor="middle" font-size="'+(r.big?22:19)+'" font-weight="800" fill="#3b2a12" stroke="#fff8e6" stroke-width="5" paint-order="stroke">'+r.n+'</text>');
   if(c){o.push('<circle cx="'+(r.x+rad-2)+'" cy="'+(r.y-rad+2)+'" r="12" fill="#c98a2b" stroke="#fff" stroke-width="2"/><text x="'+(r.x+rad-2)+'" y="'+(r.y-rad+7)+'" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">'+c+'</text>')}
   o.push('</g>');
  });
  o.push('</svg>');return o.join('');
 }
 return {R:R,region:region,svg:svg};
})();
