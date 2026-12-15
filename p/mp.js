const T3=false;/* canvas everywhere: a huge GPU layer glitches Chrome (black tiles) */
"use strict";
/* Anara masterplan · canvas-drawn plot shells over deep-zoom renders */
const TOUR_A="../",TEL="920028029";
const V={A:{ar:"شروق",en:"Shurooq",beds:5,img:"shurooq",tour:TOUR_A},D:{ar:"ضي",en:"Dhai",beds:4,img:"v_dhuha",tour:"../d/"},F:{ar:"فجر",en:"Fajr",beds:5,img:"v_fajr",tour:"../c/",duplex:1}};
const FACE={N:["North","الشمال"],NE:["North-east","الشمال الشرقي"],E:["East","الشرق"],SE:["South-east","الجنوب الشرقي"],S:["South","الجنوب"],SW:["South-west","الجنوب الغربي"],W:["West","الغرب"],NW:["North-west","الشمال الغربي"]};
const ZN={NW:["North-West","الشمال الغربي"],SE:["South-East","الجنوب الشرقي"]};
const ST={a:"#7fa84a",r:"#d9a94a",s:"#8e8a7c"};
const AMI={mosque:'<path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18M12 4V2M9 21v-4a3 3 0 0 1 6 0v4"/>',spine:'<path d="M12 22V12M12 12c0-5 4-8 8-8 0 5-4 8-8 8zM12 15c0-4-3-6-7-6 0 4 3 6 7 6z"/>',hub:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/>',wadi:'<path d="M3 17c3-3 5 1 9-2s5-7 9-7M3 21c3-3 5 1 9-2s5-6 9-6"/>',club:'<path d="M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M7 14V5a2 2 0 0 1 4 0M13 14V5a2 2 0 0 1 4 0M7 9h6"/>',retail:'<path d="M4 9h16l-1 11H5zM8 9V7a4 4 0 0 1 8 0v2"/>'};
const T={
ar:{home:"الرئيسية",nLoc:"الموقع",nPlan:"المخطط العام",tour360s:"جولة 360°",viewD:"عرض الحي",all2:"كل الأحياء",title:"المخطط العام | أنارا من شركة سمو العقارية",views:[["من طريق الدمام","01"],["من الشمال","02"],["من الغرب","03"],["من الأعلى","04"]],search:"رقم القطعة",saved:"المحفوظة",filters:"تصفية",
fT:"تصفية الوحدات",fZone:"الحي",fPrice:"السعر (ر.س)",fArea:"مساحة الأرض (م²)",fFace:"اتجاه المدخل",fSw:"عرض الشارع الأمامي",fNear:"بالقرب من (المسجد خلال 100 م، والباقي 200 م)",nearT:"بالقرب",nextTo:"مجاور",simT:"متاحة قريبة من النوع نفسه",simMsg:"مقترحات قريبة",fCorner:"القطع الركنية فقط",fLand:"تنسيق مميز فقط",fPark:"موقفان أو أكثر",fList:"الوحدات المطابقة",reset:"إعادة الضبط",show:"عرض على المخطط",all:"الكل",
match:(m,t)=>`<b class="num">${m}</b> من <span class="num">${t}</span> فيلا`,st:{a:"متاحة",r:"محجوزة",s:"مباعة"},plotN:n=>`قطعة ${String(n).indexOf("<")<0?nD(n):n}`,villaN:v=>v==="فجر"?"فجر دوبلكس":`فيلا ${v}`,dist:z=>`الحي ${z}`,has360:"جولة 360°",
land:"الأرض",nsa:"البيعية",beds:"غرف",face:"المدخل",front:"الشارع الأمامي",side:"الجانبي",corner:"قطعة ركنية",duplex:"دوبلكس",special:"تنسيق مميز",park:n=>`${n} موقف`,m2:"م²",m:"م",sar:"ر.س",onReq:"السعر عند الطلب",
step:"ادخل الفيلا بجولة 360°",soon:"جولة 360° قريباً",register:"سجّل اهتمامك",cmpAdd:"قارن",cmpOn:"في المقارنة",compare:"المقارنة",compareGo:"قارن الآن",
soldNote:"مباعة",savedT:"الوحدات المحفوظة",savedE:"اضغط النجمة في بطاقة الوحدة لتحفظها هنا. تُحفظ على هذا الجهاز فقط.",svShare:"شاركها مع العائلة",shT:"قائمة فلل وصلتك",shSub:n=>`شاركك أحدهم ${n===1?"هذه الفيلا":n===2?"فيلتين":n+" فلل"} من أنارا. اضغط على أي منها لمشاهدتها على المخطط.`,shSave:"احفظها في قائمتي",shSaved:"حُفظت في قائمتك",shCmp:"قارن بينها",shHead:"قائمتي من أنارا",cmpT:"مقارنة الوحدات",cmpMax:"يمكنك مقارنة 3 وحدات كحد أقصى",cmpMin:"أضف وحدة أخرى للمقارنة",cmpPick:"اختر فيلا أخرى على المخطط لمقارنتها",sugg:"قطع مقترحة",range:(a,b)=>`القطع من ${a} إلى ${b}`,
regT:"سجّل اهتمامك",close:"إغلاق",regSim:"اطلب فيلا مشابهة",rSimT:"هذه الفيلا مباعة. اترك بياناتك ويرشّح لك فريق المبيعات فيلا مشابهة متاحة.",rSimMsg:(n,v,p)=>`مرحباً أنارا، أنا ${n}. القطعة ${p} (${v}) مباعة، وأرغب في فيلا مشابهة متاحة.`,rReg:"سجّل",rThx:"شكراً، تم تسجيل اهتمامك",rThx2:"أرسلنا بياناتك عبر واتساب. إن لم يفتح، اضغط الزر أدناه.",rWaAgain:"فتح واتساب",rText:"اترك بياناتك وسيتواصل معك فريق مبيعات أنارا.",rName:"الاسم",rPhone:"رقم الجوال",rPrefs:["حجز زيارة","اتصلوا بي"],rWa:"إرسال عبر واتساب",rCall:"اتصل بنا",rErr:"أضف اسمك ورقم جوال صحيح.",rMsg:(n,v,p)=>`مرحباً أنارا، أنا ${n}. مهتم ب${v}، القطعة ${p}.`,
notFound:n=>`لا توجد قطعة برقم ${nD(n)}`,copied:"تم نسخ الرابط",open:"افتح",remove:"إزالة",more:n=>`و${n} وحدة أخرى`,none:"لا توجد وحدات مطابقة. خفّف التصفية.",
am:{mosque:"مسجد",spine:"الممر الأخضر",hub:"المركز المجتمعي",wadi:"ممشى الوادي",club:"النادي والمسبح",retail:"الوجهة التجارية"},zone:"الحي",avail:n=>`${n} متاحة`,price:"السعر",status:"الحالة",villa:"الفيلا",plot:"القطعة",landS:"التنسيق",standard:"قياسي",parking:"المواقف",area:"مساحة الأرض",nsaL:"المساحة البيعية",bedsL:"غرف النوم",faceL:"اتجاه المدخل"},
en:{home:"Home",nLoc:"Location",nPlan:"Masterplan",tour360s:"360° tour",viewD:"View district",all2:"All districts",title:"Masterplan | ANARA by SUMOU",views:[["From Dammam Road","01"],["From the north","02"],["From the west","03"],["Top view","04"]],search:"Plot number",saved:"Saved",filters:"Filters",
fT:"Filter homes",fZone:"District",fPrice:"Price (SAR)",fArea:"Land area (m²)",fFace:"Entrance faces",fSw:"Front street width",fNear:"Near (mosque within 100 m, others 200 m)",nearT:"Nearby",nextTo:"next to",simT:"Similar villas available nearby",simMsg:"Nearby options",fCorner:"Corner plots only",fLand:"Special landscape only",fPark:"Two or more parking",fList:"Matching homes",reset:"Reset",show:"Show on map",all:"All",
match:(m,t)=>`<b class="num">${m}</b> of <span class="num">${t}</span> villas`,st:{a:"Available",r:"Reserved",s:"Sold"},plotN:n=>`Plot ${n}`,villaN:v=>v==="Fajr"?"Fajr Duplex Villa":`${v} Villa`,dist:z=>`${z} district`,has360:"360° tour",
land:"Land",nsa:"Saleable",beds:"Beds",face:"Faces",front:"Front street",side:"Side street",corner:"Corner plot",duplex:"Duplex",special:"Special landscape",park:n=>`${n} parking`,m2:"m²",m:"m",sar:"SAR",onReq:"Price on request",
step:"Step inside in 360°",soon:"360° tour coming soon",register:"Register interest",cmpAdd:"Compare",cmpOn:"In compare",compare:"Compare",compareGo:"Compare now",
soldNote:"Sold",savedT:"Saved homes",savedE:"Tap the star on a home's card to save it here. Saved on this device only.",svShare:"Share with family",shT:"A shortlist shared with you",shSub:n=>`Someone shared ${n===1?"this villa":n+" villas"} at Anara with you. Tap one to see it on the plan.`,shSave:"Save to my list",shSaved:"Saved to your list",shCmp:"Compare them",shHead:"My Anara shortlist",cmpT:"Compare homes",cmpMax:"You can compare up to 3 homes",cmpMin:"Add one more home to compare",cmpPick:"Pick another villa on the map to compare",sugg:"Suggested plots",range:(a,b)=>`Plots ${a} to ${b}`,
regT:"Register your interest",close:"Close",regSim:"Request a similar villa",rSimT:"This villa is sold. Leave your details and the sales team will suggest a similar available villa.",rSimMsg:(n,v,p)=>`Hello Anara, I’m ${n}. Plot ${p} (${v}) is sold; I’d like a similar available villa.`,rReg:"Register",rThx:"Thank you, your interest is registered",rThx2:"Your details are going to WhatsApp. If it didn’t open, use the button below.",rWaAgain:"Open WhatsApp",rText:"Leave your details and the Anara sales team will contact you.",rName:"Name",rPhone:"Mobile number",rPrefs:["Book a visit","Call me back"],rWa:"Send on WhatsApp",rCall:"Call us",rErr:"Please add your name and a valid mobile number.",rMsg:(n,v,p)=>`Hello Anara, I'm ${n}. I'm interested in the ${v}, plot ${p}.`,
notFound:n=>`There is no plot ${n}`,copied:"Link copied",open:"Open",remove:"Remove",more:n=>`and ${n} more`,none:"No homes match. Loosen the filters.",
am:{mosque:"Mosque",spine:"Green spine",hub:"Community hub",wadi:"Wadi Walk",club:"Clubhouse & pool",retail:"Retail"},zone:"District",avail:n=>`${n} available`,price:"Price",status:"Status",villa:"Villa",plot:"Plot",landS:"Landscape",standard:"Standard",parking:"Parking",area:"Land area",nsaL:"Saleable area",bedsL:"Bedrooms",faceL:"Entrance faces"}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang=(()=>{try{const q=new URLSearchParams(location.search).get("lang");if(q==="en"||q==="ar")return q;const s=localStorage.getItem("anara-lang");if(s==="en"||s==="ar")return s}catch(e){}return "ar"})();
const t=k=>T[lang][k];
const fmt=n=>new Intl.NumberFormat("en-US").format(n),fA=n=>String(+(+n).toFixed(2));
/* land and plot areas exactly as the Allocation Schedule states them: two decimals, or the schedule's own three for a duplex land share */const fL=n=>{const x=+n,s=String(x);return (s.split(".")[1]||"").length>2?s:x.toFixed(2)};
const sM=p=>lang==="ar"?(p/1e6).toFixed(2)+" مليون":(p/1e6).toFixed(2)+"M";

/* data */
let U=[],byN={},SPL={},SH={},S=null,VW="01",LIM={};
/* unit keys: a plot number for one-villa plots; "2500-L"/"2500-R" for the two villas of a Fajr duplex and "2391-A"/"2391-D" for plot 2391 (Shurooq + Dhai), as in the Allocation Schedule */
const KD=v=>String(v).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
function K(x){if(x==null||x==="")return null;if(typeof x==="number")return byN[x]?x:SPL[x]?SPL[x][0]:x;let s=KD(x).replace(/[\u2066-\u2069\u200e\u200f]/g,"").trim().toUpperCase().replace(/\s+/g,"");const m=s.match(/^(\d{3,5})[-_]?([LRAD])?$/);if(!m)return s;const p=+m[1];if(m[2]){const k=p+"-"+m[2];return byN[k]?k:SPL[p]?SPL[p][0]:p}return byN[p]?p:SPL[p]?SPL[p][0]:p}
window.K=K;const nD=n=>/-/.test(String(n))?"\u2066"+n+"\u2069":String(n);window.nD=nD;const keyCmp=(x,y)=>(x.pl-y.pl)||String(x.n).localeCompare(String(y.n));
const F={st:new Set(["a","r","s"]),ty:new Set(["A","D","F"]),zn:"",pr:[0,0],ar:[0,0],fc:new Set(),sw:new Set(),nr:new Set(),corner:0,land:0,park:0};const NEAR_M=200,NEAR_MQ=100,nearOK=(u,k)=>!!u.nr&&u.nr[k]<=(k==="mosque"?NEAR_MQ:NEAR_M),NK=["mosque","wadi","spine","hub","retail","club"];
let saved=(()=>{try{return JSON.parse(localStorage.getItem("anara-saved")||"[]")}catch(e){return[]}})(),cmp=[],sel=null,hov=null;

/* view */
const map=$("#map"),world=$("#world"),cv=$("#cv"),ctx=cv.getContext("2d"),hit=document.createElement("canvas").getContext("2d");
const IW=8000,IH=4500;const view={s:.2,x:0,y:0};let minS=.1,maxS=1.4,anim=0,need=1;
const vp=()=>({w:map.clientWidth,h:map.clientHeight});
const mob=()=>innerWidth<=860;
function setMin(){const {w,h}=vp();minS=Math.max(w/IW,h/IH);if(view.s<minS)view.s=minS}
function clamp(){const {w,h}=vp();view.s=Math.max(minS,Math.min(maxS,view.s));view.x=Math.min(0,Math.max(w-IW*view.s,view.x));view.y=Math.min(0,Math.max(h-IH*view.s,view.y))}
function frame(){need=1}
function loop(){if(!need&&!crisp&&performance.now()-movedAt>140)need=1;if(need){need=0;clamp();if(T3)world.style.transform=`translate3d(${view.x}px,${view.y}px,0) scale(${view.s})`;draw();tiles();pins();cardPos()}requestAnimationFrame(loop)}
function fitBox(b,pad=.94){const {w,h}=vp();const I=insets();const aw=w-I.l-I.r,ah=h-I.t-I.b;const bw=(b[2]-b[0])*IW,bh=(b[3]-b[1])*IW;const s=Math.max(minS,Math.min(maxS,Math.min(aw/bw,ah/bh)*pad));const cx=(b[0]+b[2])/2*IW,cy=(b[1]+b[3])/2*IW;return{s,x:I.l+aw/2-cx*s,y:I.t+ah/2-cy*s}}
function insets(){return{l:0,r:0,t:mob()?110:80,b:mob()?70:76}}
function go(to,ms=900){cancelAnimationFrame(anim);const fr={...view},t0=performance.now(),e=x=>1-Math.pow(1-x,3);
  // clamp the target first so the motion ends exactly where it rests
  const sv={...view};Object.assign(view,to);clamp();const T2={...view};Object.assign(view,sv);
  const st=n=>{const k=ms?Math.min(1,(n-t0)/ms):1,q=e(k);view.s=fr.s+(T2.s-fr.s)*q;view.x=fr.x+(T2.x-fr.x)*q;view.y=fr.y+(T2.y-fr.y)*q;frame();if(k<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)}
function zoomAt(f,cx,cy,ms){if(sel&&mob()&&byN[sel]&&byN[sel].bb){const u=byN[sel],{w,h}=vp(),ch=card.offsetHeight||420,s2=Math.max(minS,Math.min(maxS,view.s*f)),px=(u.bb[0]+u.bb[2])/2*IW,py=(u.bb[1]+u.bb[3])/2*IW,ty=Math.max(120,(h-ch)*.5+40);const to={s:s2,x:w/2-px*s2,y:ty-py*s2};if(ms)go(to,ms);else{Object.assign(view,to);frame()}return}if(sel){const u=byN[sel];if(u&&u.bb){cx=((u.bb[0]+u.bb[2])/2)*IW*view.s+view.x;cy=(!mob()&&cardMode==="top"?u.bb[1]:(u.bb[1]+u.bb[3])/2)*IW*view.s+view.y}}const s=Math.max(minS,Math.min(maxS,view.s*f));const wx=(cx-view.x)/view.s,wy=(cy-view.y)/view.s;const to={s,x:cx-wx*s,y:cy-wy*s};if(ms)go(to,ms);else{Object.assign(view,to);frame()}}
const fitSite=ms=>go(fitBox(S.box),ms);

/* tiles: 2000 px base always under; 4000 and 8000 px tiles fill in, never removed, no fades = no flicker */
let TL={};
/* day / night: the night renders share the same camera, so every outline and pin lines up */
let NIGHT=(()=>{try{const q=new URLSearchParams(location.search).get("tod");if(q)return q==="night";return localStorage.getItem("anara-tod")==="night"}catch(e){return false}})();const NP=()=>NIGHT?"n2/":"";
async function setTOD(on){on=!!on;if(on===NIGHT&&S)return;NIGHT=on;document.body.dataset.tod=on?"night":"day";try{localStorage.setItem("anara-tod",on?"night":"day")}catch(e){}if(!S)return;
 const b1=$("#base"),b2=$("#base2");b2.style.opacity=0;await new Promise(r=>{b2.onload=r;b2.onerror=r;b2.src=`mp/${VW}/${NP()}b.webp`});b2.style.opacity=1;$("#tiles").innerHTML="";TL={};const rp=()=>{layerDirty=1;lastV="";crisp=0;need=1;frame()};rp();setTimeout(()=>{b1.src=b2.src;b1.onload=()=>{b2.style.opacity=0;rp()}},420);window.track&&track("time_of_day",{mode:on?"night":"day"})}
window.setTOD=setTOD;window.isNight=()=>NIGHT;document.body.dataset.tod=NIGHT?"night":"day";
function tiles(){const s=view.s*(Math.min(devicePixelRatio||1,2));const L=s>.6?3:s>.3?2:0;if(!L)return;
  const {w,h}=vp(),need3=L===3;
  [2,need3?3:0].forEach(Lv=>{if(!Lv)return;const f=Lv===3?1:2,T=512*f;
    const x0=Math.max(0,Math.floor(-view.x/view.s/T)),y0=Math.max(0,Math.floor(-view.y/view.s/T)),x1=Math.min(Math.ceil(IW/T)-1,Math.floor((w-view.x)/view.s/T)),y1=Math.min(Math.ceil(IH/T)-1,Math.floor((h-view.y)/view.s/T));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const id=VW+"_"+Lv+"_"+x+"_"+y+NP();if(TL[id])continue;const el=new Image();el.decoding="async";el.style.cssText=`left:${x*T}px;top:${y*T}px;width:${Math.min(T,IW-x*T)}px;height:${Math.min(T,IH-y*T)}px;z-index:${Lv};visibility:hidden`;
      el._r=[x*T,y*T,Math.min(T,IW-x*T),Math.min(T,IH-y*T),Lv];el.onload=()=>{el.style.visibility="";if(!T3){lastV="";frame()}};el.src=`mp/${VW}/${NP()}${Lv}/${x}_${y}.webp`;$("#tiles").appendChild(el);TL[id]=el}});prune()}
const TCAP=matchMedia("(pointer:coarse)").matches?36:110;
function prune(){const ks=Object.keys(TL);if(ks.length<=TCAP)return;const {w,h}=vp();ks.forEach(id=>{const [vw_,Lv,x,y]=id.split("_").map(Number),T=512*(Lv===3?1:2),m=T*view.s;const X=x*T*view.s+view.x,Y=y*T*view.s+view.y;if(X>w+m||Y>h+m||X+2*m<0||Y+2*m<0){TL[id].remove();delete TL[id]}})}

/* shells */
const _stl={};function STL(k){if(_stl[k])return _stl[k];const h=ST[k].replace("#","");const n=parseInt(h.length===3?h.split("").map(x=>x+x).join(""):h.slice(0,6),16),m=v=>Math.round(v+(255-v)*.55);return _stl[k]=`rgb(${m(n>>16&255)},${m(n>>8&255)},${m(n&255)})`}
const P2={};let FF='';const ff=()=>FF||(FF=getComputedStyle(document.body).fontFamily);
function paths(){U.forEach(u=>{const v=S.u[u.n];if(!v){u.p=null;return}const p=new Path2D();let a=9,b=9,c=-9,d=-9;
  for(const pl of v[0]){let x=0,y=0;for(let i=0;i<pl.length;i+=2){x+=pl[i];y+=pl[i+1];const X=x/IW,Y=y/IW;i?p.lineTo(X,Y):p.moveTo(X,Y);if(X<a)a=X;if(X>c)c=X;if(Y<b)b=Y;if(Y>d)d=Y}p.closePath()}
  u.p=p;u.c=[v[1][0]/IW,v[1][1]/IW];u.top=v[2]/IW;u.a=(v[3]||0)*Math.PI/180;u.bb=[a,b,c,d]});UD=null;layerDirty=1}
/* cached shell layer: drawn once, blitted while panning/zooming; crisp vectors redrawn at rest */
const layer=document.createElement("canvas");const LW=matchMedia('(pointer:coarse)').matches?2400:4000,LH=LW*9/16;layer.width=LW;layer.height=LH;const lctx=layer.getContext("2d");let layerDirty=1,lastV="",movedAt=0,crisp=0;
const OCM=new WeakMap();let UD=null;
/* paint (default): status hue laid on each villa's own surfaces; ?paint=0 shows the old flat tint */
const PAINT=/[?&]paint=1/.test(location.search)?1:0,/* default: the staging platform look – building shells, flat tint, white outline */TINT=.2,PAINT_A=.56,PST={a:"#afc08c",r:"#cfab66",s:"#a05a52"},PED={a:"#7e8e5c",r:"#94742f",s:"#63332e"};/* the wash is quieter than the legend dots: same hues, about 40% less saturation */
/* estate-wash edge: like a surveyor's hand-tinted plan, the colour runs a little deeper along each property line, kept inside it */
function edges(c,k,ox,oy,px,clip,w){c.save();c.setTransform(k,0,0,k,ox,oy);c.lineJoin="round";c.lineWidth=px*w*2;for(const u of U){if(!u.p||!u.on)continue;if(hz&&u.z!==hz)continue;if(F.zn&&u.z!==F.zn)continue;if(clip&&(u.bb[2]<clip[0]||u.bb[0]>clip[2]||u.bb[3]<clip[1]||u.bb[1]>clip[3]))continue;c.save();c.clip(u.p);c.strokeStyle=PED[u.st];c.stroke(u.p);c.restore()}c.restore()}
const elayer=document.createElement("canvas");
function shells(c,k,ox,oy,px,clip){/* fills go to opaque offscreen layers (far to near) and are composited once, so overlapping boxes never double their tint */
  const W_=c.canvas.width,H_=c.canvas.height;let OCs=OCM.get(c.canvas);if(!OCs){OCs=[document.createElement("canvas"),document.createElement("canvas")];OCM.set(c.canvas,OCs)}OCs.forEach(o=>{if(o.width!==W_||o.height!==H_){o.width=W_;o.height=H_}});const [on,off]=OCs.map(o=>o.getContext("2d"));
  [on,off].forEach(o=>{o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,W_,H_);o.setTransform(k,0,0,k,ox,oy)});
  if(!UD||UD.length!==U.length)UD=U.slice().sort((a,b)=>(a.c?a.c[1]:0)-(b.c?b.c[1]:0));const fa=view.s<.25?.5:.4,zi=view.s>.55,list=[];
  for(const u of UD){if(!u.p)continue;if(clip&&(u.bb[2]<clip[0]||u.bb[0]>clip[2]||u.bb[3]<clip[1]||u.bb[1]>clip[3]))continue;if(F.zn&&u.z!==F.zn)continue;
    if(hz&&u.z!==hz||!u.on){off.fillStyle="#0f1208";off.fill(u.p);continue}on.fillStyle=on.strokeStyle=(PAINT?PST:ST)[u.st];on.fill(u.p);/* a hairline of the same colour seals the seam between neighbours */on.lineWidth=px*1.3;on.lineJoin="round";on.stroke(u.p);list.push(u)}
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=hz?.07:.1;c.drawImage(OCs[1],0,0);
  if(PAINT){/* paint: the status hue is laid on the villa's own surfaces, the render keeps its light and shade */
    if(c===lctx){c.globalAlpha=1;c.drawImage(OCs[0],0,0)}else{c.globalCompositeOperation="color";c.globalAlpha=hz?.85:(NIGHT?.36:PAINT_A);c.drawImage(OCs[0],0,0);c.globalCompositeOperation="multiply";/* sunlit paving would stay white under a colour blend: a light multiply carries the status onto it */c.globalAlpha=TINT;c.drawImage(OCs[0],0,0);c.globalAlpha=.5;edges(c,k,ox,oy,px,clip,2.2);c.globalCompositeOperation="source-over"}}
  else{c.globalAlpha=hz?.62:.5;c.drawImage(OCs[0],0,0);c.globalAlpha=.06;c.setTransform(k,0,0,k,ox,oy);c.lineJoin="round";c.lineWidth=px*.8;c.strokeStyle="#ffffff";for(const u of list)c.stroke(u.p)}c.restore();
  c.setTransform(k,0,0,k,ox,oy);c.lineJoin="round";
  c.globalAlpha=1;saved.forEach(n=>{const u=byN[n];if(u&&u.p){c.strokeStyle="#e4dfd0";c.lineWidth=px*1.4;c.setLineDash([px*4,px*3]);c.stroke(u.p);c.setLineDash([])}})}
function draw(){const dpr=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==W*dpr||cv.height!==H*dpr){cv.width=W*dpr;cv.height=H*dpr}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);if(!S)return;
  if(!T3){ctx.imageSmoothingEnabled=true;const b1=$("#base"),b2=$("#base2"),bw=IW*view.s*dpr,bh=IH*view.s*dpr,bx=view.x*dpr,by=view.y*dpr;if(b1.complete&&b1.naturalWidth)ctx.drawImage(b1,bx,by,bw,bh);if(b2.style.opacity=="1"&&b2.complete&&b2.naturalWidth)ctx.drawImage(b2,bx,by,bw,bh);
    const vw_=cv.width,vh_=cv.height;Object.values(TL).sort((p,q)=>p._r[4]-q._r[4]).forEach(el=>{if(!el.complete||!el.naturalWidth)return;const r=el._r,x=bx+r[0]*view.s*dpr,y=by+r[1]*view.s*dpr,w_=r[2]*view.s*dpr,h_=r[3]*view.s*dpr;if(x>vw_||y>vh_||x+w_<0||y+h_<0)return;ctx.drawImage(el,x,y,w_+.5,h_+.5)})}
  const vx0=-view.x/view.s/IW,vy0=-view.y/view.s/IW,vx1=vx0+W/view.s/IW,vy1=vy0+H/view.s/IW;const k=view.s*IW*dpr,px=1/(view.s*IW);
  const vk=view.s.toFixed(4)+","+view.x.toFixed(1)+","+view.y.toFixed(1),now=performance.now();if(vk!==lastV){lastV=vk;movedAt=now;crisp=0}
  const rest=now-movedAt>140;
  {const zi=view.s>.55;if(zi!==draw._zi){draw._zi=zi;layerDirty=1}}
  if(layerDirty){lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(0,0,LW,LH);shells(lctx,LW,0,0,1/LW,null);if(PAINT){if(elayer.width!==LW){elayer.width=LW;elayer.height=LH}const ex=elayer.getContext("2d");ex.setTransform(1,0,0,1,0,0);ex.clearRect(0,0,LW,LH);edges(ex,LW,0,0,1/LW,null,1.6)}layerDirty=0}
  if(rest||view.s*dpr<=.5){shells(ctx,k,view.x*dpr,view.y*dpr,px,[vx0,vy0,vx1,vy1]);if(rest)crisp=1}
  else{ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;if(PAINT){ctx.save();ctx.globalCompositeOperation="color";ctx.globalAlpha=(NIGHT?.36:PAINT_A)}ctx.drawImage(layer,view.x*dpr,view.y*dpr,IW*view.s*dpr,IH*view.s*dpr);if(PAINT){ctx.globalCompositeOperation="multiply";ctx.globalAlpha=TINT;ctx.drawImage(layer,view.x*dpr,view.y*dpr,IW*view.s*dpr,IH*view.s*dpr);ctx.globalAlpha=.5;ctx.drawImage(elayer,view.x*dpr,view.y*dpr,IW*view.s*dpr,IH*view.s*dpr);ctx.restore()}ctx.setTransform(k,0,0,k,view.x*dpr,view.y*dpr)}
  ctx.globalAlpha=1;
  const em=(n,a,lw,glow)=>{const u=byN[n];if(!u||!u.p)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=ST[u.st];ctx.fill(u.p);ctx.globalAlpha=1;ctx.shadowColor="#fff8e0";ctx.shadowBlur=glow*1.2*dpr;ctx.globalAlpha=.3;ctx.strokeStyle="#fffdf3";ctx.lineWidth=px*lw*.7;ctx.stroke(u.p);ctx.restore()};
  if(hov&&hov!==sel)em(hov,.58,1,6);
  if(sel){const u=byN[sel];if(u&&u.p){if(draw._sn!==sel){draw._sn=sel;draw._st=now}const t0=draw._st;const ap=Math.min(1,(now-t0)/450);ctx.save();
    const V=new Path2D();V.rect(vx0-.05,vy0-.05,(vx1-vx0)+.1,(vy1-vy0)+.1);V.addPath(u.p);ctx.globalAlpha=.55*ap;ctx.fillStyle="#080a05";ctx.fill(V,"evenodd");
    ctx.globalAlpha=.28;ctx.fillStyle=ST[u.st];ctx.fill(u.p);
    ctx.globalAlpha=.5;ctx.shadowColor="#f1d98a80";ctx.shadowBlur=4*dpr;ctx.strokeStyle="#e9d9a6";ctx.lineWidth=px*1.4;ctx.lineJoin="round";ctx.stroke(u.p);ctx.shadowBlur=0;ctx.globalAlpha=.35;ctx.lineWidth=px*.6;ctx.strokeStyle="#fffbe8";ctx.stroke(u.p);ctx.globalAlpha=1;ctx.restore();if(ap<1)need=1}}else draw._sn=null;
  // plot numbers: small glass pills on each villa, no overlaps, fade in with zoom
  if(view.s>=.45&&rest){ctx.setTransform(dpr,0,0,dpr,0,0);const fs=view.s>.9?11.5:10.5;ctx.font=`500 ${fs}px ${ff()}`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.direction="ltr";
    const a=Math.min(1,(view.s-.45)/.15),placed=[],ph=fs+8,list=[];
    for(const u of U){if(!u.p||!u.on)continue;const x=u.c[0]*IW*view.s+view.x,y=u.c[1]*IW*view.s+view.y;if(x<-30||y<-20||x>W+30||y>H+20)continue;list.push([u,x,y])}
    list.sort((p,q)=>(q[0].n==sel)-(p[0].n==sel)||(q[0].n==hov)-(p[0].n==hov));
    for(const [u,x,y] of list){let s=String(u.n),tw=ctx.measureText(s).width,w=tw+14;const hot=u.n==sel||u.n==hov;const an=u.a||0,ca=Math.cos(an),sa=Math.sin(an);
      const hitQ=w=>placed.some(q=>{const dx=q[0]-x,dy=q[1]-y,al=Math.abs(dx*ca+dy*sa),pe=Math.abs(-dx*sa+dy*ca);return al<(w+q[2])/2+3&&pe<ph+2});
      if(!hot&&hitQ(w)){/* the second villa of a two-villa plot keeps a short tag (L, R, A or D) when its full number has no room */if(!u.half)continue;s=u.half;tw=ctx.measureText(s).width;w=tw+12;if(hitQ(w))continue}placed.push([x,y,w]);
      ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.globalAlpha=hot?1:(sel?a*.3:a);if(hot){ctx.beginPath();ctx.roundRect(-w/2,-ph/2,w,ph,ph/2);ctx.fillStyle="#e9dcb0";ctx.fill();ctx.lineWidth=1;ctx.strokeStyle="#fff8";ctx.stroke()}else{ctx.lineWidth=2.2;ctx.strokeStyle="#fffdf566";ctx.lineJoin="round";ctx.strokeText(s,0,.5)}
      ctx.fillStyle=hot?"#12150a":"#1d2110";ctx.fillText(s,0,.5);ctx.restore()}
    ctx.globalAlpha=1}
  // guides from the compass (qibla / sun) through the community
  if(C&&C.mode){ctx.setTransform(dpr,0,0,dpr,0,0);{const sc=sel&&byN[sel]&&byN[sel].c?byN[sel].c:[(S.box[0]+S.box[2])/2,(S.box[1]+S.box[3])/2];let gx=sc[0]*IW*view.s+view.x,gy=sc[1]*IW*view.s+view.y;gx=Math.max(160,Math.min(W-160,gx));gy=Math.max(140,Math.min(H-140,gy));drawGuides(ctx,C,gx,gy,S.north,W,H,ff(),(()=>{const k=$('#ctrl').getBoundingClientRect(),sf={l:20,r:20,t:130,b:80};if(k.left<W/2)sf.l=k.right+8;else sf.r=W-k.left+8;return sf})());if(C.mode>=2)need=1}}}
/* amenity and district markers */
let PE=[],hz=null;
function pinsBuild(){const box=$("#pins");box.innerHTML="";PE=[];
  Object.entries(S.am||{}).forEach(([k,arr])=>arr.forEach((q,ii)=>{const d=document.createElement("div");d.className="am";d.innerHTML=`<div class="dot"><svg viewBox="0 0 24 24">${AMI[k]}</svg></div><div class="hc glass card"><img src="img/am4_${k}_${ii}.webp" alt="" loading="lazy"><div class="t"><span class="ic"><svg viewBox="0 0 24 24">${AMI[k]}</svg></span><b>${t("am")[k]}</b></div></div>`;box.appendChild(d);PE.push({el:d,p:q,k:"am"})}));
  {const PP={"02": {"01": [0.26875, 0.338125], "02": [0.6037, 0.14947], "03": [0.73874, 0.31059], "04": [0.30602, 0.33832]}, "04": {"01": [0.43425, 0.26225], "02": [0.49088, 0.20586], "03": [0.57544, 0.25922], "04": [0.43995, 0.31952]}, "06": {"01": [0.397, 0.0895], "02": [0.5441, 0.41061], "03": [0.23383, 0.35738], "04": [0.57047, 0.07463]}, "07": {"01": [0.42625, 0.149875], "02": [0.50521, 0.32223], "03": [0.36944, 0.30792], "04": [0.52901, 0.17746]}, "09": {"01": [0.622375, 0.16325], "02": [0.31652, 0.30625], "03": [0.35243, 0.20039], "04": [0.63234, 0.27842]}, "01": {"01": [0.3679, 0.417], "02": [0.52676, 0.10325], "03": [0.80456, 0.24118], "04": [0.30924, 0.44549]}, "03": {"01": [0.4879, 0.32], "02": [0.44967, 0.16185], "03": [0.64624, 0.21781], "04": [0.42612, 0.39922]}, "05": {"01": [0.2771, 0.197], "02": [0.63409, 0.26694], "03": [0.50627, 0.37141], "04": [0.4031, 0.17927]}, "08": {"01": [0.525, 0.23], "02": [0.41625, 0.23462], "03": [0.49766, 0.22683], "04": [0.51447, 0.31869]}, "10": {"01": [0.7142857142857143, 0.3092857142857143], "02": [0.28253, 0.16962], "03": [0.57174, 0.1306], "04": [0.54889, 0.47221]}};Object.entries(PP).forEach(([id,v])=>{const q=v[VW];if(!q)return;const pt=(window.Pano&&Pano.PTS.find(x=>x.id===id))||{en:"",ar:""};const d=document.createElement("div");d.className="px";
   d.innerHTML=`<button class="b" aria-label="360"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="9" ry="3.6"/><path d="M12 3.2v17.6" opacity=".5"/><path d="m17.6 14.6 2.9-1.3-.9 3"/></svg></button><span class="st"></span><div class="pv glass card"><img src="pano/x${id}_s.webp" alt="" loading="lazy"><div class="t"><b>${pt[lang]||""}</b><small>${lang==="ar"?"اضغط للتجول 360°":"Tap to look around in 360°"}</small></div></div>`;
   {const bb=d.querySelector(".b");bb.onclick=e=>{e.stopPropagation();window.Pano&&Pano.open(id)};bb.addEventListener("pointerenter",()=>window.Pano&&Pano.pre(id));bb.addEventListener("pointerdown",e=>{e.stopPropagation();window.Pano&&Pano.pre(id)})}box.appendChild(d);PE.push({el:d,p:[q[0],q[1]],k:"px"})})}
  (S.z||[]).forEach(z=>{const L=U.filter(u=>u.z===z.c&&mNZ(u)),c={a:0,r:0,s:0};L.forEach(u=>c[u.st]+=VC(u));const n=Math.max(1,VSUM(L));const d=document.createElement("div");d.className="zl";d.style.opacity=zTags&&(zF||view.s<minS*1.35)&&!F.zn?1:0;if(d.style.opacity==="0")d.style.pointerEvents="none";
    const pa=c.a/n*100,pr=pa+c.r/n*100;
    d.innerHTML=`<div class="in glass dark"><span class="dn" style="background:conic-gradient(${ST.a} 0 ${pa}%,${ST.r} 0 ${pr}%,${ST.s} 0 100%)"><i></i></span><span class="tx"><b>${t("dist")(ZN[z.c][lang==="ar"?1:0])}</b><small>${t("avail")(c.a)}</small></span><svg class="i ch" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>`;
    d.firstChild.onmouseenter=()=>{hz=z.c;layerDirty=1;frame()};d.firstChild.onmouseleave=()=>{hz=null;layerDirty=1;frame()};
    d.firstChild.onclick=()=>goZone(z.c);box.appendChild(d);PE.push({el:d,p:z.l,k:"z"})})}
function pinsFix(){/* one rule for every map marker: district tags > amenities > 360 pins; nothing overlaps another or sits under the controls */
 PE.forEach(o=>{if(o.k==="px")o.el.style.setProperty("--st","14px");o.el.classList.remove("pxhide")});
 const box=e=>{const r=e.getBoundingClientRect();return r.width?[r.left-4,r.top-4,r.right+4,r.bottom+4]:null};
 const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
 const fixed=[...document.querySelectorAll(".hdr>*,.ddb,#bar,#ctrl,#card.on .wrap,#tray.on,#fp:not(.hide)")].map(box).filter(Boolean);
 const placed=[];const pr={z:0,am:1,px:2};
 PE.filter(o=>o.el.style.opacity!=="0").sort((a,b)=>pr[a.k]-pr[b.k]).forEach(o=>{
  const t=o.k==="z"?o.el.firstChild:o.k==="px"?(o.el.querySelector(".b")||o.el):(o.el.querySelector(".dot")||o.el);
  const r=t&&box(t);if(!r)return;
  const bad=placed.some(q=>hit(r,q))||(o.k!=="z"&&fixed.some(q=>hit(r,q)));
  if(bad){o.el.classList.add("pxhide")}else placed.push(r)})}
function pins(){const s=view.s,ov=s<minS*1.35,mid=s<.42;PE.forEach(o=>{const x=o.p[0]*IW*s+view.x,y=o.p[1]*IW*s+view.y;const show=o.k==="z"?((ov||zF)&&!F.zn&&zTags&&!sel):o.k==="px"?!sel:s<.55;o.el.style.opacity=show?1:0;o.el.style.pointerEvents=show?"":"none";/* the district tag's inner pill sets pointer-events:auto, so it must be switched off too, or a hidden tag catches taps meant for the villas under it */if(o.el.firstChild)o.el.firstChild.style.pointerEvents=show?"":"none";if(!show&&o.k==="z"&&hz){hz=null;layerDirty=1}let X=x,Y=y;if(o.k==="z"){const iw=(o.el.firstChild.offsetWidth||220)/2+10,ih=(o.el.firstChild.offsetHeight||80)/2+10,{w,h}=vp();X=Math.max(iw,Math.min(w-iw,x));Y=Math.max(ih+120,Math.min(h-ih-70,y))}o.el.style.transform=`translate(${X}px,${Y}px)`;if(o.k==="px"){o._x=X;o._y=Y}if(o.k==="am"){const {w,h}=vp(),hw=131,m=10;let hx=0;if(X-hw<m)hx=m-(X-hw);else if(X+hw>w-m)hx=(w-m)-(X+hw);o.el.style.setProperty("--hx",hx+"px");const up=Y-24-210>70;o.el.style.setProperty("--hb",up?"24px":"-236px")}});pinsFix()}
const bbox=L=>{const b=L.reduce((b,u)=>[Math.min(b[0],u.bb[0]),Math.min(b[1],u.bb[1]),Math.max(b[2],u.bb[2]),Math.max(b[3],u.bb[3])],[9,9,-9,-9]);return[b[0]-.01,b[1]-.01,b[2]+.01,b[3]+.01]};

/* hit test */
function pick(cx,cy,any){const r=map.getBoundingClientRect();const wx=(cx-r.left-view.x)/view.s/IW,wy=(cy-r.top-view.y)/view.s/IW;let best=null;
  for(const u of U){if(!u.p||!u.on&&!F.showAll&&!any)continue;if(wx<u.bb[0]||wx>u.bb[2]||wy<u.bb[1]||wy>u.bb[3])continue;if(hit.isPointInPath(u.p,wx,wy)){if(!best||u.top>best.top)best=u}}
  return best}

/* pointer */
const pts=new Map();let drag=null,pinch=null,moved=0;
map.addEventListener("pointerdown",e=>{if(e.button||e.target.closest(".zl .in,.am,.px"))return;map.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cancelAnimationFrame(anim);moved=0;
  if(pts.size===1)drag={x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};else if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:view.s,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,vx:view.x,vy:view.y};drag=null}});
/* hover card: plot, type, status and price without opening the full card (desktop pointer only) */
function hvTip(u,x,y){let el=document.getElementById("hvTip");if(!el){el=document.createElement("div");el.id="hvTip";el.className="glass dark";el.style.cssText="position:fixed;left:0;top:0;z-index:30;pointer-events:none;padding:9px 13px;border-radius:14px;font-size:12.5px;line-height:1.35;white-space:nowrap;opacity:0;transition:opacity .15s;color:#f3f1e7";document.body.appendChild(el)}
  if(!u||sel||!u.on){el.style.opacity=0;return}const ar=lang==="ar",SN={a:ar?"متاحة":"Available",r:ar?"محجوزة":"Reserved",s:ar?"مباعة":"Sold"}[u.st];
  if(el._n!==u.n+lang){el._n=u.n+lang;el.innerHTML=`<b style="font-weight:600">${ar?"قطعة":"Plot"} ${nD(u.n)} · ${V[u.ty][lang]}</b><br><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${ST[u.st]};margin-inline-end:6px"></span><span style="opacity:.85">${SN}${u.st!=="s"&&u.price?" · "+fmt(u.price)+(ar?" ر.س":" SAR"):""}</span>`}
  const w=el.offsetWidth,h=el.offsetHeight,W=innerWidth;let X=x+16,Y=y-h-14;if(X+w>W-10)X=x-w-16;if(Y<70)Y=y+20;el.style.transform=`translate(${X}px,${Y}px)`;el.style.opacity=1}
map.addEventListener("pointerleave",()=>hvTip(null));
map.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId)){if(e.pointerType!=="touch"){const u=pick(e.clientX,e.clientY);const n=u?u.n:null;if(n!==hov){hov=n;map.classList.toggle("hot",!!n);frame()}hvTip(u,e.clientX,e.clientY)}return}
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&pts.size>=2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;const s=Math.max(minS,Math.min(maxS,pinch.s*d/pinch.d));if(sel&&byN[sel]&&byN[sel].bb){const u=byN[sel],px=(u.bb[0]+u.bb[2])/2*IW,py=(mob()||cardMode!=="top"?(u.bb[1]+u.bb[3])/2:u.bb[1])*IW,ax=px*pinch.s+pinch.vx,ay=py*pinch.s+pinch.vy;view.s=s;view.x=ax-px*s;view.y=ay-py*s}else{const wx=(pinch.cx-pinch.vx)/pinch.s,wy=(pinch.cy-pinch.vy)/pinch.s;view.s=s;view.x=cx-wx*s;view.y=cy-wy*s}moved=9;frame();return}
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!moved&&Math.hypot(dx,dy)>5){moved=1;map.classList.add("drag")}if(moved){view.x=drag.vx+dx;view.y=drag.vy+dy;frame()}}});
function up(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);map.classList.remove("drag");if(pinch){if(pts.size<2)pinch=null;drag=null;return}
  if(drag&&!moved&&e.type==="pointerup"){/* a villa outside the active filter still opens its card when tapped */const u=pick(e.clientX,e.clientY)||pick(e.clientX,e.clientY,1);/* a tap on the map is outside the filters and the plot card: the filters close; an empty spot closes the card too */if(!$("#fp").classList.contains("hide"))fp(false);if(u)select(u.n);else if(sel)deselect()}drag=null}
map.addEventListener("pointerup",up);map.addEventListener("pointercancel",up);
map.addEventListener("pointerleave",()=>{if(hov){hov=null;frame()}});
map.addEventListener("wheel",e=>{e.preventDefault();cancelAnimationFrame(anim);const f=Math.exp(-(e.ctrlKey?e.deltaY*3:e.deltaY)*.0018);const r=map.getBoundingClientRect();zoomAt(f,e.clientX-r.left,e.clientY-r.top)},{passive:false});
map.addEventListener("dblclick",e=>{const r=map.getBoundingClientRect();zoomAt(1.8,e.clientX-r.left,e.clientY-r.top,450)});

/* filters */
const swK=w=>!w?"":w<=18?"18":w<=20?"20":"21";
function match(u){return F.st.has(u.st)&&F.ty.has(u.ty)&&(!F.zn||u.z===F.zn)&&(!u.price||(u.price>=F.pr[0]&&u.price<=F.pr[1]))&&u.area>=F.ar[0]-.01&&u.area<=F.ar[1]+.01&&(!F.fc.size||F.fc.has(u.face))&&(!F.sw.size||F.sw.has(swK(u.front)))&&(!F.nr.size||[...F.nr].every(k=>nearOK(u,k)))&&(!F.corner||u.corner)&&(!F.land||u.land)&&(!F.park||u.park>=2)}
function applyF(light){layerDirty=1;let m=0;U.forEach(u=>{u.on=match(u);if(u.on)m+=VC(u)});if(S&&!light)pinsBuild();frame();$("#fCount").innerHTML=t("match")(m,VSUM(U));{const tn=$("#fTabN");if(tn)tn.textContent=m}
  const act=(!!F.zn)+(F.pr[0]>LIM.pr[0]||F.pr[1]<LIM.pr[1])+(F.ar[0]>LIM.ar[0]||F.ar[1]<LIM.ar[1])+(F.fc.size>0)+(F.sw.size>0)+(F.nr.size>0)+F.corner+F.land+F.park;{const any=act>0||F.st.size<3||F.ty.size<3;const sb=$("#fShare");if(sb)sb.classList.toggle("off",!any);const pr=F.pr[0]>LIM.pr[0]||F.pr[1]<LIM.pr[1],ar=F.ar[0]>LIM.ar[0]||F.ar[1]<LIM.ar[1];$("#rPr")&&$("#rPr").closest(".fg").classList.toggle("act",pr);$("#rAr")&&$("#rAr").closest(".fg").classList.toggle("act",ar);$("#fCorner").closest(".tg").classList.toggle("act",!!F.corner);$("#fLand").closest(".tg").classList.toggle("act",!!F.land);const pk=$("#fPark");if(pk)pk.closest(".tg").classList.toggle("act",!!F.park)}$("#fN").textContent=act||"";
  if(!light){barDraw();listDraw()}frame();try{sessionStorage.setItem("anara-f",JSON.stringify({st:[...F.st],ty:[...F.ty],zn:F.zn,pr:F.pr,ar:F.ar,fc:[...F.fc],sw:[...F.sw],nr:[...F.nr],corner:F.corner,land:F.land,park:F.park}))}catch(e){}}
function barDraw(){const c=(k,v)=>k==="ty"?VT(v):VSUM(U.filter(u=>u[k]===v));
  $("#zc").innerHTML="";{let z=$("#zsw");if(!z){z=document.createElement("div");z.id="zsw";z.className="glass dark";document.body.appendChild(z);z.addEventListener("click",e=>{const b=e.target.closest("[data-zk]");if(b)goZone(b.dataset.zk)})}
   const ar=lang==="ar"?1:0;z.innerHTML=`<button class="chip" data-zk="" aria-pressed="${!F.zn}">${t("all")}</button>`+["NW","SE"].map(k=>`<button class="chip" data-zk="${k}" aria-pressed="${F.zn===k}">${ZN[k][ar]}</button>`).join("");z.classList.toggle("on",!!F.zn||!zTags)}
  $("#stc").innerHTML=["a","r","s"].map(k=>`<button class="chip" data-k="st" data-v="${k}" aria-pressed="${F.st.has(k)}" title="${t("st")[k]}" aria-label="${t("st")[k]} ${c("st",k)}"><i class="dot" style="background:${ST[k]}"></i><span class="lb">${t("st")[k]}</span> <small class="num">${c("st",k)}</small></button>`).join("");
  $("#tyc").innerHTML=["A","D","F"].map(k=>`<button class="chip" data-k="ty" data-v="${k}" aria-pressed="${F.ty.has(k)}">${V[k][lang]} <small class="num">${c("ty",k)}</small></button>`).join("");bdDraw()}
/* phone bar: Type + Status dropdowns */
function bdDraw(){const bar=$("#bar");if(!bar)return;const ar=lang==="ar",cnt=(k,v)=>k==="ty"?VT(v):VSUM(U.filter(u=>u[k]===v));
 let ty=$("#tyDd"),st=$("#stDd");
 if(!ty){ty=document.createElement("button");ty.id="tyDd";ty.className="chip bdd";ty.dataset.dd="ty";st=document.createElement("button");st.id="stDd";st.className="chip bdd";st.dataset.dd="st";bar.prepend(ty,st);
  const m=document.createElement("div");m.id="bdMenu";m.className="ddm glass dark up";m.setAttribute("role","menu");document.body.appendChild(m);
  const open=b=>{const on=!(m.classList.contains("on")&&m.dataset.k===b.dataset.dd);try{if(on&&!$("#fp").classList.contains("hide"))fp(false)}catch(e){}$$(".ddm.on").forEach(x=>x.classList.remove("on"));$$(".bdd").forEach(x=>x.setAttribute("aria-expanded","false"));if(!on)return;m.dataset.k=b.dataset.dd;window.bdMenu();
   const r=b.getBoundingClientRect(),w=m.offsetWidth||240,rtl=document.documentElement.dir==="rtl";m.style.top="auto";m.style.bottom=(innerHeight-r.top+8)+"px";m.style.right="auto";m.style.left=Math.max(8,Math.min(innerWidth-w-8,rtl?r.right-w:r.left))+"px";m.classList.add("on");b.setAttribute("aria-expanded","true");window.hap&&hap("tick")};
  [ty,st].forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();open(b)}));
  m.addEventListener("click",e=>{const x=e.target.closest("[data-v]");if(!x)return;e.stopPropagation();const K=m.dataset.k,S_=F[K],v=x.dataset.v,all=K==="st"?["a","r","s"]:["A","D","F"];
   if(v==="*"){all.forEach(k=>S_.add(k))}else if(S_.has(v)){if(S_.size>1)S_.delete(v)}else S_.add(v);window.hap&&hap("tick");applyF();flashTags(1);window.bdMenu()});
  document.addEventListener("pointerdown",e=>{if(!e.target.closest("#bdMenu,.bdd,#bar")){m.classList.remove("on");$$(".bdd").forEach(x=>x.setAttribute("aria-expanded","false"))}})}
 const tyN=["A","D","F"].filter(k=>F.ty.has(k)),stN=["a","r","s"].filter(k=>F.st.has(k));
 ty.innerHTML=`<svg class="i" viewBox="0 0 24 24"><path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg><span class="lb">${tyN.length===3?(ar?"النوع":"Type"):tyN.map(k=>V[k][lang]).join(" · ")}</span>${CV}`;
 ty.classList.toggle("act",tyN.length<3);ty.setAttribute("aria-label",(ar?"نوع الفيلا: ":"Villa type: ")+tyN.map(k=>V[k][lang]).join(", "));ty.setAttribute("aria-haspopup","true");
 st.innerHTML=`<span class="dots">${["a","r","s"].map(k=>`<i class="dot${F.st.has(k)?"":" off"}" style="--c:${ST[k]}"></i>`).join("")}</span><span class="lb">${stN.length===3||stN.length===2?(ar?"الحالة":"Status"):t("st")[stN[0]]}</span>${CV}`;
 st.classList.toggle("act",stN.length<3);st.setAttribute("aria-label",(ar?"الحالة: ":"Status: ")+stN.map(k=>t("st")[k]).join(", "));st.setAttribute("aria-haspopup","true");
 bdMenu();function bdMenu(){const ar=lang==="ar",m=$("#bdMenu");if(!m||!m.dataset.k)return;const K=m.dataset.k,keys=K==="st"?["a","r","s"]:["A","D","F"],S_=F[K];
  m.innerHTML=`<div class="mh">${K==="st"?(ar?"الحالة":"Status"):(ar?"نوع الفيلا":"Villa type")}</div>`+keys.map(k=>`<button data-v="${k}" role="menuitemcheckbox" aria-checked="${S_.has(k)}">${K==="st"?`<i class="dot" style="--c:${ST[k]}"></i>`:`<i class="tl">${V[k][lang].slice(0,1)}</i>`}<span>${K==="st"?t("st")[k]:V[k][lang]}</span><small class="num">${cnt(K,k)}</small><i class="cb">${S_.has(k)?OK_:""}</i></button>`).join("")+(S_.size<3?`<button data-v="*" class="all"><span>${ar?"إظهار الكل":"Show all"}</span></button>`:"")}
 window.bdMenu=bdMenu}
$("#bar").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;const S_=F[b.dataset.k],v=b.dataset.v;if(S_.has(v)){if(S_.size>1)S_.delete(v)}else S_.add(v);applyF();flashTags(1)});
function chips(){const ar=lang==="ar"?1:0;
  $("#fZn").innerHTML=`<button class="chip" data-z="" aria-pressed="${!F.zn}">${t("all")}</button>`+["NW","SE"].map(k=>`<button class="chip" data-z="${k}" aria-pressed="${F.zn===k}">${ZN[k][ar]}</button>`).join("");
  {const nb=$("#fNr");if(nb)nb.innerHTML=NK.map(k=>`<button class="chip" data-nr="${k}" aria-pressed="${F.nr.has(k)}"><svg viewBox="0 0 24 24" class="ai">${AMI[k]}</svg>${T[lang].am[k]}</button>`).join("")}$("#fSw").innerHTML=[["18",ar?"18 م":"18 m"],["20",ar?"20 م":"20 m"],["21",ar?"أعرض من 20 م":"Wider than 20 m"]].filter(k=>U.some(u=>swK(u.front)===k[0])).map(k=>`<button class="chip" data-sw="${k[0]}" aria-pressed="${F.sw.has(k[0])}">${k[1]}</button>`).join("");$("#fFc").innerHTML=["N","NE","E","SE","S","SW","W","NW"].filter(f=>U.some(u=>u.face===f)).map(k=>`<button class="chip" data-f="${k}" aria-pressed="${F.fc.has(k)}">${FACE[k][ar]}</button>`).join("");
  $("#fCorner").checked=!!F.corner;$("#fLand").checked=!!F.land;$("#fPark").checked=!!F.park}
$("#fp").addEventListener("click",e=>{{const r=e.target.closest("[data-nr]");if(r){const v=r.dataset.nr;F.nr.has(v)?F.nr.delete(v):F.nr.add(v);chips();applyF();return}}{const w=e.target.closest("[data-sw]");if(w){const v=w.dataset.sw;F.sw.has(v)?F.sw.delete(v):F.sw.add(v);chips();applyF();return}}const z=e.target.closest("[data-z]"),f=e.target.closest("[data-f]");if(z){F.zn=z.dataset.z;chips();applyF()}if(f){const v=f.dataset.f;F.fc.has(v)?F.fc.delete(v):F.fc.add(v);chips();applyF()}});
[["fCorner","corner"],["fLand","land"],["fPark","park"]].forEach(([id,k])=>$("#"+id).addEventListener("change",e=>{F[k]=e.target.checked?1:0;applyF()}));
function range(box,val,lim,key,step,fv){box.innerHTML=`<div class="tr"></div><div class="fl"></div><i class="th" tabindex="0" role="slider"></i><i class="th" tabindex="0" role="slider"></i>`;
  const th=[...box.querySelectorAll(".th")],fl=box.querySelector(".fl"),span=lim[1]-lim[0];let v=[...F[key]],act=-1,raf=0,tmr=0;
  const p=x=>(x-lim[0])/span*100,snap=x=>Math.max(lim[0],Math.min(lim[1],Math.round((x-lim[0])/step)*step+lim[0]));
  const paint=()=>{const a=Math.min(v[0],v[1]),b=Math.max(v[0],v[1]);th[0].style.left=p(v[0])+"%";th[1].style.left=p(v[1])+"%";fl.style.left=p(a)+"%";fl.style.width=(p(b)-p(a))+"%";
    th.forEach((t,k)=>{t.setAttribute("aria-valuenow",v[k]);t.setAttribute("aria-valuetext",fv(v[k]))});val.innerHTML=`<span class="num">${fv(a)}</span><span class="num">${fv(b)}</span>`};
  const commit=(final)=>{F[key]=[Math.min(v[0],v[1]),Math.max(v[0],v[1])];cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>applyF(!final))};
  const at=e=>{const r=box.getBoundingClientRect();return snap(lim[0]+Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*span)};
  box.onpointerdown=e=>{e.preventDefault();box.setPointerCapture(e.pointerId);const x=at(e);act=Math.abs(x-v[0])<=Math.abs(x-v[1])?(x<v[0]||Math.abs(x-v[0])<Math.abs(x-v[1])||v[0]===v[1]&&x<v[0]?0:1):1;if(v[0]===v[1])act=x<v[0]?0:1;
    box.classList.add("drag");th[act].classList.add("on");window.hap&&hap("tap");v[act]=x;paint();commit()};
  box.onpointermove=e=>{if(act<0)return;const nv=at(e);if(nv!==v[act]&&window.hap)hap(nv===lim[0]||nv===lim[1]?"edge":"tick");v[act]=nv;paint();commit()};
  box.onpointerup=box.onpointercancel=()=>{if(act<0)return;th[act].classList.remove("on");act=-1;box.classList.remove("drag");commit(1)};
  th.forEach((t,k)=>t.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();v[k]=snap(v[k]+d*step*(e.shiftKey?10:Math.max(1,Math.round(span/step/100))));paint();commit(1)});
  paint()}
function ranges(){range($("#rPr"),$("#vPr"),LIM.pr,"pr",5000,sM);range($("#rAr"),$("#vAr"),LIM.ar,"ar",1,v=>fmt(Math.round(v)))}
$("#fReset").onclick=()=>{F.st=new Set(["a","r","s"]);F.ty=new Set(["A","D","F"]);F.zn="";F.pr=[...LIM.pr];F.ar=[...LIM.ar];F.fc.clear();F.sw.clear();F.nr.clear();F.corner=F.land=F.park=0;chips();ranges();applyF()};
$("#fDone").onclick=()=>{const on=U.filter(u=>u.on&&u.p);fp(false);if(on.length)go(fitBox(bbox(on)),900)};
function fp(v){if(!v&&!$("#fp").classList.contains("hide")&&window.track){try{const on=U.filter(u=>u.on).length;track("filter_apply",{status:[...F.st].join(""),types:[...F.ty].join(""),zone:F.zn||"all",price_min:F.pr[0],price_max:F.pr[1],area_min:F.ar[0],area_max:F.ar[1],facing:[...F.fc].join(","),street:[...F.sw].join(","),corner:F.corner,landscape:F.land,parking:F.park,results:on})}catch(e){}}if(v&&!mob())fpPlace();$("#fp").classList.toggle("hide",!v);$("#fOpen").setAttribute("aria-expanded",!!v);$("#fOpen").classList.toggle("on",!!v);if(v&&sel)deselect()}
/* one bar popup at a time: closing happens on the tap itself (not on pointerdown), so iOS never drops the click */
const barShut=()=>{$$("#bdMenu.on,.ddm.on").forEach(x=>x.classList.remove("on"));$$(".bdd").forEach(x=>x.setAttribute("aria-expanded","false"))};window.barShut=barShut;
$("#fOpen").onclick=()=>{barShut();fp($("#fp").classList.contains("hide"))};
/* filters and plot card never stay open together once one of them is used: using the card closes the filters, using the filters closes the card (picking a villa from the list opens its card) */
$("#card").addEventListener("click",e=>{if(!$("#fp").classList.contains("hide"))fp(false)});
$("#fp").addEventListener("click",e=>{if(sel&&!e.target.closest("[data-go],#fClose"))deselect()});$("#fClose").onclick=()=>fp(false);
function listDraw(){const on=U.filter(u=>u.on),o={a:0,r:1,s:2};on.sort((x,y)=>o[x.st]-o[y.st]||(x.price||9e9)-(y.price||9e9)||keyCmp(x,y));const N=50;
  $("#list").innerHTML=on.length?on.slice(0,N).map(u=>`<button data-go="${u.n}"><i class="d" style="background:${ST[u.st]}"></i><span class="p">${t("plotN")(`<span class="num">${u.n}</span>`)} · ${V[u.ty][lang]}<small>${t("st")[u.st]} · <span class="num">${fL(u.area)}</span> ${t("m2")}</small></span><span class="pr num">${u.price&&u.st!=="s"?sM(u.price):""}</span></button>`).join("")+(on.length>N?`<div class="empty">${t("more")(on.length-N)}</div>`:""):`<div class="empty">${t("none")}</div>`}
$("#list").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){if(mob())fp(false);select(K(b.dataset.go))}});

/* plot card, popping out of the plot */
const card=$("#card");
function select(n,o={}){const u=byN[n];if(!u){toast(t("notFound")(n));return}window.hap&&hap("ok");window.track&&track("villa_view",{plot:u.n,villa_type:V[u.ty]&&V[u.ty].en||u.ty,status:u.st,price:u.price||0,view:VW,from:o.from||"map"});
  if(picking&&!cmp.includes(u.n)){cmp.push(u.n);trayDraw();picking=0;hint(null);sel=u.n;frame();setTimeout(()=>{openCmp();sel=null;frame()},350);return}sel=u.n;hov=null;document.body.classList.add("sel");cardFill(u);
  if(u.p){const s=Math.max(view.s,Math.min(maxS,mob()?.7:.6));const {w,h}=vp();const ch=card.offsetHeight||420;
   if(mob()){const cy=(h-ch)*.5+40;go({s,x:w/2-u.c[0]*IW*s,y:cy-u.c[1]*IW*s},o.fast?500:1000)}
   else{/* desktop: villa + card form one centred pair; the villa sits mid-height beside the card */const L=cardLay(u,s,w,h);go({s,x:L.px-((u.bb[0]+u.bb[2])/2)*IW*s,y:L.py-((u.bb[1]+u.bb[3])/2)*IW*s},o.fast?500:1000)}}
  card.classList.remove("on");card._lock=null;clearTimeout(card._t);card._t=setTimeout(()=>{if(sel===u.n){card._lock=null;cardPos();card.classList.add("on")}},u.p?(o.fast?420:880):(o.fast?120:300));frame();
  try{const q=new URLSearchParams(location.search);q.set("plot",u.n);q.set("view",VW);history.replaceState(null,"","?"+q)}catch(e){}}
function deselect(){sel=null;document.body.classList.remove("sel");card.classList.remove("on");frame();try{const q=new URLSearchParams(location.search);q.delete("plot");history.replaceState(null,"",location.pathname+(q+""?"?"+q:""))}catch(e){}}
const CG=26,CGS=36;let cardMode="top";
function availX(w){const f=$("#fp");if(mob()||!f||f.classList.contains("hide"))return[0,w];const r=f.getBoundingClientRect();return (r.left-0)>(w-r.right)?[0,r.left-8]:[r.right+8,w]}
function cardFits(u,s,h){const ch=card.querySelector(".wrap").scrollHeight||card.offsetHeight||560,ph=Math.max(30,(u.bb[3]-u.bb[1])*IW*s);return ch+CG+ph<=h-84-30}
function cardLay(u,s,w,h){cardMode=cardFits(u,s,h)?"top":"side";const ar=lang==="ar";
 if(cardMode==="top"){/* card centred on screen, villa centred right under it; the pair sits mid-height between header and bar */
  const ph=Math.max(30,(u.bb[3]-u.bb[1])*IW*s),T=84,B=h-30,ch=card.querySelector(".wrap").scrollHeight||card.offsetHeight||560,tot=ch+CG+ph,top=Math.max(T,(T+B)/2-tot/2);
  const A=availX(w);return {px:(A[0]+A[1])/2,py:top+ch+CG+ph/2}}
 /* short screens: villa and card side by side, centred as a pair */
 const A=availX(w),cw=card.offsetWidth||400,pw=Math.max(40,(u.bb[2]-u.bb[0])*IW*s),T=84,B=h-16,tot=pw+CGS+cw,left=Math.max(A[0]+12,(A[0]+A[1]-tot)/2);
 return {px:ar?left+cw+CGS+pw/2:left+pw/2,py:(T+B)/2}}
function cardPos(){if(!sel||mob())return;const u=byN[sel];if(!u||!u.p)return;const {w,h}=vp();const wr=card.querySelector(".wrap"),cw=card.offsetWidth,ar=lang==="ar";
  const L=u.bb[0]*IW*view.s+view.x,R=u.bb[2]*IW*view.s+view.x,xc=(L+R)/2,yt=u.bb[1]*IW*view.s+view.y,yc=((u.bb[1]+u.bb[3])/2)*IW*view.s+view.y;
  card.classList.remove("below");card.classList.add("side");
  /* the layout is chosen once per opening, so the card never jumps between above and beside while the map moves */if(!card._lock||card._lock.n!==sel)card._lock={n:sel,top:cardMode==="top"&&(yt-CG-card.offsetHeight)>=84};const fitsTop=card._lock.top;
  if(fitsTop){if(wr.style.maxHeight)wr.style.maxHeight="";const ch=card.offsetHeight;const A=availX(w);let X=Math.max(A[0]+12,Math.min(A[1]-cw-12,xc-cw/2)),y=Math.max(12,yt-CG-ch);
   wr.style.transformOrigin="50% 100%";card.style.transform=`translate(${Math.round(X)}px,${Math.round(y)}px)`;return}
  {const mh=Math.max(300,h-84-16)+"px";if(wr.style.maxHeight!==mh)wr.style.maxHeight=mh}
  const ch=card.offsetHeight,T=84,B=h-16;
  let X=ar?L-CGS-cw:R+CGS;if(ar&&X<12&&R+CGS+cw<w-12)X=R+CGS;if(!ar&&X+cw>w-12&&L-CGS-cw>12)X=L-CGS-cw;{const A=availX(w);X=Math.max(A[0]+12,Math.min(A[1]-cw-12,X))}
  let y=yc-ch/2;y=Math.max(T,Math.min(B-ch,y));
  wr.style.transformOrigin=`${X<L?"100%":"0"} 50%`;card.style.transform=`translate(${Math.round(X)}px,${Math.round(y)}px)`}
function simOf(u){if(!u.xy)return[];return U.filter(x=>x!==u&&x.st==="a"&&x.ty===u.ty&&x.xy).map(x=>[x,Math.hypot(x.xy[0]-u.xy[0],x.xy[1]-u.xy[1])]).sort((a,b)=>a[1]-b[1]).slice(0,4)}
/* one record per villa (900 villas on 885 plots): each Fajr duplex villa and each villa on plot 2391 is its own unit */function VC(u){return 1}function VT(k){return U.reduce((s,u)=>s+(u.ty===k?1:0),0)}const VSUM=L=>L.length;const nsaS=(u,r)=>fA(u.nsa),bedS=u=>V[u.ty].beds;const pairOf=u=>u.half?U.filter(x=>x.pl===u.pl&&x!==u):[];window.pairOf=pairOf;
function cardFill(u){const v=V[u.ty],ar=lang==="ar";$("#cImg").src=`img/${v.img}.webp`;
  $("#cBadges").innerHTML=`<span class="pno num">${u.n}</span>`;
  $("#cEy").innerHTML=`${t("plotN")(`<span class="num">${u.n}</span>`)} · ${t("dist")(ZN[u.z][ar?1:0])}`;
  $("#cName").textContent=t("villaN")(v[lang]);
  $("#cPrice").innerHTML=u.st==="s"?"":u.price?`<span class="num">${fmt(u.price)}</span> <small>${t("sar")}</small>`:`<small>${t("onReq")}</small>`;$("#cSt").innerHTML=`<i style="background:${ST[u.st]}"></i>${t("st")[u.st]}`;
  const KI={land:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 4v16"/>',nsa:'<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-6h6v6"/>',beds:'<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M7 9V6h10v3"/>',face:'<circle cx="12" cy="12" r="9"/><path d="m14.5 9.5-5 1.5-1.5 5 5-1.5z"/>'};
  $("#cKf").innerHTML=[[fL(u.area),t("land"),t("m2")],[nsaS(u,1),t("nsa"),t("m2")],[bedS(u),t("beds"),""],[u.face?FACE[u.face][ar?1:0]:"—",t("face"),""]].map(k=>`<div><b>${/^[\d.,×+ ()]+$/.test(String(k[0]))?`<span class="num" dir="ltr">${k[0]}</span>`:k[0]}${k[2]?`<small>${k[2]}</small>`:""}</b><span>${k[1]}</span></div>`).join("");
  const more=[];let TOT=[];if(u.half){const pr=pairOf(u)[0];TOT=V[u.ty].duplex?(ar?[`إجمالي الدوبلكس <span class="num">${fA(u.nsa*2)}</span> م² <bdi dir="ltr">(2 × ${fA(u.nsa)})</bdi>`,`مساحة القطعة <span class="num">${fL(u.parea)}</span> م² لفيلتين`]:[`Duplex total <span class="num">${fA(u.nsa*2)}</span> m² (2 × ${fA(u.nsa)})`,`Plot <span class="num">${fL(u.parea)}</span> m² for 2 villas`]):(ar?[`مساحة القطعة <span class="num">${fL(u.parea)}</span> م² لفيلتين: ${V[u.ty][lang]} و${pr?V[pr.ty][lang]:""}`]:[`Plot <span class="num">${fL(u.parea)}</span> m² for 2 villas: ${V[u.ty][lang]} and ${pr?V[pr.ty][lang]:""}`])}if(mob())more.push(t("dist")(ZN[u.z][ar?1:0]));if(u.front)more.push(`${t("front")} <span class="num">${fA(u.front)}</span> ${t("m")}`);if(u.side)more.push(`${t("side")} <span class="num">${fA(u.side)}</span> ${t("m")}`);else if(u.corner)more.push(t("corner"));const k1=more.length;more.push(t("park")(`<span class="num">${u.park}</span>`));if(u.land)more.push(t("special"));
  {const g=L=>L.length?`<div>${L.map(x=>`<span>${x}</span>`).join("")}</div>`:"";$("#cMore").innerHTML=TOT.map(x=>`<div class="tot"><span>${x}</span></div>`).join("")+g(more.slice(0,k1))+g(more.slice(k1))}
  {const nb=$("#cNear");if(nb){const L=u.nr?NK.map(k=>[k,u.nr[k]]).filter(x=>x[1]<=400).sort((a,b)=>a[1]-b[1]).slice(0,3):[];nb.innerHTML=L.length?`<b>${t("nearT")}</b><div>`+L.map(([k,d])=>`<span><i><svg viewBox="0 0 24 24" class="ai">${AMI[k]}</svg>${T[lang].am[k]}</i><em>${d<=10?t("nextTo"):`<span class="num">${fmt(Math.round(d/5)*5||5)}</span> ${t("m")}`}</em></span>`).join("")+"</div>":"";nb.hidden=!L.length}}
  {const sb=$("#cSim");if(sb){const S=u.st==="s"?simOf(u):[];sb.innerHTML=S.length?`<b>${t("simT")}</b><div>`+S.map(([x,d])=>`<button data-go="${x.n}"><span class="num">${x.n}</span><small><span class="num">${fmt(Math.round(d/5)*5)}</span> ${t("m")}</small></button>`).join("")+"</div>":"";sb.hidden=!S.length}}
  const tb=$("#cTour");if(v.tour){tb.href=`${v.tour}?plot=${u.n}&lang=${lang}`;tb.dataset.tour=u.ty;tb.dataset.plot=u.n;tb.removeAttribute("target");tb.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13.2 21V3.2h7.3V21"/><path d="M13.2 3.2l4.2 1.7v14.6l-4.2 1.5" fill="currentColor" fill-opacity=".18"/><path d="M11 21h11"/><circle cx="7" cy="4.8" r="1.6"/><path d="M6.9 7.3 5.6 12.6l2.7 2.6.8 5.3"/><path d="M5.7 12.4 3.4 20.4"/><path d="M6.4 8.9l3 1.9 2.4-1.3"/><path d="M6.5 9.2 4 11.4"/></svg><span>${t("step")}</span>`;tb.removeAttribute("aria-disabled")}else{delete tb.dataset.tour;tb.removeAttribute("href");tb.textContent=t("soon");tb.setAttribute("aria-disabled","true")}
  {const t2=$("#cTour2");t2&&t2.remove();tb.parentNode.classList.remove("two")}
  $("#cReg").textContent=u.st==="s"?t("regSim"):t("register");$("#cReg").disabled=false;$("#cReg").classList.toggle("sim",u.st==="s");cmpBtn(u);$("#cSave").setAttribute("aria-pressed",saved.includes(u.n))}
$("#cClose").onclick=deselect;
$("#cSave").onclick=()=>{const n=sel,i=saved.indexOf(n);window.track&&track(i<0?"villa_save":"villa_unsave",{plot:n});i<0?saved.push(n):saved.splice(i,1);try{localStorage.setItem("anara-saved",JSON.stringify(saved))}catch(e){}$("#cSave").setAttribute("aria-pressed",saved.includes(n));svN();layerDirty=1;frame()};
function svN(){layerDirty=1;$("#svN").textContent=saved.length||""}
$("#cShare").onclick=()=>{window.track&&track("share",{plot:sel,content_type:"villa"});const u=byN[sel],v=V[u.ty],ar=lang==="ar";const url=`${location.origin}${location.pathname}?plot=${u.n}&view=${VW}&lang=${lang}`;const title=`${t("villaN")(v[lang])} · ${t("plotN")(u.n)}`;
  const text=`${title}\n${u.st!=="s"&&u.price?fmt(u.price)+" "+t("sar")+" · ":""}${fL(u.area)} ${t("m2")} · ${bedS(u)} ${t("beds")}`;AnaraShare({url,title,text,img:`img/${v.img}.webp`})};
function cmpBtn(u){const on=cmp.includes(u.n);$("#cCmp").textContent=on?t("cmpOn"):t("cmpAdd");$("#cCmp").setAttribute("aria-pressed",on);$("#cCmp").style.background=on?"#ffffff24":""}
let picking=0;
$("#cCmp").onclick=()=>{const n=sel,i=cmp.indexOf(n);if(i>=0){cmp.splice(i,1);cmpBtn(byN[n]);trayDraw();return}if(cmp.length>=3){toast(t("cmpMax"));return}cmp.push(n);trayDraw();
  if(cmp.length===1){picking=1;deselect();hint(t("cmpPick"))}else{deselect();openCmp()}};
function hint(s){const h=$("#hint");if(!s){h.classList.remove("on");return}h.querySelector("span").textContent=s;h.classList.add("on")}
$("#hintX").onclick=()=>{picking=0;cmp=[];trayDraw();hint(null)};
function trayDraw(){$("#tray").classList.toggle("on",cmp.length>0);$("#trayC").innerHTML=cmp.map(n=>`<span class="c"><span class="num">${n}</span><button data-rm="${n}" aria-label="${t("remove")}"><svg class="i" viewBox="0 0 24 24" style="width:13px;height:13px"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`).join("");$("#trayGo").disabled=cmp.length<2}
$("#trayC").addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(!b)return;cmp=cmp.filter(n=>n!==K(b.dataset.rm));trayDraw();if(sel)cmpBtn(byN[sel])});
$("#trayGo").addEventListener("click",()=>openCmp());
function openCmp(){hint(null);picking=0;if(cmp.length<2){toast(t("cmpMin"));return}window.track&&track("compare_open",{plots:cmp.join(","),count:cmp.length});const L=cmp.map(n=>byN[n]),ar=lang==="ar";
  const best=(f,hi)=>{const v=L.map(f).filter(x=>x!=null&&x!==0);if(v.length<2)return()=>false;const b=hi?Math.max(...v):Math.min(...v);return u=>f(u)===b};
  const row=(h,f,b)=>`<tr><th>${h}</th>${L.map(u=>`<td class="${b&&b(u)?"best":""}">${f(u)}</td>`).join("")}</tr>`;
  modal(t("cmpT"),`<table class="cmpT"><thead><tr><th></th>${L.map(u=>`<td><small>${t("plotN")(`<span class="num">${u.n}</span>`)}</small>${t("villaN")(V[u.ty][lang])}</td>`).join("")}</tr></thead><tbody>
  ${row(t("status"),u=>`<span class="pill" style="background:#ffffff12"><i style="background:${ST[u.st]}"></i>${t("st")[u.st]}</span>`)}
  ${row(t("price"),u=>u.st==="s"?"—":u.price?`<span class="num">${fmt(u.price)}</span> ${t("sar")}`:t("onReq"),best(u=>u.st==="s"?null:u.price,false))}
  ${row(t("area"),u=>`<span class="num">${fL(u.area)}</span> ${t("m2")}`,best(u=>u.area,true))}${row(t("nsaL"),u=>`<span class="num" dir="ltr">${nsaS(u,0)}</span> ${t("m2")}`,best(u=>u.nsa,true))}
  ${row(t("bedsL"),u=>`<span class="num">${bedS(u)}</span>`)}${row(t("parking"),u=>`<span class="num">${u.park}</span>`)}
  ${row(t("faceL"),u=>u.face?FACE[u.face][ar?1:0]:"—")}${row(t("front"),u=>u.front?`<span class="num">${fA(u.front)}</span> ${t("m")}`:"—")}${row(t("side"),u=>u.side?`<span class="num">${fA(u.side)}</span> ${t("m")}`:"—")}
  ${row(t("landS"),u=>u.land?t("special"):t("standard"))}${row(t("zone"),u=>ZN[u.z][ar?1:0])}
  ${row("",u=>`<button class="btn line" style="height:36px;font-size:13px" data-go="${u.n}">${t("open")}</button>`)}</tbody></table>`)}

$("#svOpen").onclick=()=>(barShut(),fp(false),modal(t("savedT"),saved.filter(n=>byN[n]).length?`<div class="svl">${saved.filter(n=>byN[n]).map(n=>{const u=byN[n];return `<div class="it"><button class="go" data-go="${n}"><img src="img/${V[u.ty].img}.webp" alt=""><span>${t("villaN")(V[u.ty][lang])}<small>${t("plotN")(`<span class="num">${n}</span>`)} · ${t("st")[u.st]}${u.price&&u.st!=="s"?` · <span class="num">${fmt(u.price)}</span> ${t("sar")}`:""}</small></span></button><button class="ib" data-uns="${n}" aria-label="${t("remove")}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`}).join("")}</div><div class="svf"><button type="button" class="btn gold" id="svSh"><svg class="i" viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>${t("svShare")}</button></div>`:`<p class="empty">${t("savedE")}</p>`));
function svLine(u){return `${t("villaN")(V[u.ty][lang])} · ${t("plotN")(u.n)}${u.st!=="s"&&u.price?" · "+fmt(u.price)+" "+t("sar"):" · "+t("st")[u.st]}`}
function shareList(){const l=saved.filter(n=>byN[n]);if(!l.length)return;window.track&&track("share",{content_type:"shortlist",plot:l.length});const url=`${location.origin}${location.pathname}?list=${l.join(".")}&lang=${lang}`;
 AnaraShare({url,title:t("shHead"),text:t("shHead")+"\n"+l.map(n=>"• "+svLine(byN[n])).join("\n"),img:`img/${V[byN[l[0]].ty].img}.webp`})}
function showList(ls){window.track&&track("shortlist_open",{plot:ls.length});const all=ls.every(n=>saved.includes(n));
 modal(t("shT"),`<p class="sub" style="margin:0 0 12px;color:var(--ink-2);font-size:14px;line-height:1.6">${t("shSub")(ls.length)}</p><div class="svl">${ls.map(n=>{const u=byN[n];return `<div class="it"><button class="go" data-go="${n}"><img src="img/${V[u.ty].img}.webp" alt=""><span>${t("villaN")(V[u.ty][lang])}<small>${t("plotN")(`<span class="num">${n}</span>`)} · ${t("st")[u.st]}${u.price&&u.st!=="s"?` · <span class="num">${fmt(u.price)}</span> ${t("sar")}`:""}</small></span></button></div>`}).join("")}</div><div class="svf"><button type="button" class="btn gold" id="shSv"${all?" disabled":""}>${all?t("shSaved"):t("shSave")}</button>${ls.length>1&&ls.length<=3?`<button type="button" class="btn line" id="shCmp">${t("shCmp")}</button>`:""}</div>`);
 $("#shSv").onclick=e=>{e.stopPropagation();ls.forEach(n=>{if(!saved.includes(n))saved.push(n)});try{localStorage.setItem("anara-saved",JSON.stringify(saved))}catch(x){}svN();frame();const b=$("#shSv");b.textContent=t("shSaved");b.disabled=true;window.track&&track("villa_save",{plot:ls.join(","),from:"shortlist"})};
 const c=$("#shCmp");if(c)c.onclick=e=>{e.stopPropagation();modalOff();cmp.length=0;ls.forEach(n=>cmp.push(n));trayDraw();setTimeout(openCmp,250)};
 try{const xs=ls.map(n=>byN[n]).filter(u=>u.bb);if(xs.length)go(fitBox(bbox(xs),.8),1100)}catch(x){}}
window.__showList=showList;
$("#cReg").onclick=()=>{const u=byN[sel];let pref=0;window.track&&track("lead_form_open",{plot:u.n,villa_type:V[u.ty]&&V[u.ty].en||u.ty,status:u.st});
  const sold=u.st==="s";modal(sold?t("regSim"):t("regT"),`<div class="rgf"><p class="sub">${sold?t("rSimT"):t("rText")}</p><p class="pl">${t("villaN")(V[u.ty][lang])} · ${t("plotN")(`<span class="num">${u.n}</span>`)}${sold?" · "+t("st").s:""}</p><label>${t("rName")}<input id="rN" autocomplete="name"></label><label>${t("rPhone")}<input id="rP" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx" dir="ltr"></label>
  <div class="seg" id="rPf">${t("rPrefs").map((p,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}">${p}</button>`).join("")}</div><p class="err" id="rE" hidden>${t("rErr")}</p>
  <div class="row"><button type="button" class="go" id="rWa">${t("rReg")}</button><button type="button" class="cl" id="rCl">${t("close")}</button></div><a class="call" href="tel:${TEL}">${t("rCall")} · <span class="num">${TEL}</span></a></div>`,"rg");
  $("#rCl").onclick=modalOff;
  $("#rPf").onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;pref=+b.dataset.i;$$("#rPf button").forEach(c=>c.setAttribute("aria-pressed",c===b))};
  $("#rWa").onclick=()=>{const n=$("#rN").value.trim(),p=$("#rP").value.replace(/\D/g,"");if(n.length<2||p.length<9){$("#rE").hidden=false;window.hap&&hap("edge");window.track&&track("lead_form_error",{plot:u.n});return}window.track&&track("generate_lead",{similar_request:sold,plot:u.n,villa_type:V[u.ty]&&V[u.ty].en||u.ty,preference:["visit","callback"][pref],channel:"whatsapp",value:u.price||0,currency:"SAR"});const wa="https://wa.me/"+(window.SALES_WA||"")+"?text="+encodeURIComponent(`${(sold?t("rSimMsg"):t("rMsg"))(n,t("villaN")(V[u.ty][lang]),u.n)}${sold&&simOf(u).length?" "+t("simMsg")+": "+simOf(u).map(x=>x[0].n).join("، ")+".":""} ${t("rPrefs")[pref]}. ${t("rPhone")}: ${p}`);window.open(wa,"_blank","noopener");window.hap&&hap("ok");
   $("#mB").innerHTML=`<div class="rgf rgok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.6 2.6L16 9.6"/></svg><h4>${t("rThx")}</h4><p class="sub">${t("rThx2")}</p><p class="pl">${t("villaN")(V[u.ty][lang])} · ${t("plotN")(`<span class="num">${u.n}</span>`)}</p><div class="row"><a class="go" href="${wa}" target="_blank" rel="noopener">${t("rWaAgain")}</a><button type="button" class="cl" id="rCl2">${t("close")}</button></div></div>`;$("#rCl2").onclick=modalOff}};
function modal(title,html,cls){$("#mT").textContent=title;$("#mB").innerHTML=html;$("#modal").className=cls||"";$("#modal").classList.add("on")}
const modalOff=()=>$("#modal").classList.remove("on");
$("#mX").onclick=modalOff;
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal"){modalOff();return}if(e.target.closest("#svSh")){shareList();return}const g=e.target.closest("[data-go]");if(g){modalOff();select(K(g.dataset.go));return}
  const r=e.target.closest("[data-uns]");if(r){saved=saved.filter(n=>n!==K(r.dataset.uns));try{localStorage.setItem("anara-saved",JSON.stringify(saved))}catch(e){}svN();frame();$("#svOpen").click();if(sel)$("#cSave").setAttribute("aria-pressed",saved.includes(sel))}});
const sIn=$("#sIn"),sug=$("#sug");
const digits=v=>v.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g,"");
function sugDraw(){const q=digits(sIn.value);if(!q){sug.classList.remove("on");return}
  let L=U.filter(u=>String(u.n).startsWith(q));if(L.length<8)L=L.concat(U.filter(u=>!String(u.n).startsWith(q)&&String(u.n).includes(q)));
  let head=t("sugg");if(!L.length){const n=+q;L=[...U].sort((a,b)=>Math.abs(a.pl-n)-Math.abs(b.pl-n)).slice(0,8).sort(keyCmp);head=t("range")(L[0].n,L[L.length-1].n)}
  const o={a:0,r:1,s:2};L=L.slice(0,8);
  sug.innerHTML=`<div class="sh">${head}</div>`+L.map(u=>`<button type="button" data-go="${u.n}"><i style="background:${ST[u.st]}"></i><b class="num">${u.n}</b><span>${V[u.ty][lang]} · ${t("st")[u.st]}</span><small class="num">${u.price&&u.st!=="s"?sM(u.price):""}</small></button>`).join("");sug.classList.add("on")}
sIn.addEventListener("input",sugDraw);sIn.addEventListener("focus",sugDraw);sIn.addEventListener("blur",()=>setTimeout(()=>sug.classList.remove("on"),180));
sug.addEventListener("pointerdown",e=>{const b=e.target.closest("[data-go]");if(b){e.preventDefault();sIn.value="";sug.classList.remove("on");sIn.blur();select(K(b.dataset.go))}});
$("#sForm").onsubmit=e=>{e.preventDefault();const raw=$("#sIn").value;if(!digits(raw))return;const n=K(raw.replace(/[^\d٠-٩LRADlrad-]/g,""));$("#sIn").blur();window.track&&track("search",{search_term:String(n),found:!!byN[n]});if(byN[n]){select(n,{from:"search"});$("#sIn").value=""}else toast(t("notFound")(n))};
const ctr=()=>{const {w,h}=vp();return[w/2,h/2]};
$("#fsB").onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||(()=>{})).call(document.documentElement)};document.addEventListener("fullscreenchange",()=>{setTimeout(()=>{setMin();frame()},120)});
$("#zIn").onclick=()=>zoomAt(1.6,...ctr(),350);$("#zOut").onclick=()=>zoomAt(1/1.6,...ctr(),350);$("#zFit").onclick=()=>{deselect();fitSite(900)};
addEventListener("keydown",e=>{if(e.target.matches("input"))return;if(e.key==="Escape"){if($("#modal").classList.contains("on"))modalOff();else if(sel)deselect();else fp(false)}
  if(e.key==="+"||e.key==="=")zoomAt(1.4,...ctr(),250);if(e.key==="-")zoomAt(1/1.4,...ctr(),250);if(e.key==="0")fitSite(700)});
let tmo;function toast(s){const el=$("#toast");el.textContent=s;el.classList.add("on");clearTimeout(tmo);tmo=setTimeout(()=>el.classList.remove("on"),2200)}
/* swipe the card down on phones */
(()=>{let y0=null;card.addEventListener("touchstart",e=>{y0=e.touches[0].clientY},{passive:true});card.addEventListener("touchend",e=>{if(y0!==null&&mob()&&e.changedTouches[0].clientY-y0>70)deselect();y0=null},{passive:true})})();

/* views */
async function loadView(k){if(!SH[k])SH[k]=await (await fetch(`mp/s2_${k}.json?v=id58`)).json();return SH[k]}
async function setView(k){if(k===VW&&S)return;if(S&&window.track)track("view_change",{view:k});const prev=VW;VW=k;try{vbDraw()}catch(_){}$$("#views .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===k));
  const s2=await loadView(k);
  // crossfade: the new base fades in over the old one, never a black frame
  const b1=$("#base"),b2=$("#base2");b2.style.opacity=0;await new Promise(r=>{b2.onload=r;b2.onerror=r;b2.src=`mp/${k}/${NP()}b.webp`});
  b2.style.opacity=1;S=s2;paths();$("#tiles").innerHTML="";TL={};U.forEach(u=>{u.on=match(u)});pinsBuild();{const rp=()=>{layerDirty=1;crisp=0;lastV="";need=1;frame()};rp();setTimeout(rp,450);setTimeout(rp,1200)}C&&C.setNorth(S.north);flashTags();
  if(sel&&byN[sel].p)select(sel,{fast:1});else fitSite(prev?700:0);frame();
  setTimeout(()=>{b1.src=b2.src;b1.onload=()=>{b2.style.opacity=0;lastV="";frame()}},520);try{sessionStorage.setItem("anara-view",k)}catch(e){}}
let C=null;

const VICO='<svg viewBox="0 0 24 24"><path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/></svg>',ZICO='<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>',CV='<svg class="cv" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg>',OK_='<svg class="ok" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>';
function ddMake(id,onPick){let b=$("#"+id+"Btn"),m=$("#"+id+"Menu");if(b)return[b,m];
 b=document.createElement("button");b.id=id+"Btn";b.className="ddb glass dark";b.setAttribute("aria-haspopup","true");const h=$(".hdr"),prev=h&&(h.querySelector(".ddb:last-of-type")||h.querySelector(".home"));if(prev)prev.after(b);else document.body.appendChild(b);
 m=document.createElement("div");m.id=id+"Menu";m.className="ddm glass dark";m.setAttribute("role","menu");document.body.appendChild(m);
 b.addEventListener("click",e=>{e.stopPropagation();m.querySelectorAll("img[data-src]").forEach(i=>{i.src=i.dataset.src;i.removeAttribute("data-src")});const on=!m.classList.contains("on");$$(".ddm.on").forEach(x=>x.classList.remove("on"));$$(".ddb").forEach(x=>x.setAttribute("aria-expanded","false"));if(on){try{if(sel)deselect()}catch(_){}const r=b.getBoundingClientRect(),w=m.offsetWidth||260,rtl=document.documentElement.dir==="rtl";const want=rtl?r.right-w:r.left;m.style.top=(r.bottom+8)+"px";m.style.right="auto";m.style.left=Math.max(8,Math.min(innerWidth-w-8,want))+"px";m.classList.add("on");b.setAttribute("aria-expanded","true")}});
 m.addEventListener("click",e=>{const x=e.target.closest("[data-k]");if(!x)return;m.classList.remove("on");b.setAttribute("aria-expanded","false");onPick(x.dataset.k)});
 document.addEventListener("pointerdown",e=>{if(!e.target.closest(".ddm,.ddb")){m.classList.remove("on");b.setAttribute("aria-expanded","false")}});return[b,m]}
function flyDraw(){let f=$("#flyB");if(!f){f=document.createElement("button");f.id="flyB";f.className="glass dark";f.onclick=()=>{if(!window.Pano)return;Pano.open(Pano.PTS[0].id,{map:1})};document.body.appendChild(f)}
 const ar=lang==="ar";f.innerHTML=`<svg viewBox="0 0 24 24"><path d="M2.5 14.5 9 12l3-7 1.8.5-.9 5.6 5.6-2.1 1.7-2.4 1.3.4-.7 3.4.7 3.4-1.3.4-1.7-2.4-5.6-2.1.9 5.6-1.8.5-3-7z" transform="rotate(-30 12 12)"/></svg><span>${ar?"جولة جوية 360°":"Flyover 360°"}</span>`;f.setAttribute("aria-label",ar?"جولة جوية":"Flyover")}
function vbDraw(){try{flyDraw()}catch(_){}const D=T[lang],ar=lang==="ar";
 const [b,m]=ddMake("v",k=>setView(k).then(vbDraw));const cur=D.views.find(v=>v[1]===VW)||D.views[0];
 b.innerHTML=`<span class="dl">${ar?"زاوية العرض":"View"}</span>${CV}`;b.title=cur[0];b.setAttribute("aria-label",(ar?"تغيير زاوية العرض: ":"Change view: ")+cur[0]);
 m.innerHTML=`<div class="mh">${ar?"زاوية العرض":"View"}</div>`+D.views.map(v=>`<button data-k="${v[1]}" role="menuitemradio" aria-checked="${v[1]===VW}"><img data-src="mp/${v[1]}/p.webp" alt=""><span>${v[0]}</span>${v[1]===VW?OK_:""}</button>`).join("");
 const [zb,zm]=ddMake("z",k=>{goZone(k);setTimeout(vbDraw,50)});const zs=[["",t("all"),"all"],["NW",ZN.NW[ar?1:0],"NW"],["SE",ZN.SE[ar?1:0],"SE"]],zc=zs.find(z=>z[0]===(F.zn||""));
 zb.innerHTML=`<span class="dl">${zc[0]?zc[1]:(ar?"المنطقة":"Zone")}</span>${CV}`;zb.title=zc[0]?zc[1]:(ar?"المنطقة":"Zone");zb.setAttribute("aria-label",(ar?"المنطقة: ":"Zone: ")+(zc[0]?zc[1]:(ar?"المخطط العام":"Whole community")));zb.classList.toggle("act",!!zc[0]);
 zm.innerHTML=`<div class="mh">${ar?"المنطقة":"Zone"}</div>`+zs.map(z=>`<button data-k="${z[0]}" role="menuitemradio" aria-checked="${z[0]===(F.zn||"")}"><img data-src="img/zone_${z[2]}.webp?v=2" alt=""><span>${z[0]?z[1]:(ar?"المخطط العام":"Whole community")}</span>${z[0]===(F.zn||"")?OK_:""}</button>`).join("")}
function render(){const D=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.title=D.title;
  $$("[data-t]").forEach(e=>{const v=D[e.dataset.t];if(typeof v==="string")e.textContent=v});$("#sIn").placeholder=D.search;$("#sIn").setAttribute("aria-label",D.search);
  $("#views").innerHTML=D.views.map(v=>`<button class="chip" data-v="${v[1]}" aria-pressed="${v[1]===VW}">${v[0]}</button>`).join("");vbDraw();
  $("#fOpen").setAttribute("aria-label",t("filters"));$("#svOpen").setAttribute("aria-label",t("saved"));$$(".lang .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));$$(".hdr .home").forEach(a=>a.href="./?lang="+lang);
  $$("[data-href]").forEach(a=>{const k=a.dataset.href;a.href=k==="home"?`./?lang=${lang}`:k==="loc"?`location.html?lang=${lang}`:k==="tourA"?`${TOUR_A}?lang=${lang}`:a.href});
  if(U.length){barDraw();chips();ranges();applyF();if(S)pinsBuild();if(sel)cardFill(byN[sel]);trayDraw()}C&&C.redraw();frame()}
$("#views").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)setView(b.dataset.v)});
$$(".lang .chip").forEach(b=>b.onclick=()=>{if(lang===b.dataset.l)return;lang=b.dataset.l;try{localStorage.setItem("anara-lang",lang)}catch(e){}render()});
addEventListener("resize",()=>{setMin();frame()});

/* boot */
(async()=>{render();const bar=$("#boot .bar i");bar.style.width="30%";
  const q=new URLSearchParams(location.search);let v0=q.get("view")||(()=>{try{return sessionStorage.getItem("anara-view")}catch(e){}})()||"01";if(!["01","02","03","04"].includes(v0))v0="01";
  {const pre=new Image();pre.src=`mp/${v0}/${NP()}b.webp`;window.__preBase=pre}const nearP=fetch("mp/near.json?v=2").then(r=>r.json()).catch(()=>null);const [ud]=await Promise.all([fetch("mp/units.json?v=u900").then(r=>r.json()),loadView(v0)]);const nd=null;bar.style.width="70%";
  U=ud.u.map(a=>({n:a[15]!=null&&a[15]!==""?a[15]:a[0],pl:a[0],ty:a[1],st:a[2],z:a[3],area:a[4],nsa:a[5],price:a[6],park:a[7],land:a[8],corner:a[9],block:a[10],face:a[11],front:a[13],side:a[14],code:a[16]||"",parea:a[17]||a[4],half:a[18]||"",on:1}));if(window.ANARA_PRICES===false)U.forEach(u=>u.price=0);document.body.classList.toggle("noprice",window.ANARA_PRICES===false);U.forEach(u=>{byN[u.n]=u;if(u.half)(SPL[u.pl]=SPL[u.pl]||[]).push(u.n)});saved=[...new Set(saved.map(K).filter(n=>byN[n]))];nearP.then(nd=>{if(!nd)return;U.forEach(u=>{const r=nd.n[u.pl];if(r){u.nr={};nd.k.forEach((k,i)=>u.nr[k]=r[i]);u.xy=nd.p[u.pl]}});if(F.nr.size)applyF();if(sel&&byN[sel])cardFill(byN[sel])});
  const pr0=U.filter(u=>u.price).map(u=>u.price),pr=pr0.length?pr0:[0],ar=U.map(u=>u.area);LIM.pr=[Math.floor(Math.min(...pr)/1e4)*1e4,Math.ceil(Math.max(...pr)/1e4)*1e4];LIM.ar=[Math.floor(Math.min(...ar)),Math.ceil(Math.max(...ar))];F.pr=[...LIM.pr];F.ar=[...LIM.ar];
  try{const s=JSON.parse(sessionStorage.getItem("anara-f")||"null");if(s){F.st=new Set(s.st);F.ty=new Set(s.ty);F.zn=s.zn;F.pr=s.pr;F.ar=s.ar;F.fc=new Set(s.fc);F.sw=new Set(s.sw||[]);F.nr=new Set(s.nr||[]);F.corner=s.corner;F.land=s.land;F.park=s.park}}catch(e){}
  {const fx=q.get("f");if(fx)fDec(fx)}
  C=Compass($("#cmp"),{lang:()=>lang,onMode:()=>{frame();crisp=0}});
  setMin();render();VW="";await setView(v0);svN();
  bar.style.width="100%";requestAnimationFrame(loop);
  /* first visit: one gentle hint on how to start */
  setTimeout(()=>{let seen=0;try{seen=localStorage.getItem("anara-tip1")}catch(e){}if(seen||sel||q.get("plot")||q.get("list")||window.__guideOn)return;const tp=document.createElement("div");tp.id="tip";tp.className="glass dark";tp.setAttribute("role","status");
   tp.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.5 16a1.5 1.5 0 0 1 2.2-2l2.3 2.2V11"/></svg><span>${lang==="ar"?(mob()?"اضغط على أي فيلا لعرض تفاصيلها":"اضغط على أي فيلا لعرض تفاصيلها"):(mob()?"Tap any villa to see its details":"Click any villa to see its details")}</span>`;
   document.body.appendChild(tp);requestAnimationFrame(()=>tp.classList.add("on"));const bye=()=>{tp.classList.remove("on");setTimeout(()=>tp.remove(),500);try{localStorage.setItem("anara-tip1","1")}catch(e){}document.removeEventListener("pointerdown",bye,true)};
   document.addEventListener("pointerdown",bye,true);setTimeout(bye,7000)},1600);
  setTimeout(()=>{$("#boot").classList.add("out");const pn=K(q.get("plot"));if(pn!=null&&byN[pn])setTimeout(()=>select(pn),500);else{const ls=[...new Set((q.get("list")||"").split(/[.,\s]+/).filter(Boolean).map(K))].filter(n=>byN[n]).slice(0,12);if(ls.length)setTimeout(()=>showList(ls),700)}},350)})();

/* phones: search collapses to an icon */
(function(){const f=$("#sForm"),i=$("#sIn");if(!f)return;f.addEventListener("click",e=>{if(!mob())return;if(!f.classList.contains("open")){e.preventDefault();f.classList.add("open");setTimeout(()=>i.focus(),50)}},true);
 i.addEventListener("blur",()=>{if(mob()&&!i.value)setTimeout(()=>f.classList.remove("open"),150)})})();

function goZone(k){hz=null;window.track&&track("zone_select",{zone:k||"all"});F.zn=k||"";try{vbDraw()}catch(_){}if(sel)deselect&&deselect();chips();applyF();if(k)go(fitBox(bbox(U.filter(u=>u.z===k&&u.p)),.9),1300);else{fitSite(1000);flashTags()}}

function mNZ(u){const z=F.zn;F.zn="";const r=match(u);F.zn=z;return r}

let zTags=1,zT=0,zF=0;function flashTags(force){zTags=1;zF=force?1:0;clearTimeout(zT);barDraw();frame();zT=setTimeout(()=>{zTags=0;zF=0;barDraw();frame()},3000)}

function fpPlace(){const f=$("#fp"),b=$("#fOpen").getBoundingClientRect(),bar=$("#bar").getBoundingClientRect(),W=innerWidth,w=340;let x=b.left+b.width/2-w/2;x=Math.max(16,Math.min(W-16-w,x));
 f.style.cssText=`inset-inline-start:auto;inset-inline-end:auto;left:${x}px;right:auto;top:auto;bottom:${innerHeight-bar.top+12}px;width:${w}px;max-height:${Math.min(620,bar.top-104)}px`;
 f.style.setProperty("--tx",(b.left+b.width/2-x)+"px")}
addEventListener("resize",()=>{if(!mob()&&!$("#fp").classList.contains("hide"))fpPlace()});
/* tap outside any open menu closes it; on phones that tap is used only to close (no villa gets picked through it) */
document.addEventListener("pointerdown",e=>{const T=e.target;let shut=0;
 const f=$("#fp");if(f&&!f.classList.contains("hide")&&!f.contains(T)&&!T.closest("#fOpen,#modal,#bar")){fp(false);shut=1}
 const sf=$("#sForm");if(sf&&sf.classList.contains("open")&&!T.closest(".search,#sForm,#sug")){$("#sIn").blur();$("#sug")&&$("#sug").classList.remove("on");if(mob())sf.classList.remove("open");shut=1}
 if(shut&&mob()&&T.closest("#map")){e.stopPropagation();e.preventDefault();window._swallow=1;setTimeout(()=>window._swallow=0,450)}},true);
document.addEventListener("click",e=>{if(window._swallow&&e.target.closest("#map")){e.stopPropagation();e.preventDefault()}},true);

function fEnc(){const o={st:[...F.st].join(""),ty:[...F.ty].join(""),zn:F.zn||"",pr:F.pr,ar:F.ar,fc:[...F.fc],sw:[...F.sw],nr:[...F.nr],c:+F.corner,l:+F.land,p:+F.park};return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/,"")}
function fDec(x){try{const o=JSON.parse(decodeURIComponent(escape(atob(x))));F.st=new Set(o.st.split(""));F.ty=new Set(o.ty.split(""));F.zn=o.zn||"";F.pr=o.pr;F.ar=o.ar;F.fc=new Set(o.fc||[]);F.sw=new Set(o.sw||[]);F.nr=new Set(o.nr||[]);F.corner=!!o.c;F.land=!!o.l;F.park=!!o.p;return 1}catch(e){return 0}}
function shareFilters(){const ar=lang==="ar";const m=VSUM(U.filter(u=>u.on)),av=VSUM(U.filter(u=>u.on&&u.st==="a"));const url=`${location.origin}${location.pathname}?f=${fEnc()}&view=${VW}&lang=${lang}`;
 const title=ar?`مختارات · ${m} فيلا`:`Selection · ${m} villas`;const text=ar?`${title} (${av} متاحة)`:`${title} (${av} available)`;AnaraShare({url,title,text,img:"img/hero2.webp"})}
$("#fShare").onclick=shareFilters;

(()=>{const R=document.documentElement.style,u=()=>{const b=$("#bar"),c=$("#ctrl"),t=$("#tray");if(b){const r=b.getBoundingClientRect();R.setProperty("--barT",Math.max(0,innerHeight-r.top)+"px")}if(c){R.setProperty("--ctrlW",c.getBoundingClientRect().width+"px")}if(t)R.setProperty("--trayH",t.offsetHeight+"px")};
if(window.ResizeObserver){const o=new ResizeObserver(u);["#bar","#ctrl","#tray"].forEach(q=>{const e=$(q);e&&o.observe(e)})}addEventListener("resize",u);addEventListener("orientationchange",()=>setTimeout(u,300));setTimeout(u,500);u()})();
$("#cSim")&&$("#cSim").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){window.track&&track("similar_click",{plot:+b.dataset.go,from_plot:sel});select(+b.dataset.go,{from:"similar"})}});

/* filter tabs + group headings */
(()=>{const f=$("#fp");if(!f)return;const set=k=>{f.dataset.tab=k;f.querySelectorAll(".ftabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===k));const bd=f.querySelector(".bd");if(bd)bd.scrollTop=0};
 f.querySelector(".ftabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b){set(b.dataset.tab);window.hap&&hap("tick")}});set("f");
 const L=()=>{const ar=lang==="ar";const tx={F:ar?"الفلاتر":"Filters",L:ar?"النتائج":"Results",b:window.ANARA_PRICES===false?(ar?"المساحة":"Size"):(ar?"الميزانية والمساحة":"Budget & size"),l:ar?"القرب من الخدمات":"Nearby",p:ar?"القطعة":"Plot"};
  f.querySelector(".lbF").textContent=tx.F;f.querySelector(".lbL").textContent=tx.L;f.querySelectorAll("[data-sh]").forEach(h=>h.textContent=tx[h.dataset.sh])};L();
 const r0=render;render=function(){r0.apply(this,arguments);L()}})();
