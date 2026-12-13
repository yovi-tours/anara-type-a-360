/* First-visit guide: a short set of on-screen hints, worded and sized for the device in hand
   (mouse / phone / large touch screen). Shown once per page per browser; replay with the "?" button or ?guide=1.
   ?dev=mouse|phone|touch forces a device mode for testing. */
(function(){
const PAGE=/masterplan/.test(location.pathname)?"mp":/location/.test(location.pathname)?"loc":"";
if(!PAGE)return;
const KEY="anara-guide-"+PAGE,Q=new URLSearchParams(location.search),FORCE=Q.get("guide")==="1";
function device(){const f=Q.get("dev");if(f==="mouse"||f==="phone"||f==="touch")return f;
 const mm=q=>{try{return matchMedia(q).matches}catch(e){return false}};
 const coarse=mm("(pointer:coarse)")||(!mm("(hover:hover)")&&navigator.maxTouchPoints>0);
 if(!coarse)return "mouse";return Math.min(innerWidth,innerHeight)<=600?"phone":"touch"}
let DEV="mouse";
const sv=(b,vb)=>`<svg viewBox="${vb||"0 0 24 24"}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const MOUSE='<rect x="7.5" y="3" width="9" height="15" rx="4.500"/>';
const G={
 filt:sv('<path d="M4 6h16M7 12h10M10 18h4"/>'),
 srch:sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
 mic:sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
 tour:sv('<ellipse cx="12" cy="12" rx="9" ry="4.500"/><path d="M12 3a9 9 0 0 1 0 18M12 3a9 9 0 0 0 0 18"/>'),
 pin:sv('<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'),
 star:sv('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
 layers:sv('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
 home:sv('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'),
 map:sv('<path d="M9 4 3 6.500v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500z"/><path d="M9 4v13.500M15 6.500V20"/>'),
 /* gesture glyphs */
 mDrag:sv('<g class="gx">'+MOUSE+'<path d="M12 3v5.500"/></g><path d="M3 21h18M3 21l2-1.800M3 21l2 1.800M21 21l-2-1.800M21 21l-2 1.800" opacity=".55"/>',"0 0 24 24"),
 mWheel:sv(MOUSE+'<path class="gw" d="M12 6.200v2.600"/><path d="M12 20.300v2.200M10.500 21.400l1.500 1.400 1.500-1.400" opacity=".55"/>'),
 mClick:sv(MOUSE+'<path d="M12 3v5.500M7.500 8.500h9"/><path class="gb" d="M12 3.200A4.300 4.300 0 0 0 7.700 7.500v.8H12z" fill="currentColor" stroke="none"/>'),
 fDrag:sv('<path d="M3 12h18M3 12l2.200-2M3 12l2.200 2M21 12l-2.200-2M21 12l-2.200 2" opacity=".5"/><circle class="gx" cx="12" cy="12" r="3.600" fill="currentColor" stroke="none"/>'),
 fPinch:sv('<circle class="gp1" cx="9" cy="15" r="3.200" fill="currentColor" stroke="none"/><circle class="gp2" cx="15" cy="9" r="3.200" fill="currentColor" stroke="none"/><path d="M4 20l2.500-2.500M20 4l-2.500 2.500" opacity=".5"/>'),
 fTap:sv('<circle cx="12" cy="12" r="3.400" fill="currentColor" stroke="none"/><circle class="gdr" cx="12" cy="12" r="4.500"/><circle class="gdr gdr2" cx="12" cy="12" r="4.500"/>')
};
const GEST={mouse:["mDrag","mWheel","mClick"],phone:["fDrag","fPinch","fTap"],touch:["fDrag","fPinch","fTap"]};
const GT={
 mp:{en:{mouse:["Drag to move","Scroll to zoom","Click a plot"],phone:["One finger moves","Two fingers zoom","Tap a plot"],touch:["Drag to move","Pinch to zoom","Tap a plot"]},
     ar:{mouse:["اسحب للتنقل","مرّر العجلة للتقريب","انقر على قطعة"],phone:["إصبع واحد للتنقل","إصبعان للتقريب","اضغط على قطعة"],touch:["اسحب للتنقل","قرّب بإصبعين","اضغط على قطعة"]}},
 loc:{en:{mouse:["Drag to move","Scroll to zoom","Click a place"],phone:["One finger moves","Two fingers zoom","Tap a place"],touch:["Drag to move","Pinch to zoom","Tap a place"]},
     ar:{mouse:["اسحب للتنقل","مرّر العجلة للتقريب","انقر على مكان"],phone:["إصبع واحد للتنقل","إصبعان للتقريب","اضغط على مكان"],touch:["اسحب للتنقل","قرّب بإصبعين","اضغط على مكان"]}}
};
/* text: a string, or {mouse,phone,touch} (missing keys fall back to mouse) */
const T={
 mp:[
  {gest:1,g:"map",en:["Move around the plan",{mouse:"Every plot shows its area and status.",phone:"Each plot opens its areas and status."}],ar:["تجوّل في المخطط",{mouse:"كل قطعة تعرض مساحتها وحالتها.",phone:"كل قطعة تعرض مساحتها وحالتها."}]},
  {qa:["#zBtn","#vBtn"],g:"layers",en:["District and viewing angle",{mouse:"Zone jumps to one of Anara's districts. View turns the plan to another angle.",phone:"Zone jumps to a district. View changes the angle."}],ar:["الحي وزاوية العرض",{mouse:"«المنطقة» تنقلك إلى أحد أحياء أنارا، و«زاوية العرض» تدير المخطط لزاوية أخرى.",phone:"«المنطقة» تنقلك للحي، و«زاوية العرض» تغيّر الزاوية."}]},
  {am:1,g:"pin",en:["Know the amenities",{mouse:"These icons are the mosques, parks, school and retail. Hover or click one to see it.",phone:"These icons are mosques, parks, school and retail. Tap one to see it.",touch:"These icons are the mosques, parks, school and retail. Tap one to see it."}],ar:["تعرّف على المرافق",{mouse:"هذه الأيقونات هي المساجد والحدائق والمدرسة والمحلات. مرّر أو انقر على أيٍّ منها لمشاهدته.",phone:"هذه الأيقونات هي المساجد والحدائق والمدرسة والمحلات. اضغط على أيٍّ منها.",touch:"هذه الأيقونات هي المساجد والحدائق والمدرسة والمحلات. اضغط على أيٍّ منها لمشاهدته."}]},
  {plot:1,g:"home",en:["Pick a plot and know it all",{mouse:"Click any villa for its land and saleable area, status and what is nearby, then step inside in 360°.",phone:"Tap any villa for areas and status, then step inside in 360°.",touch:"Tap any villa for its land and saleable area, status and what is nearby, then step inside in 360°."}],ar:["اختر قطعة واعرف كل شيء",{mouse:"انقر على أي فيلا لمعرفة مساحة الأرض والمساحة البيعية وحالتها وما حولها، ثم ادخلها بجولة 360°.",phone:"اضغط على أي فيلا لمعرفة المساحات والحالة، ثم ادخلها بجولة 360°.",touch:"اضغط على أي فيلا لمعرفة مساحة الأرض والمساحة البيعية وحالتها وما حولها، ثم ادخلها بجولة 360°."}]},
  {q:"#bar",g:"filt",en:["Narrow it down",{mouse:"Choose a district, availability or villa model. Filters adds area and facing.",phone:"Filter by status, model and area."}],ar:["اختصر البحث",{mouse:"اختر الحي أو الحالة أو نموذج الفيلا. ومن «الفلاتر» حدّد المساحة والواجهة.",phone:"صفِّ حسب الحالة والنموذج والمساحة."}]},
  {q:"#flyB",g:"tour",en:["See it from the air",{mouse:"Open the 360° flyover and look around the whole community.",phone:"Open the 360° flyover of the community."}],ar:["شاهده من الجو",{mouse:"افتح الجولة الجوية 360° وشاهد المجتمع كاملًا.",phone:"افتح الجولة الجوية 360° للمجتمع."}]},
  {q:"#copB",g:"mic",en:["Ask the assistant",{mouse:"Click and ask by voice or text, in Arabic or English: the nearest mosque, the best plot for your family.",phone:"Tap and ask by voice or text, in Arabic or English.",touch:"Tap and ask by voice or text, in Arabic or English: the nearest mosque, the best plot for your family."}],ar:["اسأل المساعد",{mouse:"انقر واسأل بصوتك أو بالكتابة، بالعربية أو الإنجليزية: الأسعار، أقرب مسجد، أنسب قطعة لعائلتك.",phone:"اضغط واسأل بصوتك أو بالكتابة، بالعربية أو الإنجليزية.",touch:"اضغط واسأل بصوتك أو بالكتابة، بالعربية أو الإنجليزية: الأسعار، أقرب مسجد، أنسب قطعة لعائلتك."}]}
 ],
 loc:[
  {gest:1,g:"map",en:["Explore the surroundings",{mouse:"Every place shows how far it is from Anara.",phone:"Each place shows its distance from Anara."}],ar:["استكشف المحيط",{mouse:"كل مكان يعرض بُعده عن أنارا.",phone:"كل مكان يعرض بُعده عن أنارا."}]},
  {q:"#lpanel",g:"pin",en:["Pick what matters to you",{mouse:"Show schools, hospitals, shopping or leisure, one category at a time.",phone:"Show schools, hospitals, shopping or leisure."}],ar:["اختر ما يهمّك",{mouse:"اعرض المدارس أو المستشفيات أو التسوق أو الترفيه، كل فئة على حدة.",phone:"اعرض المدارس أو المستشفيات أو التسوق أو الترفيه."}]},
  {q:'.steps a[data-href="mp"]',g:"map",en:["Next: the masterplan","Continue to choose your plot and see availability."],ar:["التالي: المخطط العام","انتقل لاختيار قطعتك ومعرفة التوفر."]}
 ]
};
const UI={en:{next:"Next",done:"Start exploring",doneS:"Start",skip:"Skip",help:"How to use"},ar:{next:"التالي",done:"ابدأ الاستكشاف",doneS:"ابدأ",skip:"تخطٍّ",help:"طريقة الاستخدام"}};
const css=document.createElement("style");css.textContent=`
#gd{position:fixed;inset:0;z-index:300;touch-action:none;--e:cubic-bezier(.16,1,.3,1);--sp:cubic-bezier(.22,1.28,.36,1);--gold:#d3ccb3}
#gdH{position:fixed;border-radius:18px;box-shadow:0 0 0 200vmax #0f120800,0 0 0 1.500px #d3ccb300;transition:left .6s var(--e),top .6s var(--e),width .6s var(--e),height .6s var(--e),border-radius .45s,box-shadow .5s;pointer-events:none}
#gd.on #gdH{box-shadow:0 0 0 200vmax #0f1208a6,0 0 0 1.500px var(--gold),0 0 0 7px #d3ccb326,0 0 34px 6px #d3ccb340}
#gd.on #gdH.none{box-shadow:0 0 0 200vmax #0f120894,0 0 0 0 #d3ccb300}
#gd.out #gdH{box-shadow:0 0 0 200vmax #0f120800,0 0 0 1.500px #d3ccb300;transition:box-shadow .45s}
#gdH:not(.none):after{content:"";position:absolute;inset:-8px;border-radius:inherit;border:1.500px solid var(--gold);opacity:0;animation:gdP 2s ease-out infinite}
@keyframes gdP{0%{opacity:.75;transform:scale(1)}100%{opacity:0;transform:scale(1.100)}}
#gdC{position:fixed;width:min(348px,calc(100vw - 24px));padding:18px 18px 14px;border-radius:22px;color:var(--ink,#f3f1e7);background:linear-gradient(180deg,#2a3018f5,#151a0cf7);-webkit-backdrop-filter:blur(20px) saturate(1.200);backdrop-filter:blur(20px) saturate(1.200);box-shadow:inset 0 0 0 1px #f3f1e71f,inset 0 1px 0 #f3f1e72e,0 34px 70px -26px #000;font-family:var(--f,system-ui);text-align:start;opacity:0;transform:translateY(14px) scale(.94);transition:left .6s var(--e),top .6s var(--e),opacity .35s,transform .6s var(--sp)}
#gd.on #gdC{opacity:1;transform:none}
#gd.out #gdC{opacity:0;transform:translateY(8px) scale(.96);transition:opacity .25s,transform .3s}
#gdC:before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(120% 70% at var(--gx,20%) 0,#d3ccb31f,transparent 60%);pointer-events:none}
#gdK{position:absolute;width:14px;height:14px;background:#2a3018;box-shadow:inset 1px 1px 0 #f3f1e72e;transform:rotate(45deg);left:var(--kx,50%);top:-6px;margin-left:-7px;transition:left .6s var(--e),opacity .3s;border-radius:3px 0 0 0}
#gdK.dn{top:auto;bottom:-6px;background:#151a0c;box-shadow:inset -1px -1px 0 #f3f1e71f;border-radius:0 0 3px 0}#gdK.no{opacity:0}
#gdC .in{position:relative;transition:opacity .16s,transform .2s}
#gdC.sw .in{opacity:0;transform:translateX(calc(var(--dir,1)*-12px))}
#gdC .in>*{animation:gdUp .5s var(--e) both}#gdC .in>:nth-child(2){animation-delay:.07s}#gdC .in>:nth-child(3){animation-delay:.14s}
@keyframes gdUp{from{opacity:0;transform:translateX(calc(var(--dir,1)*14px))}to{opacity:1;transform:none}}
#gdC .tp{display:flex;align-items:center;gap:12px;margin-bottom:10px}
#gdC .gi{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:#12150a;background:linear-gradient(180deg,#e2d8ae,#b3a674);box-shadow:inset 0 1px 0 #ffffff80,0 8px 18px -10px #000;animation:gdPop .6s var(--sp) both}
@keyframes gdPop{from{transform:scale(.6) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
#gdC .gi svg{width:24px;height:24px}
#gdC .n{font-size:11px;letter-spacing:.140em;color:var(--gold);font-variant-numeric:tabular-nums;direction:ltr;text-align:start;unicode-bidi:plaintext}
[dir=rtl]#gdC .n{text-align:right}
#gdC h4{margin:2px 0 0;font-size:17px;font-weight:600;line-height:1.300}
#gdC p{margin:0 0 14px;font-size:14px;line-height:1.600;color:var(--ink-2,#f3f1e7b8)}
#gdC .gs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:2px 0 12px}
#gdC .gs div{display:grid;justify-items:center;gap:6px;padding:10px 4px 9px;border-radius:14px;background:#f3f1e70d;box-shadow:inset 0 0 0 1px #f3f1e714;font-size:11.500px;line-height:1.300;text-align:center;color:var(--ink-2,#f3f1e7b8);animation:gdLit 4.800s ease-in-out infinite}
#gdC .gs div:nth-child(2){animation-delay:1.600s}#gdC .gs div:nth-child(3){animation-delay:3.200s}
#gdC .gs svg{width:30px;height:30px;color:var(--gold)}
@keyframes gdLit{0%,30%{background:#d3ccb326;box-shadow:inset 0 0 0 1px #d3ccb380;color:#f3f1e7}38%,100%{background:#f3f1e70d;box-shadow:inset 0 0 0 1px #f3f1e714;color:#f3f1e7b8}}
#gdC .bt{position:relative;display:flex;align-items:center;gap:10px}
#gdC .ds{display:flex;gap:5px;flex:1}#gdC .ds i{width:6px;height:6px;border-radius:3px;background:#f3f1e740;transition:width .45s var(--e),background .35s}#gdC .ds i.a{width:20px;background:var(--gold)}#gdC .ds i.d{background:#d3ccb38c}
#gdC button{font:inherit;cursor:pointer;border:0;border-radius:12px;height:40px;padding:0 14px;transition:transform .35s var(--sp),filter .2s}
#gdC button:active{transform:scale(.95)}
#gdC button{outline:0;-webkit-tap-highlight-color:transparent}#gdC button:focus-visible{box-shadow:0 0 0 2px #151a0c,0 0 0 4px #d3ccb3}
#gdS{background:none;color:var(--ink-3,#f3f1e780);font-size:13px}#gdS:hover{color:var(--ink,#f3f1e7)}
#gdN{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(180deg,#d9cfa6,#b3a674);color:#12150a;font-weight:600;font-size:14px;box-shadow:inset 0 1px 0 #ffffff80,0 10px 22px -12px #000}
#gdN:hover{filter:brightness(1.060)}#gdN svg{width:15px;height:15px;transition:transform .35s var(--sp)}#gdN:hover svg{transform:translateX(calc(var(--dir,1)*3px))}
[dir=rtl]#gdC #gdN svg{scale:-1 1}
/* phone: compact */
#gd.phone #gdC{width:min(272px,calc(100vw - 28px));padding:12px 12px 10px;border-radius:18px}
#gd.phone .tp{gap:9px;margin-bottom:7px}#gd.phone .gi{width:32px;height:32px;border-radius:10px}#gd.phone .gi svg{width:18px;height:18px}
#gd.phone .n{font-size:9.500px}#gd.phone h4{font-size:14.500px;margin-top:1px}#gd.phone p{font-size:12.500px;line-height:1.500;margin-bottom:9px}
#gd.phone .gs{gap:5px;margin-bottom:8px}#gd.phone .gs div{padding:7px 2px 6px;gap:4px;font-size:10.500px;border-radius:11px}#gd.phone .gs svg{width:24px;height:24px}
#gd.phone #gdC button{height:34px;padding:0 12px;border-radius:10px;font-size:13px}#gd.phone #gdS{font-size:12px;padding:0 8px}
#gd.phone .ds i{width:5px;height:5px}#gd.phone .ds i.a{width:15px}#gd.phone #gdK{width:11px;height:11px;margin-left:-5.500px;top:-5px}#gd.phone #gdK.dn{bottom:-5px}
/* large touch screens: bigger targets */
#gd.touch #gdC{width:min(400px,calc(100vw - 32px));padding:22px 22px 18px}
#gd.touch h4{font-size:19px}#gd.touch p{font-size:15.500px}#gd.touch .gs div{font-size:13px;padding:12px 6px}#gd.touch .gs svg{width:36px;height:36px}
#gd.touch #gdC button{height:50px;padding:0 20px;font-size:15.500px;border-radius:14px}#gd.touch .gi{width:50px;height:50px}#gd.touch .gi svg{width:27px;height:27px}
/* glyph motion */
.gx{animation:gdX 1.800s ease-in-out infinite}@keyframes gdX{0%,100%{transform:translateX(-3.500px)}50%{transform:translateX(3.500px)}}
.gw{animation:gdW 1.300s ease-in-out infinite}@keyframes gdW{0%{transform:translateY(-1px);opacity:1}70%,100%{transform:translateY(3.500px);opacity:0}}
.gb{animation:gdB 1.400s steps(1) infinite}@keyframes gdB{0%,45%{opacity:1}46%,100%{opacity:.15}}
.gp1{animation:gdQ1 1.800s ease-in-out infinite}.gp2{animation:gdQ2 1.800s ease-in-out infinite}
@keyframes gdQ1{0%,100%{transform:translate(1.800px,-1.800px)}50%{transform:translate(-2.200px,2.200px)}}@keyframes gdQ2{0%,100%{transform:translate(-1.800px,1.800px)}50%{transform:translate(2.200px,-2.200px)}}
.gdr{transform-origin:12px 12px;animation:gdR 1.600s ease-out infinite}.gdr2{animation-delay:.8s}@keyframes gdR{0%{transform:scale(.8);opacity:.9}100%{transform:scale(2.300);opacity:0}}
[dir=rtl] #gdC{letter-spacing:0}
#gdQ svg{width:16px;height:16px}
@media (prefers-reduced-motion:reduce){#gdH,#gdC,#gdK{transition:opacity .2s!important}#gdH:after,.gx,.gw,.gb,.gp1,.gp2,.gdr,#gdC .gs div,#gdC .in>*,#gdC .gi{animation:none!important}}
@media print{#gd{display:none}}`;
document.head.appendChild(css);
let el,hole,card,caret,i=0,steps=[],open=false,mo;
const lang=()=>document.documentElement.lang==="en"?"en":"ar";
const pick=t=>typeof t==="string"?t:(t[DEV]||(DEV==="touch"?t.mouse:t.phone)||t.mouse);
const vis=q=>{if(!q)return null;for(const e of document.querySelectorAll(q)){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.width>8&&r.height>8&&s.visibility!=="hidden"&&+s.opacity>.2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)return e}return null};
function amPick(){let best=null,bd=1e9;const cx=innerWidth/2,cy=innerHeight*.42;document.querySelectorAll("#pins .am .dot").forEach(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e.parentNode);if(r.width<8||s.visibility==="hidden"||+s.opacity<.3||r.top<90||r.bottom>innerHeight-140||r.left<20||r.right>innerWidth-20)return;const d=Math.hypot(r.left+r.width/2-cx,r.top+r.height/2-cy);if(d<bd){bd=d;best=e}});return best}
function plotPick(){try{const vw=view,iw=IW,cx=innerWidth/2,cy=innerHeight*.45;let best=null,bd=1e9;
 /* never a plot hidden under an amenity marker (mosque, park...): the ring would look like it points at the marker */
 const ams=[...document.querySelectorAll("#pins .am")].map(e=>e.getBoundingClientRect()).filter(r=>r.width>4);
 for(const u of U){if(!u.bb||u.st!=="a"||(u.on===false))continue;const x0=u.bb[0]*iw*vw.s+vw.x,y0=u.bb[1]*iw*vw.s+vw.y,x1=u.bb[2]*iw*vw.s+vw.x,y1=u.bb[3]*iw*vw.s+vw.y;if(x0<30||y0<100||x1>innerWidth-30||y1>innerHeight-150)continue;if(ams.some(r=>r.left<x1+12&&r.right>x0-12&&r.top<y1+12&&r.bottom>y0-12))continue;const d=Math.hypot((x0+x1)/2-cx,(y0+y1)/2-cy);if(d<bd){bd=d;best=[x0,y0,x1,y1,u.n]}}if(!best)return null;let [a,b,c,d,nn]=best;const m=Math.max(0,14-(c-a)/2),n=Math.max(0,14-(d-b)/2);return{n:nn,getBoundingClientRect:()=>({left:a-m,top:b-n,right:c+m,bottom:d+n})}}catch(e){return null}}
function target(s){if(s.plot){const cd=DEMO&&vis("#card .wrap");return cd||s._pl||(s._pl=plotPick())}if(s.am)return (s._am&&s._am.isConnected?s._am:(s._am=amPick()));if(s.qa){const es=s.qa.map(vis).filter(Boolean);if(!es.length)return null;const rs=es.map(e=>e.getBoundingClientRect());return {getBoundingClientRect:()=>({left:Math.min(...rs.map(r=>r.left)),top:Math.min(...rs.map(r=>r.top)),right:Math.max(...rs.map(r=>r.right)),bottom:Math.max(...rs.map(r=>r.bottom))}),_e:es[0]}}return s.q?vis(s.q):null}
function place(){if(!open)return;const s=steps[i],t=target(s),W=innerWidth,H=innerHeight,cw=card.offsetWidth,ch=card.offsetHeight,m=DEV==="phone"?10:12,gap=DEV==="phone"?14:18;
 if(!t){hole.className="none";Object.assign(hole.style,{left:W/2+"px",top:H/2+"px",width:"0px",height:"0px"});card.style.left=(W-cw)/2+"px";card.style.top=Math.max(m,(H-ch)/2)+"px";caret.className="no";return}
 const r=t.getBoundingClientRect(),p=6,x=Math.max(4,r.left-p),y=Math.max(4,r.top-p),w=Math.min(W-4,r.right+p)-x,h=Math.min(H-4,r.bottom+p)-y;
 hole.className="";Object.assign(hole.style,{left:x+"px",top:y+"px",width:w+"px",height:h+"px",borderRadius:Math.min((t._e||t) instanceof Element?parseFloat(getComputedStyle(t._e||t).borderRadius)||14:14,h/2)+p+"px"});
 let below=true,cy=y+h+gap;if(cy+ch>H-m){cy=y-ch-gap;below=false}
 const cx=Math.max(m,Math.min(W-cw-m,x+w/2-cw/2));
 if(cy<m){cy=Math.max(m,Math.min(H-ch-m,y+h/2-ch/2));caret.className="no";let sx=x-cw-gap;if(sx<m)sx=x+w+gap;if(sx+cw<=W-m&&sx>=m){card.style.setProperty("--gx","50%");card.style.left=sx+"px";card.style.top=cy+"px";return}cy=Math.max(m,(H-ch)/2)}else{caret.className=below?"":"dn";caret.style.setProperty("--kx",Math.max(22,Math.min(cw-22,x+w/2-cx))+"px")}
 card.style.setProperty("--gx",Math.round(Math.max(0,Math.min(100,(x+w/2-cx)/cw*100)))+"%");
 card.style.left=cx+"px";card.style.top=cy+"px"}
function fill(){const s=steps[i],L=lang(),u=UI[L],last=i===steps.length-1,rtl=L==="ar";
 card.dir=rtl?"rtl":"ltr";card.style.setProperty("--dir",rtl?-1:1);
 const gs=s.gest?`<div class="gs">${GEST[DEV].map((g,k)=>`<div>${G[g]}<span>${GT[PAGE][L][DEV][k]}</span></div>`).join("")}</div>`:"";
 card.querySelector(".in").innerHTML=`<div class="tp"><span class="gi">${G[s.g]}</span><div><div class="n">${String(i+1).padStart(2,"0")} / ${String(steps.length).padStart(2,"0")}</div><h4>${s[L][0]}</h4></div></div>${gs}<p>${pick(s[L][1])}</p>`;
 card.querySelector(".ds").innerHTML=steps.map((_,k)=>`<i class="${k===i?"a":k<i?"d":""}"></i>`).join("");
 const S=card.querySelector("#gdS"),N=card.querySelector("#gdN");S.textContent=u.skip;S.style.display=last?"none":"";
 N.innerHTML=last?(DEV==="phone"?u.doneS:u.done):u.next+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';place()}
let DEMO=null;
function demoOn(s){if(DEMO)return;if(!s._pl)s._pl=plotPick();if(!s._pl||!s._pl.n||typeof select!=="function")return;let v=null;try{v={s:view.s,x:view.x,y:view.y}}catch(e){}const tk=window.track;window.track=function(){};try{select(s._pl.n,{from:"guide"})}catch(e){}window.track=tk;DEMO={v};[700,1150,1600,2200,3000].forEach(ms=>setTimeout(place,ms));try{const cd=document.getElementById("card");cd&&cd.addEventListener("transitionend",place,{once:true})}catch(e){}}
function demoOff(){if(!DEMO)return;const d=DEMO;DEMO=null;try{deselect()}catch(e){}try{if(d.v&&typeof window.go==="function")window.go(d.v,800)}catch(e){}}
function go(n){if(n>=steps.length)return end("done");if(n<0)return;demoOff();i=n;if(steps[i].plot)setTimeout(()=>open&&steps[i]&&steps[i].plot&&demoOn(steps[i]),260);card.classList.add("sw");setTimeout(()=>{if(!open)return;fill();card.classList.remove("sw")},170);try{window.track&&track("guide_step",{page_name:PAGE,point:String(i+1)})}catch(e){}}
function end(how){if(!open)return;open=false;window.__guideOn=0;demoOff();try{localStorage.setItem(KEY,"1")}catch(e){}el.classList.remove("on");el.classList.add("out");const x=el;setTimeout(()=>x.remove(),480);removeEventListener("resize",rs);removeEventListener("orientationchange",rs);removeEventListener("keydown",key,true);mo&&mo.disconnect();try{window.track&&track("guide_"+how,{page_name:PAGE,point:String(i+1),preference:DEV})}catch(e){}}
function key(e){const rtl=lang()==="ar";if(e.key==="Escape"){e.stopPropagation();end("skip")}else if(e.key==="Enter"||e.key===" "||e.key===(rtl?"ArrowLeft":"ArrowRight")){e.preventDefault();e.stopPropagation();go(i+1)}else if(e.key===(rtl?"ArrowRight":"ArrowLeft")){e.preventDefault();e.stopPropagation();go(i-1)}}
function rs(){if(!open)return;const d=device();if(d!==DEV){DEV=d;el.className="on "+DEV;fill()}else place()}
function start(){if(open)return;window.__guideOn=1;try{localStorage.setItem("anara-tip1","1");const tp=document.getElementById("tip");tp&&tp.remove()}catch(e){}const old=document.getElementById("gd");old&&old.remove();DEV=device();
 steps=T[PAGE].filter(s=>{s._am=null;s._pl=null;return true}).filter(s=>s.am?amPick():s.qa?s.qa.some(vis):!s.q||vis(s.q)||s.q==="#flyB"&&document.querySelector(s.q)&&getComputedStyle(document.querySelector(s.q)).display!=="none");if(!steps.length)return;open=true;i=0;
 el=document.createElement("div");el.id="gd";el.className=DEV;el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.innerHTML=`<div id="gdH" class="none"></div><div id="gdC"><span id="gdK" class="no"></span><div class="in"></div><div class="bt"><span class="ds"></span><button id="gdS" type="button"></button><button id="gdN" type="button"></button></div></div>`;
 document.body.appendChild(el);hole=el.querySelector("#gdH");card=el.querySelector("#gdC");caret=el.querySelector("#gdK");
 el.addEventListener("click",e=>{e.stopPropagation();if(e.target.closest("#gdS"))end("skip");else if(e.target.closest("#gdN")||!e.target.closest("#gdC"))go(i+1)});
 let sx=null;el.addEventListener("pointerdown",e=>{e.stopPropagation();sx=e.clientX},{passive:true});
 el.addEventListener("pointerup",e=>{if(sx==null||DEV==="mouse")return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>60){const fwd=(lang()==="ar")?d>0:d<0;e.stopPropagation();el.addEventListener("click",x=>x.stopImmediatePropagation(),{capture:true,once:true});setTimeout(()=>go(fwd?i+1:i-1),0)}});
 ["wheel","touchmove"].forEach(v=>el.addEventListener(v,e=>e.stopPropagation(),{passive:true}));
 fill();card.style.transition="none";place();void card.offsetWidth;card.style.transition="";
 requestAnimationFrame(()=>requestAnimationFrame(()=>{place();el.classList.add("on")}));addEventListener("resize",rs);addEventListener("orientationchange",rs);addEventListener("keydown",key,true);
 mo=new MutationObserver(()=>open&&fill());mo.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 try{window.track&&track("guide_start",{page_name:PAGE,preference:DEV})}catch(e){}}
window.__guide=start;
/* replay button beside the zoom controls */
function help(){const z=document.querySelector("#ctrl .zb")||document.querySelector(".zb");if(!z||document.getElementById("gdQ"))return;const b=document.createElement("button");b.className="ib";b.id="gdQ";b.type="button";const lab=()=>{b.setAttribute("aria-label",UI[lang()].help);b.title=UI[lang()].help};lab();
 b.innerHTML='<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.900M12 17h.01"/></svg>'.replace("1.900","1.9");b.addEventListener("click",e=>{e.stopPropagation();start()});z.appendChild(b);
 new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})}
function ready(){const b=document.getElementById("boot");if(!b)return true;const s=getComputedStyle(b);return s.display==="none"||s.visibility==="hidden"||+s.opacity<.05}
/* ---------- welcome back: pick up where the visitor left off ---------- */
const WB={en:{t:"Welcome back",plot:(n,ty,st)=>`Continue with plot ${n}`,plotS:(ty,st)=>`${ty} · ${st}`,tour:ty=>`Back to the ${ty} 360° tour`,saved:n=>`Your saved villas (${n})`,st:{a:"Available",r:"Reserved",s:"Sold"},ty:{A:"Shurooq",D:"Dhai",F:"Fajr"}},
 ar:{t:"أهلًا بعودتك",plot:n=>`أكمل مع القطعة ${n}`,plotS:(ty,st)=>`${ty} · ${st}`,tour:ty=>`ارجع لجولة ${ty} 360°`,saved:n=>`فللك المحفوظة (${n})`,st:{a:"متاحة",r:"محجوزة",s:"مباعة"},ty:{A:"شروق",D:"ضي",F:"فجر"}}};
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const wr=(k,v)=>{try{localStorage.setItem(k,typeof v==="string"?v:JSON.stringify(v))}catch(e){}};
const AT0=+(rd("anara-at")||0);
const stamp=()=>wr("anara-at",String(Date.now()));addEventListener("pagehide",stamp);document.addEventListener("visibilitychange",()=>{if(document.hidden)stamp()});
function wbHook(){if(PAGE!=="mp"||typeof window.select!=="function"||window.select.__wb)return;const o=window.select;window.select=function(n,x){const r=o.apply(this,arguments);if(!(x&&x.from==="guide"))wr("anara-last",{n,t:Date.now()});return r};window.select.__wb=1}
function welcome(){if(PAGE!=="mp")return;const now=Date.now(),gap=now-AT0;if(!AT0||gap<20*60e3||gap>30*864e5)return;
 let lp=rd("anara-last"),lt=rd("anara-last-tour"),sv=[];try{sv=(typeof saved!=="undefined"?saved:rd("anara-saved")||[]).map(n=>window.K?K(n):n).filter(n=>typeof byN==="undefined"||byN[n])}catch(e){}
 let u=null;try{u=lp&&byN[window.K?K(lp.n):lp.n]}catch(e){}if(lp&&now-lp.t>30*864e5)u=null;if(lt&&(now-lt.t>30*864e5||!WB.en.ty[lt.k]))lt=null;
 if(!u&&!lt&&!sv.length)return;const L=lang(),W=WB[L],rows=[];
 if(u)rows.push(`<button type="button" data-w="p"><span class="wi">${G.home}</span><span class="wt"><b>${W.plot(u.n)}</b><small>${W.plotS(W.ty[u.ty]||"",W.st[u.st]||"")}</small></span><span class="wa">›</span></button>`);
 if(lt&&(!u||lt.t>lp.t||lt.k!==u.ty))rows.push(`<button type="button" data-w="t"><span class="wi">${G.tour}</span><span class="wt"><b>${W.tour(W.ty[lt.k])}</b></span><span class="wa">›</span></button>`);
 if(sv.length)rows.push(`<button type="button" data-w="s"><span class="wi">${G.star}</span><span class="wt"><b>${W.saved(sv.length)}</b></span><span class="wa">›</span></button>`);
 const e=document.createElement("div");e.id="wb";e.className=device();e.dir=L==="ar"?"rtl":"ltr";e.setAttribute("role","dialog");
 e.innerHTML=`<div class="hd"><b>${W.t}</b><button type="button" class="x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>${rows.slice(0,3).join("")}<i class="life"></i>`;
 document.body.appendChild(e);requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));
 let tm=setTimeout(bye,15000);function bye(){clearTimeout(tm);e.classList.remove("on");setTimeout(()=>e.remove(),450)}
 e.addEventListener("pointerdown",x=>x.stopPropagation());e.addEventListener("pointerenter",()=>{clearTimeout(tm);e.classList.add("hold")});
 e.addEventListener("click",x=>{x.stopPropagation();const b=x.target.closest("button");if(!b)return;const w=b.dataset.w;bye();if(!w)return;try{window.track&&track("welcome_back",{action:w})}catch(_){}
  if(w==="p"&&u)select(u.n,{from:"welcome"});else if(w==="t"&&lt){try{window.AnaraTours&&AnaraTours.open?AnaraTours.open(lt.k,""):(location.href=V[lt.k].tour+"?lang="+lang())}catch(_){}}else if(w==="s"){const o=document.getElementById("svOpen");o&&o.click()}});
 try{window.track&&track("welcome_back",{action:"show"})}catch(_){}}
const css2=document.createElement("style");css2.textContent=`
#wb{position:fixed;z-index:58;left:50%;bottom:86px;width:min(360px,calc(100vw - 24px));padding:12px 12px 10px;border-radius:20px;color:var(--ink,#f3f1e7);background:linear-gradient(180deg,#2a3018f5,#151a0cf7);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:inset 0 0 0 1px #f3f1e71f,inset 0 1px 0 #f3f1e72e,0 30px 60px -24px #000;font-family:var(--f,system-ui);overflow:hidden;opacity:0;transform:translate(-50%,16px) scale(.96);transition:opacity .35s,transform .6s cubic-bezier(.22,1.28,.36,1)}
#wb.on{opacity:1;transform:translate(-50%,0)}
#wb .hd{display:flex;align-items:center;justify-content:space-between;padding:2px 2px 8px 6px}#wb[dir=rtl] .hd{padding:2px 6px 8px 2px}
#wb .hd b{font-size:15px;font-weight:600}
#wb .x{width:30px;height:30px;border:0;border-radius:50%;background:#f3f1e714;color:var(--ink-2,#f3f1e7b8);display:grid;place-items:center;cursor:pointer}#wb .x svg{width:14px;height:14px}
#wb [data-w]{display:flex;align-items:center;gap:11px;width:100%;padding:8px;margin-top:4px;border:0;border-radius:14px;background:#f3f1e70d;box-shadow:inset 0 0 0 1px #f3f1e714;color:inherit;font:inherit;text-align:start;cursor:pointer;transition:background .2s,transform .35s cubic-bezier(.22,1.28,.36,1);opacity:0;animation:wbIn .55s cubic-bezier(.16,1,.3,1) forwards}
#wb [data-w]:nth-of-type(2){animation-delay:.08s}#wb [data-w]:nth-of-type(3){animation-delay:.16s}#wb [data-w]:nth-of-type(4){animation-delay:.24s}
@keyframes wbIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#wb [data-w]:hover{background:#d3ccb31f}#wb [data-w]:active{transform:scale(.98)}
#wb .wi{flex:none;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;color:#12150a;background:linear-gradient(180deg,#e2d8ae,#b3a674);box-shadow:inset 0 1px 0 #ffffff80}#wb .wi svg{width:18px;height:18px}
#wb .wt{flex:1;min-width:0}#wb .wt b{display:block;font-size:14px;font-weight:500;line-height:1.35}#wb .wt small{display:block;font-size:12px;color:var(--ink-3,#f3f1e780)}
#wb .wa{color:var(--gold-300,#d3ccb3);font-size:20px;line-height:1}#wb[dir=rtl] .wa{transform:scaleX(-1)}
#wb .life{position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#d9cfa6,#b3a674);transform-origin:0 50%;animation:wbLife 15s linear both}#wb[dir=rtl] .life{transform-origin:100% 50%}#wb.hold .life{animation-play-state:paused;opacity:.3}
@keyframes wbLife{from{transform:scaleX(1)}to{transform:scaleX(0)}}
#wb.phone{bottom:calc(84px + env(safe-area-inset-bottom));width:min(300px,calc(100vw - 24px));padding:10px 10px 8px;border-radius:18px}#wb.phone .hd b{font-size:14px}#wb.phone [data-w]{padding:6px}#wb.phone .wi{width:30px;height:30px}#wb.phone .wt b{font-size:13px}
#wb.touch{width:min(420px,calc(100vw - 32px))}#wb.touch [data-w]{padding:12px;min-height:56px}#wb.touch .wt b{font-size:15.5px}
body.sel #wb,body.copO #wb,body:has(#modal.on) #wb{opacity:0;pointer-events:none}
@media (prefers-reduced-motion:reduce){#wb,#wb [data-w]{transition:opacity .2s;animation:none;opacity:1}#wb .life{animation:none}}`;
document.head.appendChild(css2);
function boot(){help();wbHook();let seen=0;try{seen=localStorage.getItem(KEY)}catch(e){}
 const deep=Q.has("list")||Q.has("plot")||Q.has("p")||Q.has("u")||Q.has("cmp")||Q.has("kiosk");
 if(!FORCE&&(seen||deep||navigator.webdriver)){if(seen&&!deep&&(!navigator.webdriver||Q.has("wbtest"))){let n=0;const iv=setInterval(()=>{if((ready()&&typeof byN!=="undefined")||++n>80){clearInterval(iv);setTimeout(welcome,1200)}},250)}return}
 let n=0;const iv=setInterval(()=>{if(ready()||++n>80){clearInterval(iv);let k=0;const w=setInterval(()=>{if(PAGE!=="mp"||document.getElementById("flyB")&&document.getElementById("copB")||++k>12){clearInterval(w);setTimeout(()=>{if(!document.querySelector("#card.on,#modal.on,#cop.on"))start()},700)}},300)}},250)}
if(document.readyState==="complete")boot();else addEventListener("load",boot);
})();
