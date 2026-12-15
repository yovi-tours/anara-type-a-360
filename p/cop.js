/* Anara masterplan copilot (Yovi). Text only. Rule based: every fact comes from the plot data on this page
   or from the approved Assistant Standard. Sentences never quote prices, availability or unit counts (Standard, section 3)
   unless POL is switched on after the sales team approves the figures. */
(function(){
"use strict";
const POL={price:window.ANARA_PRICES!==false,status:true,counts:true};/* speak what the platform itself presents; a plot with no listed price goes to the sales team */
const shown=u=>!!(POL.price&&u&&u.price>0&&u.st!=="s");
const TELN="920028029";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const isAr=s=>/[؀-ۿ]/.test(s);
let L="ar";/* language of the current reply */
const tr=(ar,en)=>L==="ar"?ar:en;
const N=n=>new Intl.NumberFormat("en-US").format(n);

/* ---------- text normalisation ---------- */
const DIG="٠١٢٣٤٥٦٧٨٩",DIG2="۰۱۲۳۴۵۶۷۸۹";
function nz(s){return (" "+s+" ").toLowerCase()
 .replace(/[ً-ْـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
 .replace(/[٠-٩]/g,d=>DIG.indexOf(d)).replace(/[۰-۹]/g,d=>DIG2.indexOf(d)).replace(/٫/g,".").replace(/٬/g,",")
 .replace(/(\d),(?=\d{3})/g,"$1").replace(/(\d)\s*[-–—]\s*(?=\d)/g,"$1 الي ").replace(/م²|م٢|m²/g," م2 ")
 .replace(/(\d)\.(?=\d)/g,"$1§").replace(/[^\w؀-ۿ§\s]/g," ").replace(/§/g,".").replace(/_/g," ").replace(/\s+/g," ").trim()}
const PRE="(?:^| )(?:و|ف)?(?:ب|ل|لل|ك|ع)?(?:ال)?";
const _rx={};const rx=a=>_rx[a]||(_rx[a]=new RegExp(PRE+"(?:"+a+")(?= |$)"));
const has=(n,a)=>rx(a).test(n);

/* ---------- vocabulary ---------- */
const TY={A:"شروق|shurooq|shorouq|shuruq|shorooq|shrooq|type a",D:"ضي|ضيء|ضحي|dhai|dhay|dhuha|dai|type d",F:"فجر|fajr|fajer|type f|دوبلكس|duplex"};
const AM={mosque:"مسجد|مساجد|جامع|mosque|mosques|masjid",wadi:"وادي|ممشي الوادي|wadi|wadi walk",spine:"ممر الاخضر|ممر اخضر|حديقه|حدائق|حدايق|حديقه المشروع|منتزه|green spine|spine|park|parks|garden|gardens",hub:"مركز المجتمعي|مركز مجتمعي|مركز اجتماعي|community hub|community centre|community center|hub",retail:"تجاري|تجاريه|وجهه التجاريه|محلات|سوق|اسواق|retail|shops|shop|shopping|stores",club:"نادي|مسبح|club|clubhouse|pool"};
const UNIT="land|lands|فلل|فله|فيلا|فيلات|قطع|قطعه|قطعة|وحده|وحدات|بيت|بيوت|ارض|اراضي|villa|villas|plot|plots|unit|units|home|homes|house|houses";
const FIND="ابي|ابغي|ابغا|ودي|نبي|نبغي|دور|ادور|ندور|دورلي|ورني|وريني|ورينا|اعرض|اعرضلي|شوفلي|صف|صفي|صفلي|فلتر|فلترلي|اقترح|رشح|رشحلي|show|find|want|need|looking|filter|search|suggest|recommend|list|give";
const REFINE="^(?:و|بس|وبس|كمان|وكمان|ايضا|زود|only|also|and|plus|just) ";
const NEARW="قريب|قريبه|قرب|جنب|بجنب|بجانب|عند|حول|مقابل|يطل|تطل|near|close|next|beside|by|facing the|overlooking";
const DEIX="هذي|هذا|هذه|هاذي|ذي|هالقطعه|هالفيلا|نفسها|عليها|فيها|لها|this|it|this one|that one|selected|current";

/* ---------- numbers ---------- */
function money(n){/* every money mention with its position: [{v,i,e}] */
 n=n.replace(/(\d+(?:\.\d+)?) (و|and|الي|to|ل|لين) (\d+(?:\.\d+)?) ?(مليون|ملايين|million|mil|mn|m)(?= |$)/g,"$1 $4 $2 $3 $4");
 const out=[];const re=/(?:^| )(?:و|ب|ل)?(?:(\d+(?:\.\d+)?) ?(مليون|ملايين|million|mil|mn|m|الف|الاف|k|thousand)?|(مليونين|مليون|نص مليون|نصف مليون|half a million))(?: و ?(نص|نصف|ربع|(\d+) ?(?:الف|k)?))?(?= |$)/g;let m;
 while((m=re.exec(n))){let v=null;const u=m[2];
  if(m[3])v=m[3]==="مليونين"?2e6:/نص|half/.test(m[3])?5e5:1e6;
  else{const x=+m[1];if(u==="m"&&x>=50)continue;if(u&&/مليون|ملايين|million|mil|mn|^m$/.test(u))v=x*1e6;else if(u)v=x*1e3;else if(x>=1e5)v=x;else continue}
  if(m[4]){if(/نص|نصف/.test(m[4]))v+=5e5;else if(m[4]==="ربع")v+=2.5e5;else if(m[5])v+=(+m[5])*(+m[5]<1000?1e3:1)}
  out.push({v,i:m.index,e:m.index+m[0].length})}
 return out}
const MAXW="اقل|اصغر|ارخص|smaller|lower|cheaper|تحت|دون|يتجاوز|تتجاوز|اقصي|الي|الين|لين|لحد|لغايه|حدود|ميزانيتي|ميزانيه|ميزانيتنا|under|below|less|upto|up to|max|maximum|within|budget|not more";
const MINW="اكثر|اكبر|اوسع|larger|bigger|greater|wider|فوق|اعلي|تبدا|يبدا|ابتداء|above|over|more|min|minimum|least|starting|from";
function cmpOf(n,i){const b=n.slice(Math.max(0,i-26),i+1);const mx=b.search(new RegExp("(?:"+MAXW+")(?: من| than)? ?$")),mn=b.search(new RegExp("(?:"+MINW+")(?: من| than)? ?$"));return mx>=0?"max":mn>=0?"min":""}
function rangeOf(n,vals,ctxRe){/* vals: [{v,i,e}] */
 if(!vals.length)return null;
 if(vals.length>=2&&/بين|between|من .* (?:الي|ل|لين|حتي)|from .* to|الي/.test(n.slice(Math.max(0,vals[0].i-12),vals[1].e))){const a=vals[0].v,b=vals[1].v;return[Math.min(a,b),Math.max(a,b)]}
 const c=cmpOf(n,vals[0].i),v=vals[0].v;return c==="max"?[null,v]:c==="min"?[v,null]:[v,v]}

/* ---------- slots ---------- */
function dirs(n){const o=[];let s=n.replace(/(شمال|جنوب)[ء-ي]* ?(?:ال)?(شرق|غرب)[ء-ي]*/g,(m,a,b)=>{o.push((a==="شمال"?"N":"S")+(b==="شرق"?"E":"W"));return " "})
 .replace(/(north|south)[ -]?(east|west)(?:ern)?/g,(m,a,b)=>{o.push((a==="north"?"N":"S")+(b==="east"?"E":"W"));return " "}).replace(/(?:^| )(nw|ne|sw|se)(?= |$)/g,(m,a)=>{o.push(a.toUpperCase());return " "});
 s.replace(/(?:^| )(?:و)?(?:ال|لل|بال)?(شمال|جنوب|شرق|غرب)(?:ي|يه)?(?= |$)/g,(m,a)=>{o.push({شمال:"N",جنوب:"S",شرق:"E",غرب:"W"}[a])});
 s.replace(/(?:^| )(north|south|east|west)(?:ern)?(?= |$)/g,(m,a)=>{o.push(a[0].toUpperCase())});return o}
function slots(n0){const s={plots:[],ty:new Set(),st:new Set(),zn:"",fc:new Set(),pr:null,ar:null,sw:new Set(),nr:new Set(),corner:0,land:0,park:0,sup:"",supAm:"",amb:0,k:0};
 let n=n0.replace(/park avenue|بارك افينيو|نادي الفروسيه|equestrian club|riding club/g," ");
 (n.match(/(?:^| )(\d{4})(?: (l|r|a|d|left|right|يمين|يسار|اليمين|اليسار|شروق|ضي|shurooq|dhai))?(?= |$)/g)||[]).forEach(x=>{const m=x.trim().split(" "),h={left:"L",right:"R",يسار:"L",يمين:"R",اليسار:"L",اليمين:"R",شروق:"A",ضي:"D",shurooq:"A",dhai:"D"}[m[1]]||(m[1]||"").toUpperCase(),v=window.K?K(m[0]+(h?"-"+h:"")):+m[0];if(byN[v]&&!s.plots.includes(v))s.plots.push(v)});n=n.replace(/(\d{4}) (?:شروق|ضي|shurooq|dhai)(?= |$)/g,(m,p)=>SPL&&SPL[+p]?p:m);
 for(const k in TY)if(has(n,TY[k])){s.ty.add(k);s.k++}
 const b=n.match(/(?:^| )(?:ب|في |فيها )?(\d|اربع|خمس|four|five)ه? ?(?:غرف|غرفه|غرف نوم|bed|beds|bedroom|bedrooms)/);if(b&&!s.ty.size){const v=/4|اربع|four/.test(b[1])?4:/5|خمس|five/.test(b[1])?5:0;if(v===4){s.ty.add("D");s.k++;s.bedsF=1}if(v===5){s.ty.add("A");s.ty.add("F");s.k++;s.bedsF=1}}
 if(has(n,"متاح|متاحه|متاحات|متوفر|متوفره|فاضي|فاضيه|available|free|vacant")){s.st.add("a");s.k++}
 if(has(n,"محجوز|محجوزه|reserved|booked|on hold")){s.st.add("r");s.k++}
 if(has(n,"مباع|مباعه|مبيوع|مبيوعه|sold")){s.st.add("s");s.k++}
 const d=dirs(n);if(d.length){const z=/(?:^| )(?:ال|بال|لل|في ال)?(?:حي|حيي|منطقه|جهه|zone|district|area|quarter|side)(?= |$)/.test(n),f=has(n,"واجهه|واجهتها|واجهته|مدخل|مدخلها|مدخله|تفتح|يفتح|اتجاه|اتجاهها|تطل علي|facing|faces|face|entrance|entry|oriented|orientation");
  if(z&&!f){const k=d.find(x=>x==="NW"||x==="SE")||{N:"NW",W:"NW",S:"SE",E:"SE"}[d[0]];if(k){s.zn=k;s.k++}}else if(f||!d.every(x=>x==="NW"||x==="SE")){d.forEach(x=>s.fc.add(x));s.k++}else s.amb=d[0]}
 /* price and land area */
 const mv=money(n),areaCtx=/(?:^| )(?:متر|امتار|م2|م|sqm|sq m|m2|square|مساحه|المساحه|مساحتها|ارض|الارض|land|area)(?= |$)/.test(n);
 const priceCtx=mv.length&&(mv.some(x=>x.v>=1e5));if(priceCtx){s.pr=rangeOf(n,mv);s.k++}
 if(areaCtx){const av=[];const re=/(?:^| )(\d{3}(?:\.\d+)?)(?= |$)/g;let m;while((m=re.exec(n))){const v=+m[1];if(v>=150&&v<=950)av.push({v,i:m.index,e:m.index+m[0].length})}
  if(av.length){const r=rangeOf(n,av);s.ar=r[0]===r[1]?[Math.floor(r[0]*.95),Math.ceil(r[0]*1.05)]:r;s.k++}}
 {const ge=n.match(/(?:شارع|street|road)[ء-ي ]{0,14}?(\d{2}) ?(?:م|متر|m|meter|metre)? ?(?:او|و|or|and)? ?(?:اكبر|اوسع|اعرض|اكثر|فوق|more|wider|bigger|above|plus)(?= |$)/);if(ge){const w=+ge[1];["18","20","21"].filter(k=>(k==="21"?21:+k)>=w).forEach(k=>s.sw.add(k));s.k++;n=n.replace(ge[0]," شارع ")}}
 if(!s.sw.size){const sw=n.match(/(?:شارع|street|road)[ء-ي ]{0,14}?(\d{2})(?= |$)/)||n.match(/(?:^| )(\d{2}) ?(?:م|متر|m|meter|metre)? ?(?:wide |front |main )?(?:شارع|street|road)/);if(sw){const w=+sw[1];s.sw.add(w<=18?"18":w<=20?"20":"21");s.k++}else if(/شارع (?:عريض|واسع|وسيع|كبير)|wide street|wider street/.test(n)){s.sw.add("21");s.sw.add("20");s.k++;n=n.replace(/شارع (?:عريض|واسع|وسيع|كبير)/," ")}}
 for(const k in AM)if(has(n,AM[k])){s.nr.add(k);s.k++}
 if(has(n,"ركن|ركنيه|ركنيات|زاويه|زوايا|شارعين|واجهتين|corner|corners|two streets")){s.corner=1;s.k++}
 if(/تنسيق مميز|تنسيق خاص|special landscap|premium landscap/.test(n)){s.land=1;s.k++}
 if(/موقفين|موقفان|سيارتين|(?:2|two) (?:parking|cars|car)|double parking/.test(n)){s.park=1;s.k++}
 if(/ارخص|رخيص|رخيصه|اقتصادي|اقتصاديه|اقل سعر|اقل سعرا|cheap|cheapest|lowest price|least expensive|affordable/.test(n)&&!s.pr)s.sup="cheap";else if(/اغلي|اعلي سعر|most expensive|highest price/.test(n))s.sup="exp";
 else if(/اكبر|اوسع|كبيره|كبير|واسعه|واسع|largest|biggest|large|big|spacious/.test(n)&&!s.ar)s.sup="big";else if(/اصغر|smallest/.test(n)&&!s.ar)s.sup="small";else if(/اقرب|nearest|closest/.test(n)&&s.nr.size&&has(n,UNIT)){s.sup="near";s.supAm=[...s.nr][0]}
 return s}

/* ---------- facts ---------- */
const vName=(k)=>tr("فيلا "+V[k].ar,V[k].en+" villa");
const amName=k=>T[L].am[k];const AMT={mosque:"المسجد",spine:"الممر الأخضر",hub:"المركز المجتمعي",wadi:"ممشى الوادي",club:"النادي والمسبح",retail:"الوجهة التجارية"};const amThe=k=>L==="ar"?AMT[k]:"the "+T.en.am[k].toLowerCase();const amAny=k=>k==="mosque"?(L==="ar"?"مسجد":"a mosque"):amThe(k);const amNear=k=>k==="mosque"?(L==="ar"?"أقرب مسجد":"the nearest mosque"):amThe(k);const ZA={NW:"الشمالي الغربي",SE:"الجنوبي الشرقي"};const znN=k=>L==="ar"?ZA[k]:ZN[k][0];const r5=m=>Math.round(m/5)*5||5;const dist=m=>m<15?tr("على بعد خطوات منه","steps away from it"):tr(`حوالي ${r5(m)} م`,`about ${r5(m)} m`);
const faceN=f=>FACE[f]?FACE[f][L==="ar"?1:0]:"";
function nearList(u,max=3){if(!u.nr)return[];return Object.entries(u.nr).sort((a,b)=>a[1]-b[1]).slice(0,max)}
function plotFacts(u){const v=V[u.ty],pu=window.pairOf?pairOf(u)[0]:null,pair=null;
 const a=tr(`القطعة ${nD(u.n)}، ${vName(u.ty)}${pair?" و"+vName(pair):""} في الحي ${ZA[u.z]}${pu?`، وهي إحدى فيلتين على القطعة ${u.pl} (مساحتها ${fL(u.parea)} م²)`:""}. ${pu?"حصتها من الأرض":"مساحة الأرض"} ${fL(u.area)} م²، والمساحة البيعية ${nsaS(u,1)} م²، ${bedS(u)} غرف نوم${u.face?"، والمدخل من "+faceN(u.face):""}${u.front?" على شارع "+fA(u.front)+" م":""}.`,
  `Plot ${nD(u.n)} is a ${vName(u.ty)}${pair?" with a "+vName(pair):""} in the ${ZN[u.z][0]} district${pu?`, one of two villas on plot ${u.pl} (${fL(u.parea)} m²)`:""}. ${pu?"Land share":"Land area"} ${fL(u.area)} m², saleable area ${nsaS(u,1)} m², ${bedS(u)} bedrooms${u.face?", entrance facing "+faceN(u.face).toLowerCase():""}${u.front?" on "+(/^(?:8|11|18)\b/.test(String(fA(u.front)))?"an ":"a ")+fA(u.front)+" m street":""}.`);
 const nl=nearList(u);const b=nl.length?tr(" وأقرب شي لها: "+nl.map(([k,m])=>`${amName(k)} ${m<15?"على بعد خطوات":"حوالي "+r5(m)+" م"}`).join("، ")+".",` Closest to it: ${nl.map(([k,m])=>`${amName(k)} ${m<15?"steps away":"about "+r5(m)+" m"}`).join(", ")}.`):"";return a+b}
function fDesc(){const p=[];const ar=L==="ar";
 if(F.ty.size<3)p.push(tr("فلل ","")+[...F.ty].map(k=>V[k][L]).join(ar?" و":" and ")+tr(""," villas"));
 if(F.st.size<3)p.push([...F.st].map(k=>T[L].st[k]).join(ar?" و":" and "));
 if(F.zn)p.push(tr("الحي "+ZA[F.zn],ZN[F.zn][0]+" district"));
 if(F.fc.size)p.push(tr("المدخل ","facing ")+[...F.fc].map(faceN).join(ar?" أو ":" or "));
 if(F.pr[0]>LIM.pr[0]||F.pr[1]<LIM.pr[1])p.push(F.pr[0]>LIM.pr[0]&&F.pr[1]<LIM.pr[1]?tr(`السعر من ${N(F.pr[0])} إلى ${N(F.pr[1])} ر.س`,`price SAR ${N(F.pr[0])} to ${N(F.pr[1])}`):F.pr[1]<LIM.pr[1]?tr(`السعر حتى ${N(F.pr[1])} ر.س`,`price up to SAR ${N(F.pr[1])}`):tr(`السعر من ${N(F.pr[0])} ر.س`,`price from SAR ${N(F.pr[0])}`));
 if(F.ar[0]>LIM.ar[0]||F.ar[1]<LIM.ar[1])p.push(F.ar[0]>LIM.ar[0]&&F.ar[1]<LIM.ar[1]?tr(`مساحة الأرض من ${N(F.ar[0])} إلى ${N(F.ar[1])} م²`,`land area ${N(F.ar[0])} to ${N(F.ar[1])} m²`):F.ar[1]<LIM.ar[1]?tr(`مساحة الأرض حتى ${N(F.ar[1])} م²`,`land area up to ${N(F.ar[1])} m²`):tr(`مساحة الأرض من ${N(F.ar[0])} م²`,`land area from ${N(F.ar[0])} m²`));
 if(F.sw.size)p.push(tr("الشارع الأمامي ","street ")+[...F.sw].map(k=>k==="21"?tr("أعرض من 20 م","wider than 20 m"):k+tr(" م"," m")).join(ar?" أو ":" or "));
 if(F.nr.size)p.push(tr("قرب ","near ")+[...F.nr].map(amAny).join(ar?" و":" and "));
 if(F.corner)p.push(tr("ركنية","corner"));if(F.land)p.push(tr("تنسيق مميز","special landscaping"));if(F.park)p.push(tr("موقفان أو أكثر","two or more parking spaces"));
 return p.join(ar?"، ":", ")}
function fReset(){F.st=new Set(["a","r","s"]);F.ty=new Set(["A","D","F"]);F.zn="";F.pr=[...LIM.pr];F.ar=[...LIM.ar];F.fc=new Set();F.sw=new Set();F.nr=new Set();F.corner=0;F.land=0;F.park=0}
function fApply(){try{vbDraw()}catch(e){}try{barDraw()}catch(e){}chips();ranges();applyF();try{sessionStorage.setItem("anara-f",JSON.stringify({st:[...F.st],ty:[...F.ty],zn:F.zn,pr:F.pr,ar:F.ar,fc:[...F.fc],sw:[...F.sw],nr:[...F.nr],corner:F.corner,land:F.land,park:F.park}))}catch(e){}}
function fSet(s){if(fSet._m&&s.nr.size){s=Object.assign({},s,{nr:new Set([...F.nr,...s.nr])})}if(s.ty.size)F.ty=new Set(s.ty);if(s.st.size)F.st=new Set(s.st);if(s.zn)F.zn=s.zn;if(s.fc.size)F.fc=new Set(s.fc);
 if(s.pr)F.pr=[Math.max(LIM.pr[0],s.pr[0]==null?LIM.pr[0]:s.pr[0]===s.pr[1]?LIM.pr[0]:s.pr[0]),Math.min(LIM.pr[1],s.pr[1]==null?LIM.pr[1]:s.pr[1])];
 if(s.ar)F.ar=[Math.max(LIM.ar[0],s.ar[0]==null?LIM.ar[0]:s.ar[0]),Math.min(LIM.ar[1],s.ar[1]==null?LIM.ar[1]:s.ar[1])];
 if(s.sw.size)F.sw=new Set(s.sw);if(s.nr.size)F.nr=new Set(s.nr);if(s.corner)F.corner=1;if(s.land)F.land=1;if(s.park)F.park=1}
const onList=()=>U.filter(u=>u.on);
function fitOn(){MA=1;const l=onList().filter(u=>u.bb);if(l.length&&l.length<U.length)go(fitBox(bbox(l),.86),1100);else if(S)fitSite(900)}

/* ---------- reply object ---------- */
const R=()=>({t:[],cards:[],chips:[],run:[]});
const chipQ=(ar,en)=>({q:tr(ar,en)});
const SALES=()=>({l:tr("سجّل اهتمامك","Register interest"),a:"reg:"+(sel||"")});

/* ---------- approved knowledge (Assistant Standard) ---------- */
const DRIVE=[["airport","مطار|المطار|مطار الملك خالد|airport|kkia",23,"مطار الملك خالد الدولي","King Khalid International Airport"],
 ["naif","جامعه نايف|نايف|naif",15,"جامعة نايف","Naif University"],["pnu","جامعه الاميره نوره|الاميره نوره|نوره|princess nourah|nourah|pnu",28,"جامعة الأميرة نورة","Princess Nourah University"],
 ["imam","جامعه الامام|الامام|imam",22,"جامعة الإمام محمد بن سعود","Imam Mohammad bin Saud University"],["eq","نادي الفروسيه|الفروسيه|فروسيه|equestrian|riding club",16,"نادي الفروسية","The equestrian club"],
 ["pam","بارك افينيو|park avenue",17,"بارك أفينيو مول","Park Avenue Mall"],["gm","غرناطه|granada",21,"غرناطة مول","Granada Mall"],
 ["hosp","مستشفي|المستشفي|مستشفيات|الحبيب|سليمان الحبيب|hospital|habib",22,"مستشفى سليمان الحبيب","Sulaiman Al Habib Hospital"],
 ["brit","المدرسه البريطانيه|مدرسه بريطانيه|البريطانيه|british school|british",21,"المدرسة البريطانية","The British school"],["expo","اكسبو|expo",31,"إكسبو الرياض","Expo Riyadh"]];
const dline=(d)=>tr(`${d[3]} حوالي ${d[2]} دقيقة بالسيارة`,`${d[4]} is about ${d[2]} minutes by car`);
const HAND=tr.bind(null);
function know(n,ty){know.ty=ty||null;/* returns [{i,text,chips,run}] in order of appearance */
 const out=[];const add=(re,ar,en,extra)=>{const m=n.search(re);if(m>=0)out.push(Object.assign({i:m,t:tr(ar,en)},extra||{}))};
 const sales=[SALES()];
 add(/مشاريع سمو|عن سمو|(?:مين|وش|ايش|من هي) (?:شركه )?سمو|about sumou|sumou (?:projects|company)|who is sumou|tell me about sumou/,"سمو العقارية تقود تطوير المجتمعات والضواحي المتكاملة في المملكة منذ عام 2007، وأنارا أيقونتها الأكبر في الرياض. وأنارا من تطوير شركة سمو العقارية طال عمرك.","Sumou Real Estate has led the development of integrated communities in the Kingdom since 2007, and Anara is its largest landmark in Riyadh. Anara is developed by Sumou Real Estate Company.",{id:"sumou"});
 if(!out.some(x=>x.id==="sumou"))add(/(?:مين|من|منهو|وش|ايش) ?(?:هو|هي)? ?(?:ال)?(?:مطور|مطورين)|(?:^| )(?:ال)?مطور|تطوير (?:من|مين)|من (?:بني|بنا|سوي|طور)|اللي (?:بني|باني|سوي|طور|مسوي)|developer|developed by|who (?:built|develop|is behind)|developed by whom/,"أنارا من تطوير شركة سمو العقارية طال عمرك.","Anara is developed by Sumou Real Estate Company.");
 add(/كرسي|متحرك|wheelchair|wheel chair|كبير السن|كبار السن|كبيره في السن|كبير في السن|ما يقدر يطلع الدرج|ما تقدر تطلع الدرج|elderly|can ?t (?:climb|take) (?:the )?stairs|accessib/,"الله يحفظه طال عمرك. أنسب نموذج له فيلا شروق: فيها مكتب في الدور الأرضي يتحول لغرفة نوم قريبة من دورات المياه. والمخططات ما فيها مصعد، فالأدوار العلوية بالدرج.","God bless him. Shurooq suits him best: its ground-floor office can become a bedroom close to the bathrooms. The plans don't include a lift, so the upper floors are by the stairs.",{chips:[chipQ("ورني فلل شروق المتاحة","Show available Shurooq villas"),SALES()]});
 add(/(?:وش|ايش|ما) اسم(?:ك| حضرتك)|من انت|مين انت|انت مين|your name|who are you(?= |$)|what are you(?= |$)/,"أنا يوفي، مساعدك في مشروع أنارا.","I am Yovi, your assistant for the Anara project.");
 add(/اسم المشروع|وش المشروع|ايش المشروع|project name|name of the project|what is this (?:project|place)|وش هذا المكان/,"اسمه أنارا.","The project is called Anara.");
 add(/(?:وش|ايش) تقدر|تقدر تسوي|وش تسوي|كيف تساعد|تساعدني|what can you do|how can you help|help me$|^ ?help ?$|^ ?مساعده ?$/,"أقدر أعرّفك بالمشروع والخدمات حوله، وأصفّي لك الفلل على المخطط، وأوديك لأي قطعة، وأقارن بينها، وأفتح لك الجولة، وأحوّلك لفريق المبيعات.","I can explain the project and nearby services, filter the villas on the plan, take you to any plot, compare plots, open the tour, and connect you with sales.");
 add(/كم كيلو|كيلومتر|كيلو متر|kilomet|how many km|\bkm\b/,"ما نذكر الكيلومترات، نعطيك الوقت بالسيارة. المطار حوالي 23 دقيقة بالسيارة.","We give driving time only. The airport is about 23 minutes by car.",{id:"km"});
 if(!out.some(x=>x.id==="km"))DRIVE.forEach(d=>{const m=n.search(rx(d[1]));if(m>=0)out.push({i:m,t:dline(d)+tr("، تقريبًا.",", approximately.")})});
 if(!DRIVE.some(d=>has(n,d[1]))){
  add(rx("جامعه|جامعات|university|universities"),"جامعة نايف حوالي 15 دقيقة، وجامعة الأميرة نورة حوالي 28 دقيقة بالسيارة.","Naif University is about 15 minutes, and Princess Nourah University about 28 minutes by car.");
  add(rx("مول|مولات|mall|malls"),"بارك أفينيو مول حوالي 17 دقيقة، وغرناطة مول حوالي 21 دقيقة بالسيارة.","Park Avenue Mall is about 17 minutes, and Granada Mall about 21 minutes by car.");
  add(rx("مدرسه|مدارس|school|schools"),"المدرسة البريطانية حوالي 21 دقيقة بالسيارة.","The British school is about 21 minutes by car.")}
 if((!out.length||!DRIVE.some(d=>has(n,d[1])))&&!/(?:^|\D)(?:2[3-9]|3[01])\d\d(?:\D|$)/.test(n))add(/(?:وش|ايش|ما هي) (?:اللي )?(?:حول|حوالين|قريب من|يحيط)|الخدمات (?:المحيطه|القريبه|حول|اللي حول)|وش القريب|المحيط|الجوار|surrounding|nearby (?:services|places|landmarks)|what is (?:near|nearby|around|close)|what s (?:near|nearby|around)|landmarks|neighbou?rhood/,"أقرب الخدمات حول أنارا بالسيارة تقريبًا: جامعة نايف 15 دقيقة، نادي الفروسية 16، بارك أفينيو مول 17، غرناطة مول والمدرسة البريطانية 21، مستشفى سليمان الحبيب 22، ومطار الملك خالد 23 دقيقة. وداخل أنارا نفسها: أربعة مساجد وممشى الوادي ونادي ومسبح ووجهة تجارية. تبي أوريك شي منها على المخطط؟","The nearest services around Anara, by car, approximately: Naif University 15 minutes, the equestrian club 16, Park Avenue Mall 17, Granada Mall and the British school 21, Sulaiman Al Habib Hospital 22, and King Khalid Airport 23 minutes. Inside Anara itself there are four mosques, the Wadi Walk, a clubhouse and pool, and retail. Shall I show you any of them on the plan?",{chips:[{l:tr("افتح صفحة الموقع","Open the location page"),a:"href:location.html"},chipQ("وين المساجد؟","Where are the mosques?")]});
 add(/(?:الاوقات|الوقت|الازمنه|times?) (?:دقيق|مضبوط|exact|accurate)|exact times|are the times/,"الأوقات تقريبية وتتغير حسب الزحمة.","The times are approximate and depend on traffic.");
 add(/وين (?:يقع )?(?:حي )?الوسام|where is al ?wesam|حي الوسام وين/,"حي الوسام يقع في شرق الرياض طال عمرك.","Al Wesam district is in east Riyadh.",{id:"wes"});
 if(!out.some(x=>x.id==="wes"))add(/وين (?:موقع )?(?:المشروع|انارا|موقعكم|مكانكم)|موقع المشروع|(?:المشروع|انارا) (?:وين|فين)|وين (?:يقع|تقع|مكان)|(?:وش|ايش|اي) (?:الحي|المنطقه|حي)|في اي حي|where is (?:the project|anara|it)|which district|what (?:district|area) is|project location|^ ?(?:location|الموقع) ?$/,"أنارا في حي الوسام شرق الرياض طال عمرك، على طريق الدمام. وإذا حاب تشوف الموقع والخدمات حوله على الخريطة، هذي صفحة الموقع.","Anara is in Al Wesam district, east Riyadh, on Dammam Road. If you would like to see the location and what is around it on the map, here is the location page.",{chips:[{l:tr("افتح صفحة الموقع","Open the location page"),a:"href:location.html"},chipQ("وش الخدمات القريبة؟","What is nearby?")]});
 add(/(?:الحي|المنطقه|الحاره|المكان|المشروع|انارا|الجو)(?: \S+)? (?:هادي|هاديه|هادئ)|(?:هادي|هاديه|هادئ) (?:الحي|المنطقه|المكان)|^(?:هل )?(?:هو |هي )?(?:هادي|هاديه|هادئ)$|is (?:it|the (?:area|district|neighbou?rhood|community|place)) quiet|quiet (?:area|district|neighbou?rhood)/,"نعم، الحي هادئ وجميل طال عمرك.","Yes, the district is quiet and beautiful.");
 add(/اسعار الحي|district prices|prices in the (?:area|district)/,"والله ما عندي خبر عن أسعار الحي طال عمرك. أنا هنا لخدمتك في مشروع أنارا فقط.","I do not have information on district prices. I am here to help with the Anara project only.",{id:"dp"});
 add(/كم (?:دور|طابق)(?= |$)|عدد الادوار|how many (?:floors|storeys|stories|levels)|number of floors/,"الفيلا ثلاثة أدوار طال عمرك.","The villa has three floors.");
 add(/(?:وين|فين) (?:اقدر )?(?:اركب|اوقف|اصف)|موقف|مواقف|باركن|باركنق|parking|where (?:can|do) i park|garage/,"المواقف خارجية أمام الفيلا.","Parking is outside, in front of the villa.",{id:"park"});
 add(/مصعد|اصنصير|اسانسير|elevator|(?:^| )lift(?= |$)/,"مخططات الفلل ما فيها مصعد طال عمرك، والدرج يربط الأدوار الثلاثة. وفريق المبيعات يفيدك بأي خيارات.","The villa plans do not include a lift; the stair links all three floors. The sales team can tell you about any options.",{chips:sales});
 add(/(?:ساعات|اوقات|مواعيد) (?:ال)?(?:دوام|عمل|زياره)|متي (?:تفتحون|تقفلون|الدوام)|working hours|opening hours|open(?:ing)? times|when (?:are you|do you) open/,"مواعيد الزيارة يرتبها لك فريق المبيعات طال عمرك، سجّل اهتمامك ويتواصلون معك.","Visiting times are arranged by the sales team. Register your interest and they will contact you.",{chips:sales,sens:1});
 add(/(?:وين|فين|مكان|موقع|عنوان) (?:مكتب|مركز|معرض) (?:ال)?(?:مبيعات|بيع)|مكتب المبيعات|مركز المبيعات|sales (?:office|cent(?:er|re)|gallery)/,"مكان مركز المبيعات ومواعيده يأكدها لك فريق المبيعات طال عمرك، ويرتبون لك الزيارة.","The sales team will confirm the sales centre location and hours, and arrange your visit.",{chips:sales,sens:1});
 add(/فيلا (?:ال)?(?:عرض|نموذجيه|نموذج|تجريبيه)|(?:^| )(?:ال)?معرض(?= |$)|(?:the|a|your) show ?(?:villa|home|house|room)|show ?(?:villa|home|house|room)(?:$| (?:visit|open|location|address|hours))|(?:visit|see|tour) (?:the |a )?show ?(?:villa|home)|model (?:villa|home)|mock ?up/,"زيارة الموقع وفيلا العرض يرتبها لك فريق المبيعات طال عمرك. وتقدر الحين تدخل أي نموذج بجولة 360°.","Site and show-villa visits are arranged by the sales team. Meanwhile you can step into any model with the 360° tour.",{chips:[...sales,...tourChips()],sens:1});
 add(/مرخص|ترخيص|رخصه|تراخيص|وافي|(?:^| )(?:ال)?صك(?:وك)?(?= |$)|licen[sc]e|licensed|wafi|title deed|(?:^| )deed(?= |$)/,"التراخيص والصكوك وكل المستندات النظامية عند فريق المبيعات طال عمرك.","Licences, title deeds and all regulatory documents are with the sales team.",{chips:sales,sens:1});
 add(/نسبه (?:ال)?انجاز|مرحله (?:ال)?بناء|متي (?:بدا|بدء|يبدا)|وصل البناء|construction (?:progress|status|stage)|progress of|when did (?:it|the project|construction) start/,"مرحلة التنفيذ ونسبة الإنجاز عند فريق المبيعات طال عمرك، يعطونك آخر تحديث.","Construction stage and progress are with the sales team, who will give you the latest update.",{chips:sales,sens:1});
 add(/بروشور|بروشر|كتيب|ملف المشروع|brochure|(?:^| )pdf(?= |$)|(?:ارسل|ارسلي|ارسلوا|ابعث|send)(?: لي| me)? (?:ال|the )?(?:مخطط|مخططات|تفاصيل|plan|plans|details|floor ?plans?)/,"أبشر طال عمرك، فريق المبيعات يرسل لك البروشور والمخططات. سجّل اهتمامك ويتواصلون معك.","Sure. The sales team will send you the brochure and plans. Register your interest and they will contact you.",{chips:sales,sens:1});
 add(/قبو|بدروم|basement/,"لا طال عمرك، ما فيه قبو. الفلل ثلاثة أدوار: أرضي وأول وثاني مع السطح.","No, there is no basement. The villas have three floors: ground, first and second with the roof.");
 add(/موثث|موثثه|مفروش|مفروشه|اثاث|furnish|furniture/,"الأثاث في الجولة يوضّح لك كيف ممكن تعيش في البيت طال عمرك، وفريق المبيعات يأكد لك وش يشمل العرض بالضبط.","The furniture in the tour shows how you could live in the home. The sales team will confirm exactly what is included.",{chips:sales});
 add(/تشطيب|تشطيبات|مواصفات|finish|specification|specs/,"التشطيبات والتكييف والمنزل الذكي كلها في جدول مواصفات أنارا طال عمرك، وفريق المبيعات يرسله لك.","Finishes, air conditioning and smart-home features are all in the Anara specification sheet, and the sales team can send it to you.",{chips:sales});
 add(/(?:اغير|اعدل|نغير|نعدل|تعديل|تغيير|تعديلات) (?:في |علي )?(?:ال)?(?:تصميم|مخطط|واجهه|تشطيب)|change the design|modif|customi[sz]e/,"أي تعديلات على التصميم أو التشطيبات تتناقش مع فريق مبيعات أنارا طال عمرك.","Any changes to the design or finishes are discussed with the Anara sales team.",{chips:sales});
 add(/مقاول|المقاول|contractor|builder/,"اسم المقاول وتفاصيل التنفيذ عند فريق المبيعات طال عمرك.","The contractor and construction details are with the sales team.",{chips:sales,sens:1});
 add(/(?:^| )(?:ال)?(?:مجمع|مشروع|حي|كمباوند) (?:مغلق|مسور|مسكر)|(?:^| )(?:حراسه|حراسات|حارس|سكيورتي|بوابات امنيه)(?= |$)|(?:^| )(?:ال)?امن(?= |$)|gated|security|guards?(?= |$)/,"تفاصيل الأمن والبوابات يأكدها لك فريق المبيعات طال عمرك.","Security and gate arrangements are confirmed by the sales team.",{chips:sales,sens:1});
 add(/اتحاد (?:ال)?ملاك|جمعيه (?:ال)?ملاك|(?:^| )hoa(?= |$)|owners.? association|homeowners/,"تفاصيل اتحاد الملاك وإدارة المجمّع عند فريق المبيعات طال عمرك.","Owners' association and community management details are with the sales team.",{chips:sales,sens:1});
 add(/(?:^| )(?:ال)?(?:ضمان|ضمانات)(?= |$)|warrant/,"الضمانات وتفاصيلها عند فريق المبيعات طال عمرك.","Warranties and their terms are with the sales team.",{chips:sales,sens:1});
 add(/دعم (?:ال)?سكني|الدعم السكني|(?:^| )سكني(?= |$)|الصندوق العقاري|صندوق التنميه|housing support|sakani|redf/,"برامج الدعم السكني والتمويل عند فريق المبيعات طال عمرك، يوضحون لك المتاح.","Housing support and financing programmes are handled by the sales team, who will explain what is available.",{chips:sales,sens:1});
 add(/كم (?:مدخل|بوابه)|عدد (?:ال)?(?:مداخل|بوابات)|how many (?:entrances|gates|entries)/,"أنارا على طريق الدمام طال عمرك، وعدد المداخل وتفاصيلها يأكدها لك فريق المبيعات.","Anara sits on Dammam Road. The number of entrances and their details are confirmed by the sales team.",{chips:sales,sens:1});
 add(/فناء|حوش|courtyard|backyard/,"ما عندي تفاصيل مؤكدة عن الفناء، أحوّلك لفريق المبيعات.","I do not have confirmed details about the courtyard. I will connect you with sales.",{chips:sales});
 add(/(?:وش|ايش) (?:في|داخل) الفيلا|من الداخل|التقسيم|تقسيم الادوار|inside the villa|interior|layout|floor ?plan/,"تفاصيل الداخل تختلف من فيلا لأخرى، تبي أوريك الجولة؟","Interior layouts differ from villa to villa. Would you like to see the tour?",{chips:tourChips()});
 /* sensitive topics: always the sales team */
 const S2=(re,ar,en)=>add(re,ar,en,{chips:sales,sens:1});
 S2(/تقسيط|اقساط|قسط|دفعات|خطه دفع|خطط الدفع|طريقه الدفع|installment|instalment|payment plan/,"خطط الدفع عند فريق المبيعات.","Payment plans are handled by the sales team.");
 S2(/عربون|مقدم|(?:ال)?دفعه (?:ال)?اولي|اول دفعه|deposit|down ?payment|first payment|initial payment/,"العربون والشروط عند فريق المبيعات.","The deposit and terms are with the sales team.");
 S2(/خصم|خصومات|تخفيض|عرض خاص|discount|offer|promotion/,"الخصومات عند فريق المبيعات، ما أقدر أأكد خصمًا.","Only the sales team can confirm discounts.");
 S2(/تمويل|بنك|بنوك|قرض|رهن|financ|bank|mortgage|loan/,"التمويل والبنوك المعتمدة عند فريق المبيعات.","Financing and approved banks are handled by the sales team.");
 S2(/ضريبه|ضرايب|رسوم|سعي|افراغ|عموله|tax|(?:^| )vat(?= |$)|fees|commission|transfer fee/,"الضرائب والرسوم عند فريق المبيعات.","Taxes and fees are handled by the sales team.");
 S2(/كاش|نقد|نقدي|cash/,"الدفع النقدي عند فريق المبيعات.","Cash payment is handled by the sales team.");
 S2(/جاهز|جاهزه|تسليم|التسليم|متي (?:تخلص|تجهز|يخلص|استلم)|ready|handover|hand over|delivery|completion|move in/,"حالة الجاهزية عند فريق المبيعات، أحوّلك لهم للتأكد.","Readiness is confirmed by the sales team.");
 S2(/علي الخارطه|علي الخريطه|بيع الخارطه|off ?plan/,"تفاصيل البيع على الخارطة عند فريق المبيعات.","Off-plan details are handled by the sales team.");
 S2(/عايد|عوايد|ارباح|ربح|تضمن|return|roi|yield|guarantee|profit/,"ما أقدر أعطيك عائدًا مؤكدًا، وفريق المبيعات يوضح لك التفاصيل.","I cannot give you a confirmed return. The sales team will explain the details.");
 S2(/استثمار|استثمر|invest/,"ما أقدر أعطي رأيًا ماليًا، لكن ننصحك بزيارة المشروع، وفريق المبيعات يوضح لك التفاصيل.","I cannot give a financial opinion, but I recommend visiting the project. The sales team will explain the details.");
 {const vc=u=>1,NP=new Set(U.map(u=>u.pl||u.n)).size,av=U.filter(u=>u.st==="a").reduce((s,u)=>s+vc(u),0),tv=U.reduce((s,u)=>s+vc(u),0);add(/(?:^| )كم (?:عدد )?(?:ال)?(?:فلل|فيلا|قطع|وحدات|وحده|قطعه)|عدد (?:ال)?(?:فلل|قطع|وحدات)|(?:^| )كم (?:باقي|بقي|متاح|متوفر)|how many (?:villas|plots|units|homes)|how many (?:are )?(?:left|available)/,`في أنارا ${N(tv)} فيلا سكنية على ${N(NP)} قطعة أرض، بثلاثة نماذج: 440 شروق، و432 ضي، و28 فجر في 14 دوبلكس. والمتاح منها الآن على المخطط ${N(av)} ${av>=3&&av<=10?"فلل":"فيلا"}. التوفر يتغير، وفريق المبيعات يأكده لك. تبي أوريك المتاح؟`,`Anara has ${N(tv)} villas on ${N(NP)} plots, in three models: 440 Shurooq, 432 Dhai and 28 Fajr (duplexes, two villas on each plot). ${N(av)} of them are available on the plan right now. Availability changes, so the sales team confirms it. Shall I show you the available ones?`,{chips:[Object.assign(chipQ("ورني الفلل المتاحة","Show available villas"),{y:1}),SALES()]})}
 if(!out.some(x=>x.id==="dp")){const re=/سعر|اسعار|بكم|كم (?:قيمه|قيمتها|تكلف)|price|prices|cost|how much/;const pl=U.filter(u=>shown(u)&&u.st==="a"&&(!know.ty||!know.ty.size||know.ty.has(u.ty)));
  if(pl.length){const mn=Math.min(...pl.map(u=>u.price));const nm=know.ty&&know.ty.size===1?tr("فلل "+V[[...know.ty][0]].ar,V[[...know.ty][0]].en+" villas"):tr("الفلل","villas");add(re,`أسعار ${nm} المتاحة على المخطط تبدأ من ${N(mn)} ر.س طال عمرك، وكل قطعة سعرها ظاهر في بطاقتها. عطني رقم القطعة أو ميزانيتك وأدوّر لك، وخطط الدفع عند فريق المبيعات.`,`Available ${nm} on the plan start from SAR ${N(mn)}, and each plot shows its price on its card. Give me a plot number or your budget and I will search for you. Payment plans are with the sales team.`,{sens:1,price:1,chips:[chipQ("ميزانيتي مليونين","My budget is 2 million"),SALES()]})}
  else S2(re,"السعر عند فريق مبيعات أنارا، أحوّلك لهم الحين.","Pricing is with the Anara sales team. I'll connect you now.")}
 /* project */
 add(/مرافق|خدمات (?:المشروع|داخل)|وش فيه|ايش فيه|وش يميز|مميزات|amenit|facilities|what is (?:in|inside) (?:the project|anara)|features/,"في أنارا: أربعة مساجد، وممشى الوادي، والممر الأخضر، والمركز المجتمعي، والنادي والمسبح، والوجهة التجارية. قل لي أي واحد منها وأوريك مكانه على المخطط، أو أصفّي لك الفلل القريبة منه.","Anara has four mosques, the Wadi Walk, the green spine, the community hub, the clubhouse and pool, and retail. Name one and I will show you where it is on the plan, or filter the villas close to it.",{chips:[chipQ("وين المساجد؟","Where are the mosques?"),chipQ("وين النادي؟","Where is the clubhouse?")],run:()=>{const seenK=new Set(),it=amItems(Object.keys(S.am||{})).filter(x=>!seenK.has(x.k)&&seenK.add(x.k));if(it.length){if(sel)deselect();spot(it,tr("مرافق أنارا","Anara amenities"),{hold:2400})}}});
 add(/مساحه المشروع|مساحه انارا|project area|size of the project|how big is (?:the project|anara)/,"مساحة مشروع أنارا 748,022 م².","The Anara masterplan covers 748,022 m².");
 add(/مساحات خضراء|نسبه الخضر|المسطحات الخضراء|green (?:space|area)/,"المساحات الخضراء 50% من أنارا.","Green spaces make up 50% of Anara.");
 add(/كم (?:حي|احياء)|الاحياء|احياء المشروع|how many districts|which districts|the districts/,"أنارا فيها حيّان: الحي الشمالي الغربي والحي الجنوبي الشرقي.","Anara has two districts: North-West and South-East.",{chips:[chipQ("ودني الحي الشمالي الغربي","Take me to the North-West district"),chipQ("ودني الحي الجنوبي الشرقي","Take me to the South-East district")],run:()=>{try{spotZones()}catch(e){}}});
 /* courtesy and scope */
 add(/^ ?(?:كيف الحال|كيف حالك|كيفك|شلونك|شلونكم|شخبارك|علومك|وش علومك|how are you|how is it going|how are things)(?: |$)/,"بخير الحمد لله، الله يسلمك. أنا يوفي مساعدك في مشروع أنارا، وش تحب تشوف؟","I am well, thank you. I am Yovi, your assistant for the Anara project. What would you like to see?",{greet:1});
 add(/^ ?(?:هلا|هلا والله|مرحبا|السلام عليكم|سلام|اهلا|هاي|صباح الخير|مساء الخير|hi|hello|hey|good (?:morning|evening|afternoon)|salam)(?: |$)/,"هلا بك طال عمرك، أنا يوفي مساعدك في مشروع أنارا. وش تبي تشوف؟","Welcome. I am Yovi, your assistant for the Anara project. What would you like to see?",{greet:1});
 add(/شكرا|مشكور|يعطيك العافيه|تسلم|ما قصرت|thanks|thank you|thx|appreciate/,"العفو طال عمرك، حاضرين.","You are welcome.");
 add(/مع السلامه|باي|في امان الله|bye|goodbye|see you/,"في أمان الله طال عمرك.","Goodbye, and thank you for visiting Anara.");
 add(/طقس|جو اليوم|نكته|اخبار|النصر|الهلال|مطعم|الملقا|weather|joke|news|restaurant|football|al ?nassr|al ?hilal|al ?malqa/,"طال عمرك، أنا هنا لخدمتك في مشروع أنارا.","I am here to help you with the Anara project.",{off:1});
 out.sort((a,b)=>a.i-b.i);const seen=new Set();return out.filter(x=>!seen.has(x.t)&&seen.add(x.t))}
function tourChips(){return ["A","D","F"].map(k=>({l:tr("جولة "+V[k].ar,V[k].en+" tour"),a:"tourT:"+k}))}
function typeInfo(k){const nsa={A:388.88,D:274.78,F:346.13}[k],v=V[k];return v.duplex?tr(`فجر دوبلكس: مساحة الفيلا البيعية ${nsa} م² و${v.beds} غرف نوم، وإجمالي الدوبلكس ${(nsa*2).toFixed(2)} م² لفيلتين`,`Fajr is a duplex villa: ${nsa} m² saleable area and ${v.beds} bedrooms for each villa, ${(nsa*2).toFixed(2)} m² for the whole duplex of two villas`):tr(`${v.ar}: ${v.beds} غرف نوم، وإجمالي المساحة البيعية ${nsa} م²`,`${v.en}: ${v.beds} bedrooms, total saleable area ${nsa} m²`)}

/* ---------- actions on the page ---------- */
function showPlot(n,fast){MA=1;try{ping(n)}catch(e){}seen(n);select(n,{from:"copilot",fast:!!fast})}
function openReg(n,pref){const u=n&&byN[n];if(u){if(sel!==u.n)showPlot(u.n,1);setTimeout(()=>{$("#cReg").click();if(pref){const b=$$("#rPf button")[pref];b&&b.click()}},sel===u.n?60:420);return}
 /* no plot chosen: general interest form, same fields and same channel as the plot form */
 let pf=pref||0;window.track&&track("lead_form_open",{plot:0,from:"copilot"});
 modal(t("regT"),`<div class="rgf"><p class="sub">${t("rText")}</p><p class="pl">${lang==="ar"?"مشروع أنارا":"Anara project"}</p><label>${t("rName")}<input id="rN" autocomplete="name"></label><label>${t("rPhone")}<input id="rP" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx" dir="ltr"></label><div class="seg" id="rPf">${t("rPrefs").map((p,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===pf}">${p}</button>`).join("")}</div><p class="err" id="rE" hidden>${t("rErr")}</p><div class="row"><button type="button" class="go" id="rWa">${t("rReg")}</button><button type="button" class="cl" id="rCl">${t("close")}</button></div><a class="call" href="tel:${TELN}">${t("rCall")} · <span class="num">${TELN}</span></a></div>`,"rg");
 $("#rCl").onclick=modalOff;$("#rPf").onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;pf=+b.dataset.i;$$("#rPf button").forEach(c=>c.setAttribute("aria-pressed",c===b))};
 $("#rWa").onclick=()=>{const nm=$("#rN").value.trim(),p=$("#rP").value.replace(/\D/g,"");if(nm.length<2||p.length<9){$("#rE").hidden=false;window.hap&&hap("edge");return}
  window.track&&track("generate_lead",{plot:0,preference:["visit","callback"][pf],channel:"whatsapp",from:"copilot"});
  const msg=lang==="ar"?`مرحباً أنارا، أنا ${nm}. مهتم بمشروع أنارا. ${t("rPrefs")[pf]}. ${t("rPhone")}: ${p}`:`Hello Anara, I am ${nm}. I am interested in the Anara project. ${t("rPrefs")[pf]}. ${t("rPhone")}: ${p}`;
  const wa="https://wa.me/"+(window.SALES_WA||"")+"?text="+encodeURIComponent(msg);window.open(wa,"_blank","noopener");
  $("#mB").innerHTML=`<div class="rgf rgok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.6 2.6L16 9.6"/></svg><h4>${t("rThx")}</h4><p class="sub">${t("rThx2")}</p><div class="row"><a class="go" href="${wa}" target="_blank" rel="noopener">${t("rWaAgain")}</a><button type="button" class="cl" id="rCl2">${t("close")}</button></div></div>`;$("#rCl2").onclick=modalOff}}
function openTour(k,plot){if(window.AnaraTours&&AnaraTours.open){AnaraTours.open(k,plot||"")}else location.href=`${V[k].tour}?${plot?"plot="+plot+"&":""}lang=${lang}`}
function flyAm(k){MA=1;const pts=(S&&S.am&&S.am[k])||[];if(!pts.length)return 0;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const pad=pts.length>1?.03:.06;go(fitBox([Math.min(...xs)-pad,Math.min(...ys)-pad,Math.max(...xs)+pad,Math.max(...ys)+pad],.8),1200);
 setTimeout(()=>$$("#pins .am").forEach(el=>{if(el.innerHTML.includes(AMI[k].slice(0,40))){el.classList.add("copP");setTimeout(()=>el.classList.remove("copP"),3600)}}),700);return pts.length}
function doCompare(list){cmp.length=0;list.slice(0,3).forEach(n=>cmp.push(n));trayDraw();if(sel)deselect();setTimeout(openCmp,250)}

/* ---------- spotlight: a guided camera over points on the plan ---------- */
let SP=null;
/* MA: an answer moved the map. On a phone the chat then steps aside into a small bubble by the mic so the plan is seen. */
let MA=0,PK=null,PKT=0,PG=[];
function ping(n){const it=plotItem(n);if(!it||matchMedia("(prefers-reduced-motion: reduce)").matches)return;PG.forEach(g=>g.el.remove());PG=[];const m=document.createElement("div");m.className="copPing";m.innerHTML="<i></i><i></i><i></i>";$("#pins").appendChild(m);const g={el:m,p:it.p};PG.push(g);setTimeout(()=>{m.remove();PG=PG.filter(x=>x!==g)},4600)}
function peekOff(){clearTimeout(PKT);if(PK){const e=PK;PK=null;e.classList.remove("on");setTimeout(()=>e.remove(),320)}}
function peek(txt){peekOff();txt=String(txt||"").trim();if(!txt)return;const e=document.createElement("div");e.id="copPk";e.className="glass";e.dir=cl()==="ar"?"rtl":"ltr";
 e.innerHTML=`<p></p><span class="mo">${tr("فتح المحادثة","Open chat")}<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></span><button type="button" aria-label="${tr("إغلاق","Close")}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><i class="life"></i>`;
 e.querySelector("p").textContent=txt;e.onclick=ev=>{ev.stopPropagation();if(ev.target.closest("button")){peekOff();return}peekOff();toggle(1,1)};
 ["pointerdown","pointerup"].forEach(v=>e.addEventListener(v,x=>x.stopPropagation()));
 document.body.appendChild(e);PK=e;requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));
 const life=()=>{clearTimeout(PKT);PKT=setTimeout(()=>{if(SP){life();return}peekOff()},16000)};life()}
function spotStop(fin){if(!SP)return;const ff=fin&&SP.final;SP.t.forEach(clearTimeout);SP.mk.forEach(m=>m.remove());$$("#pins .am.copOn,#pins .am.copAct").forEach(e=>e.classList.remove("copOn","copAct"));document.body.classList.remove("copSp","copSpA");const c=$("#copCap");c&&c.remove();SP=null;try{frame()}catch(e){}if(ff){try{ff()}catch(e){}}}
function spot(items,title,opt){MA=1;opt=opt||{};spotStop();items=items.filter(it=>it&&it.p);if(!items.length)return;
 const veil=$("#copVeil")||(()=>{const v=document.createElement("div");v.id="copVeil";$("#map").insertBefore(v,$("#pins"));return v})();
 SP={items,i:-1,t:[],mk:[],veil,final:opt.done||null};
 items.forEach((it,i)=>{if(it.el)it.el.classList.add("copOn");else{const m=document.createElement("div");m.className="copMk";m.innerHTML=`<i></i>${it.label?`<b>${esc(it.label)}</b>`:""}`;m.onclick=e=>{e.stopPropagation();if(it.n){spotStop();showPlot(it.n)}};$("#pins").appendChild(m);it.mk=m;SP.mk.push(m)}});
 const cap=document.createElement("div");cap.id="copCap";cap.className="glass";cap.dir=cl()==="ar"?"rtl":"ltr";cap.innerHTML=`<b></b><span class="num"></span><button type="button" aria-label="${tr("إيقاف","Stop")}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;document.body.appendChild(cap);cap.querySelector("button").onclick=()=>spotStop();
 const paint=()=>{const it=items[SP.i];cap.querySelector("b").textContent=(it&&it.label)||title||"";cap.querySelector("span").textContent=it&&items.length>1?(SP.i+1)+" / "+items.length:"";items.forEach((x,j)=>{const on=j===SP.i;if(x.el)x.el.classList.toggle("copAct",on);if(x.mk)x.mk.classList.toggle("act",on)})};
 const all=ms=>{const xs=items.map(x=>x.p[0]),ys=items.map(x=>x.p[1]),pad=opt.pad||.035;go(fitBox([Math.min(...xs)-pad,Math.min(...ys)-pad,Math.max(...xs)+pad,Math.max(...ys)+pad],.82),ms||1100)};
 const end=()=>{if(!SP)return;SP.i=-1;paint();document.body.classList.remove("copSpA");if(items.length>1)all(1200);if(opt.done){const f=opt.done;SP.t.push(setTimeout(()=>{spotStop();f()},items.length>1?1300:200))}else SP.t.push(setTimeout(spotStop,opt.linger||9000))};
 const step=i=>{if(!SP)return;if(i>=items.length)return end();SP.i=i;paint();const it=items[i],d=it.d||opt.d||.028;go(fitBox([it.p[0]-d,it.p[1]-d,it.p[0]+d,it.p[1]+d],.9),opt.fly||1250);document.body.classList.add("copSpA");
  if(items.length===1&&!opt.done){SP.t.push(setTimeout(spotStop,opt.linger||9000));return}
  SP.t.push(setTimeout(()=>step(i+1),it.hold||opt.hold||2700))};
 document.body.classList.add("copSp");paint();
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){all(1);if(opt.done)opt.done();SP.t.push(setTimeout(spotStop,9000));return}
 if(items.length===1||opt.quick)step(0);else{all(1100);SP.t.push(setTimeout(()=>step(0),1500))}}
function amItems(ks){const o=[];let i=0;const am=PE.filter(x=>x.k==="am");Object.entries(S.am||{}).forEach(([k,arr])=>arr.forEach((q,ii)=>{if(ks.includes(k))o.push({p:q,el:am[i]&&am[i].el,k,label:amName(k)});i++}));o.sort((a,b)=>cl()==="ar"?b.p[0]-a.p[0]:a.p[0]-b.p[0]);return o}
function plotItem(n,hold){const u=byN[n];if(!u||!u.bb)return null;const w=Math.max(u.bb[2]-u.bb[0],u.bb[3]-u.bb[1]);return{p:[(u.bb[0]+u.bb[2])/2,(u.bb[1]+u.bb[3])/2],n,d:Math.max(.012,w*2.6),hold,label:tr("القطعة ","Plot ")+n+(shown(u)?" · "+N(u.price)+tr(" ر.س"," SAR"):"")}}
function spotPlots(list,title,opt){const it=list.map(n=>plotItem(n,(opt&&opt.hold)||1900)).filter(Boolean);if(it.length<2){if(opt&&opt.done)opt.done();return}if(sel)deselect();spot(it,title,Object.assign({pad:.02},opt))}
function spotZones(){const it=(S.z||[]).map(z=>{const c=U.filter(u=>u.z===z.c&&u.st==="a").length;return{p:z.l,d:.11,hold:3000,label:tr("الحي "+ZA[z.c],ZN[z.c][0]+" district")+(POL.counts?" · "+tr(c+" متاحة",c+" available"):"")}});if(sel)deselect();spot(it,tr("أحياء أنارا","Anara districts"),{pad:.12})}

/* ---------- understanding one clause ---------- */
let lastList=[],lastIdx=-1;let lastPlot=null,lastWasFilter=0,pendAmb=null,pendYes=null,lastA="",recent=[],fbN=0;
const seen=n=>{recent=recent.filter(x=>x!==n);recent.push(n);if(recent.length>4)recent.shift()};
function clause(raw){const n=nz(raw),r=R(),s=slots(n);const words=n.split(" ").length;
 const deix=has(n,DEIX)||(!!sel&&/(?:^| )(?:ال(?:فيلا|قطعه|وحده)|هي|هو|the (?:villa|plot|unit|house))(?= |$)/.test(n));const ctx=s.plots[0]||sel||((has(n,DEIX)||/(?:^| )(?:is|does) (?:it|this)|(?:^| )(?:save|share) (?:it|this)/.test(n))&&lastPlot&&byN[lastPlot]?lastPlot:null)||null;const cu=ctx&&byN[ctx];
 const unit=has(n,UNIT),find=has(n,FIND),refine=new RegExp(REFINE).test(n+" ");const faceW=has(n,"واجهه|واجهتها|مدخل|مدخلها|تفتح|اتجاه|facing|faces|entrance|entry");const plotQ=!!(s.plots.length||deix||(sel&&!unit&&!find&&s.k<2&&!s.ty.size));
 /* answer to "district or entrance?" */
 if(pendAmb&&/حي|منطقه|district|zone|مدخل|واجهه|entrance|facing/.test(n)&&words<=4){const d=pendAmb;pendAmb=null;if(/حي|منطقه|district|zone/.test(n)){r.run.push(()=>goZone(d));r.t.push(tr(`أبشر، هذا الحي ${ZA[d]}.`,`Here is the ${ZN[d][0]} district.`))}else{F.fc=new Set([d]);r.run.push(()=>{fApply();fitOn()});r.t.push(tr(`أبشر، صفّيت الفلل اللي مدخلها من ${faceN(d)}.`,`Done. Showing villas with the entrance facing ${faceN(d).toLowerCase()}.`));r.chips.push({l:tr("عرض القائمة","Show the list"),a:"list"},{l:tr("إعادة الضبط","Reset"),a:"reset"})}return r}
 /* 0 short conversational turns */
 if(/^(?:ايه|اي|ايوه|ايوا|نعم|اكيد|تمام|اوكي|اوك|ok|okay|yes|yeah|yep|sure|please|يلا|ياليت|ابي|ابغي|تكفي|yes please)$/.test(n)){const p=pendYes;pendYes=null;if(p&&p.q)return clause(p.q);if(p&&p.a){r.run.push(()=>act(p.a));r.t.push(tr("أبشر.","Sure."));return r}r.t.push(tr("حاضر طال عمرك. وش تبي تشوف؟","Sure. What would you like to see?"));r.chips.push(...starters().slice(0,3));return r}
 if(/^(?:لا|لا شكرا|مو الحين|بعدين|خلاص|no|nope|no thanks|not now|later|never mind)$/.test(n)){pendYes=null;r.t.push(tr("تمام طال عمرك، أنا حاضر متى ما احتجت.","No problem. I am here whenever you need me."));return r}
 if(/^(?:طيب|زين|حلو|ممتاز|جميل|اها|كويس|fine|good|great|nice|cool|alright|perfect)$/.test(n)){r.t.push(tr("حاضر طال عمرك. تبي أوريك شي ثاني؟","Glad to help. Is there anything else you would like to see?"));return r}
 if(/^(?:عيد|اعد|عيدها|كرر|مره ثانيه|repeat|again|say (?:that|it) again|come again)$/.test(n)&&lastA){r.t.push(lastA);r.rep=1;return r}
 if(/ما فهمت|مو فاهم|ما وضح|وضح لي|وش تقصد|(?:do not|don t|dont|didn t) understand|not clear|what do you mean/.test(n)){r.t.push(tr("أبسّطها لك طال عمرك: قل لي وش تدوّر عليه وأنا أوريك إياه على المخطط. مثلاً: «ورني فلل ضي المتاحة»، «ودني للقطعة 2312»، «قارن 2312 و 2314»، أو «سجّل اهتمامي».","Let me make it simple: tell me what you are looking for and I will show it on the plan. For example: \"show available Dhai villas\", \"take me to plot 2312\", \"compare 2312 and 2314\", or \"register my interest\"."));r.chips.push(...starters().slice(0,4));return r}
 if(/^(?:رجعني|ارجع|رجوع|رجع|back|go back)$/.test(n)){r.run.push(()=>{if(sel)deselect();fitSite(900)});r.t.push(tr("رجّعتك للمخطط كاملًا.","Back to the whole plan."));return r}
 if(/امسح كل شي|ابدا من جديد|نبدا من جديد|من البدايه|start over|clear (?:everything|all)|reset everything/.test(n)){fReset();cmp.length=0;r.run.push(()=>{if(sel)deselect();trayDraw();fApply();fitSite(900)});r.t.push(tr("أبشر، بدأنا من جديد والمخطط يعرض كل الفلل.","Done. We are starting fresh and the plan shows all villas."));lastWasFilter=0;return r}
 if(/غير (?:ال)?(?:زاويه|منظر|عرض)|زاويه (?:ثانيه|غير)|منظر (?:ثاني|غير)|(?:another|next|change|switch|different) (?:the )?(?:view|angle)/.test(n)){const o=["01","02","03","04"],nx=o[(o.indexOf(VW)+1)%4],nm=(T[L].views.find(x=>x[1]===nx)||[""])[0];r.run.push(()=>setView(nx));r.t.push(tr(`أبشر، هذا المخطط ${nm}.`,`Here is the plan, ${nm.toLowerCase()}.`));r.chips.push(chipQ("غيّر الزاوية","Change the view"));return r}
 if(/^(?:وش|ايش|شنو) (?:هذا|هذي|ذا|ذي)$|^what is this$|^what am i looking at$/.test(n)&&!sel){r.t.push(tr("هذا المخطط العام التفاعلي لمشروع أنارا. الفلل الخضراء متاحة، والصفراء محجوزة، والرمادية مباعة. اضغط على أي فيلا لتشوف تفاصيلها، أو قل لي وش تدوّر عليه وأصفّيه لك.","This is the interactive masterplan of Anara. Green villas are available, amber are reserved and grey are sold. Tap any villa to see its details, or tell me what you are looking for and I will filter it."));r.chips.push(...starters().slice(0,3));return r}
 /* 0b family size -> a model suggestion and the matching villas */
 {const km=n.match(/(\d+|ولدين|بنتين|ثلاث|ثلاثه|اربع|اربعه|خمس|خمسه|ست|سته|سبع|سبعه) (?:عيال|اولاد|اطفال|بنات|بزران|kids|children|sons|daughters)(?= |$)/);const big=/(?:عايله|اسره|عايلتي|اسرتي) كبيره|big family|large family/.test(n),small=/(?:عايله|اسره|عايلتي|اسرتي) صغيره|small family|(?:^| )couple(?= |$)|عرسان|newly ?wed/.test(n);
  if((km||big||small)&&!clause._in){const W={ولدين:2,بنتين:2,ثلاث:3,ثلاثه:3,اربع:4,اربعه:4,خمس:5,خمسه:5,ست:6,سته:6,سبع:7,سبعه:7};const k=km?(+km[1]||W[km[1]]||3):big?4:1,five=k>=3;clause._in=1;let sub=null;try{sub=clause(five?tr("ابي فيلا خمس غرف متاحه","5 bedroom villas available"):tr("ابي فيلا 4 غرف متاحه","4 bedroom villas available"))}finally{clause._in=0}
   if(sub){sub.t.unshift(five?tr("لعايلة بهالحجم أرشّح لك شروق أو فجر، كل وحدة بخمس غرف نوم.","For a family that size I would suggest Shurooq or Fajr, each with five bedrooms."):tr("لعايلة صغيرة فيلا ضي بأربع غرف نوم خيار مناسب، وإذا تبي مساحة أكبر فشروق وفجر بخمس غرف.","For a small family the four-bedroom Dhai villa is a good fit, and Shurooq and Fajr offer five bedrooms if you want more room."));return sub}}}
 /* 0c next and previous in the last list */
 {const q=n.trim();if(/^(?:كمل|التالي|التاليه|اللي بعدها|اللي بعده|بعدها|غيرها|غيره|وحده ثانيه|واحده ثانيه|فيه غيرها|ورني غيرها|next|next one|the next one|another|another one|more|show me another|show another|السابق|السابقه|اللي قبلها|قبلها|previous|previous one|prev)$/.test(q)){
   const back=/السابق|قبلها|prev/.test(q);let list=lastList.length?lastList:(onList().length<U.length?onList().slice(0,40).map(u=>u.n):[]);
   if(!list.length){r.t.push(tr("قل لي وش تدوّر عليه أول طال عمرك، وأمشّيك على الخيارات وحدة وحدة.","Tell me what you are looking for first, and I will walk you through the options one by one."));r.chips.push(chipQ("ورني الفلل المتاحة","Show available villas"),chipQ("وش أرخص فيلا؟","What is the cheapest villa?"));return r}
   lastList=list;lastIdx=(lastIdx+(back?-1:1)+list.length)%list.length;const u=byN[list[lastIdx]];r.run.push(()=>showPlot(u.n));lastPlot=u.n;r.t.push(tr(`هذي القطعة ${nD(u.n)}، ${lastIdx+1} من ${list.length}. `,`This is plot ${nD(u.n)}, ${lastIdx+1} of ${list.length}. `)+plotFacts(u));r.cards.push(u.n);r.chips.push(chipQ("اللي بعدها","Next one"),chipQ("قارن بينهم","Compare them"));return r}}
 /* 0d relative to the plot in hand: cheaper, bigger, same but facing south */
 if(cu&&!s.plots.length){const q=n.trim();const rel=/(?:^| )(ارخص|اقل سعر|اغلي|اكبر|اوسع|اصغر)(?: شوي)?(?: من(?:ها|ه| هذي| هذا| كذا)?)?$/.exec(q)||/(?:^| )(cheaper|pricier|more expensive|bigger|larger|smaller)(?: one| option| villa| plot)?(?: than (?:this|that|it)(?: one)?)?$/.exec(q);
  const fcs=new Set(s.fc);if(s.amb)fcs.add(s.amb);const same=/نفسها|نفسه|زيها|مثلها|(?:^| )same(?= |$)|like (?:this|it)/.test(q)&&(fcs.size||s.zn||s.corner);
  if(rel||same){let pool,lab;
   if(rel){const w=rel[1];const kind=/ارخص|اقل|cheaper/.test(w)?"cheap":/اغلي|pricier|expensive/.test(w)?"exp":/اصغر|smaller/.test(w)?"small":"big";const pr=kind==="cheap"||kind==="exp";
    const ok=u=>kind==="cheap"?(shown(u)&&cu.price&&u.price<cu.price):kind==="exp"?(shown(u)&&cu.price&&u.price>cu.price):kind==="big"?u.area>cu.area:u.area<cu.area;const val=u=>pr?Math.abs(u.price-cu.price):Math.abs(u.area-cu.area);
    pool=U.filter(u=>u!==cu&&u.st==="a"&&ok(u));const sm=pool.filter(u=>u.ty===cu.ty);if(sm.length)pool=sm;pool.sort((a,b)=>val(a)-val(b));lab={cheap:tr("أقل سعرًا","lower priced"),exp:tr("أعلى سعرًا","higher priced"),big:tr("أكبر أرضًا","with more land"),small:tr("أصغر أرضًا","with less land")}[kind]}
   else{pool=U.filter(u=>u!==cu&&u.st==="a"&&u.ty===cu.ty&&(!fcs.size||[...fcs].some(f=>u.face===f||(f.length===1&&u.face&&u.face.includes(f))))&&(!s.corner||u.corner)&&(!s.zn||u.z===s.zn)).sort((a,b)=>Math.abs(a.area-cu.area)-Math.abs(b.area-cu.area));lab=[fcs.size?tr("مدخلها ","facing ")+[...fcs].map(faceN).join(tr(" أو "," or ")):"",s.corner?tr("ركنية","corner"):"",s.zn?tr("في الحي "+ZA[s.zn],"in the "+ZN[s.zn][0]+" district"):""].filter(Boolean).join(tr("، ",", "))}
   if(pool.length){const top=pool.slice(0,3).map(u=>u.n);r.run.push(()=>top.length>1?spotPlots(top.slice().reverse(),"",{quick:1,hold:1700,done:()=>showPlot(top[0])}):showPlot(top[0]));lastList=top;lastIdx=0;lastPlot=top[0];
    r.t.push(tr(`هذي أقرب الخيارات المتاحة للقطعة ${nD(cu.n)}، ${lab}. أولها القطعة ${top[0]}.`,`These are the closest available options to plot ${nD(cu.n)}, ${lab}. The first is plot ${top[0]}.`));r.cards.push(...top);r.chips.push(chipQ("قارن بينهم","Compare them"),chipQ("اللي بعدها","Next one"));return r}
   r.t.push(tr(`ما لقيت فيلا متاحة ${lab} من القطعة ${nD(cu.n)}.`,`I could not find an available villa ${lab} compared with plot ${nD(cu.n)}.`));r.chips.push(chipQ("ورني الفلل المتاحة","Show available villas"));return r}}
 /* 1 reset */
 if(/(?:امسح|الغ|الغي|شيل|احذف|صفر|رجع|اعاده|reset|clear|remove)[ء-يa-z ]{0,18}(?:فلتر|فلاتر|تصفيه|ضبط|filters?)|^ ?(?:اعاده الضبط|reset) ?$|(?:ورني|اعرض|show)(?: me)? (?:الكل|كل شي|كل الفلل|كل القطع|all|everything)/.test(n)){fReset();r.run.push(()=>{fApply();fitSite(900)});r.t.push(tr("أبشر، رجّعت المخطط يعرض كل الفلل.","Done. The plan shows all villas again."));lastWasFilter=0;return r}
 /* 2 compare */
 if(has(n,"قارن|قارني|قارنها|قارنلي|مقارنه|compare|comparison|versus|vs")||/الفرق بين|difference between|فرق بين/.test(n)){
  if(/(?:ضيف|اضف|زود|حط|add)/.test(n)&&cu){if(!cmp.includes(cu.n)&&cmp.length<3){cmp.push(cu.n);r.run.push(trayDraw)}r.t.push(tr(`أضفت القطعة ${nD(cu.n)} للمقارنة. اختر قطعة ثانية أو قل لي رقمها.`,`Plot ${nD(cu.n)} is added to the comparison. Pick another plot or tell me its number.`));return r}
  let list=[...s.plots];if(list.length===1&&sel&&sel!==list[0])list.unshift(sel);
  if(!list.length&&cmp.length<2&&recent.length>=2&&/بينهم|بينها|بينهما|الثنتين|الاثنين|هذولي|them|these|those|the two|both/.test(n))list=recent.slice(-2);
  if(list.length>=2){r.run.push(()=>spotPlots(list.slice(0,3),tr("مقارنة","Compare"),{quick:1,hold:1500,fly:1000,done:()=>doCompare(list)}));r.t.push(tr(`أبشر، هذي مقارنة القطع ${list.slice(0,3).join(" و")}.`,`Here is the comparison of plots ${list.slice(0,3).join(" and ")}.`));return r}
  if(s.ty.size>=2||(!list.length&&/نماذج|النماذج|انواع|الانواع|models|types/.test(n))){const ks=s.ty.size>=2?[...s.ty]:["A","D","F"];r.t.push(ks.map(typeInfo).join(tr("؛ ","; "))+tr("، وكل الفلل ثلاثة أدوار.",". Every villa has three floors."));r.chips.push(...ks.map(k=>({l:tr("جولة "+V[k].ar,V[k].en+" tour"),a:"tourT:"+k})));return r}
  if(cmp.length>=2){r.run.push(openCmp);r.t.push(tr("هذي المقارنة.","Here is the comparison."));return r}
  if(list.length===1){if(!cmp.includes(list[0]))cmp.push(list[0]);r.run.push(trayDraw);r.t.push(tr(`أضفت القطعة ${list[0]} للمقارنة. عطني رقم القطعة الثانية.`,`Plot ${list[0]} is added. Give me the second plot number.`));return r}
  r.t.push(tr("أبشر، عطني أرقام القطع اللي تبي تقارن بينها، مثل: قارن 2312 و 2314.","Sure. Give me the plot numbers to compare, for example: compare 2312 and 2314."));return r}
 /* 3 sales number (only when asked) */
 if(/(?:رقم|جوال|هاتف|تلفون|واتس|واتساب|number|phone|whatsapp)[ء-يa-z ]{0,16}(?:مبيعات|تواصل|sales|contact)|رقم التواصل|رقمكم|ارقامكم|contact number|phone number|sales number|رقم المبيعات/.test(n)){r.t.push(tr(`رقم فريق مبيعات أنارا ${TELN} طال عمرك.`,`The Anara sales team number is ${TELN}.`));r.chips.push({l:tr("اتصل الآن","Call now"),a:"tel"});return r}
 /* 4 register, visit, sales */
 if(has(n,"سجل|سجلني|سجلي|تسجيل|مهتم|مهتمه|اهتمام|اهتمامي|احجز|احجزلي|حجز|ازور|زياره|موعد|معاينه|حولني|حولي|register|interested|book|booking|reserve|visit|appointment|viewing|callback")||/(?:كلم|اكلم|تواصل|اتواصل|وصلني)[ء-ي ]{0,10}(?:مبيعات|المبيعات)|فريق المبيعات|(?:talk|speak|contact|connect)[a-z ]{0,10}sales|sales team|call me|contact me|sign me up|اشتري|ابي اشتري|buy|يكلمني|يكلمنا|يتصل (?:بي|علي|فيني)|اتصلوا|كلموني|دقوا علي|call ?back|someone (?:to )?call/.test(n)){
  const visit=has(n,"احجز|احجزلي|حجز|ازور|زياره|موعد|معاينه|book|booking|visit|appointment|viewing");const pn=s.plots[0]||sel||null;
  r.t.push(visit?tr("أبشر، فريق المبيعات يرتب لك الموعد، أحوّلك لهم الحين.","Sure, the sales team arranges the appointment. I'll connect you now."):tr("أبشر، أفتح لك نموذج التسجيل الحين.","Sure, I'm opening the registration form now."));
  r.run.push(()=>openReg(pn,0));return r}
 /* 5 tour */
 if(has(n,"جوله|جولات|tour|tours|360|walkthrough")||/(?:ادخل|دخلني|ادخلها|ندخل|اشوفها من جوا|من جوا|step inside|go inside|see inside|look inside)/.test(n)){
  const k=s.plots[0]?byN[s.plots[0]].ty:s.ty.size===1?[...s.ty][0]:s.ty.size?null:(cu?cu.ty:null);
  if(k){const pl=s.plots[0]||(cu&&cu.ty===k?cu.n:"");r.t.push(tr(`أبشر، أفتح لك جولة ${vName(k)} الحين.`,`Opening the ${vName(k)} tour now.`));r.run.push(()=>setTimeout(()=>openTour(k,pl),650));return r}
  r.t.push(tr("أبشر، أي فيلا تبي تدخلها؟","Sure. Which villa would you like to step into?"));r.chips.push(...tourChips());return r}
 /* 6 view, light, zoom */
 {const vw=/(?:من )?(?:الاعلي|فوق|علوي)|top ?down|from above|aerial|bird/.test(n)?"04":/من (?:ال)?شمال|north view|from (?:the )?north/.test(n)?"02":/من (?:ال)?غرب|west view|from (?:the )?west/.test(n)?"03":/طريق الدمام|dammam|المنظر الرييسي|main view/.test(n)?"01":"";
  if(vw&&(/زاويه|عرض|منظر|ورني|شوف|صوره|view|angle|show|look|see|camera/.test(n)||words<=4)&&!unit&&!faceW){const nm=(T[L].views.find(x=>x[1]===vw)||[""])[0];r.run.push(()=>setView(vw));r.t.push(tr(`أبشر، هذا المخطط ${nm}.`,`Here is the plan, ${nm.toLowerCase()}.`));return r}
  if((has(n,"ليل|ليلي|بالليل|غروب|مغرب|night|nighttime|sunset|dusk|evening")&&(/وضع|منظر|ورني|شكل|اضاءه|خل|حول|المخطط|mode|view|look|show|light|switch|make|plan/.test(n)||words<=3))&&!has(n,"زياره|موعد|visit|appointment")){r.run.push(()=>{try{window.setTOD(true).then(()=>window.todUI&&todUI())}catch(e){}});r.t.push(tr("أبشر طال عمرك، هذا المخطط بالليل.","Here is the plan at night."));r.chips.push(chipQ("رجّعه نهار","Back to day"));return r}
 if(has(n,"نهار|النهار|بالنهار|الصبح|day|daytime|daylight")&&(/وضع|منظر|ورني|رجع|رجعه|خل|حول|المخطط|mode|view|show|switch|back|make|plan/.test(n)||words<=3)){r.run.push(()=>{try{window.setTOD(false).then(()=>window.todUI&&todUI())}catch(e){}});r.t.push(tr("أبشر، رجّعت المخطط للنهار.","The plan is back in daylight."));return r}
  if(/(?:^| )(?:قرب|قربلي|كبر|كبرلي)(?: |$)|zoom in|closer/.test(n)){r.run.push(()=>{const v=map.getBoundingClientRect();zoomAt(1.6,v.width/2,v.height/2,500)});r.t.push(tr("قرّبت لك.","Zoomed in."));return r}
  if(/zoom out|(?:^| )(?:ابعد|بعد الكاميرا|صغر)(?: |$)/.test(n)){r.run.push(()=>{const v=map.getBoundingClientRect();zoomAt(.6,v.width/2,v.height/2,500)});r.t.push(tr("بعّدت لك.","Zoomed out."));return r}
  if(/(?:المشروع|المخطط|الخريطه) (?:كامل|كامله|كله|كلها)|whole (?:site|project|plan|map)|reset (?:the )?(?:view|map)|full (?:view|map|plan)|رجع(?:ني)? (?:للبدايه|للمخطط)/.test(n)){r.run.push(()=>{if(sel)deselect();fitSite(1000)});r.t.push(tr("هذا المخطط كاملًا.","Here is the whole plan."));return r}
 /* 6b "show me the map / masterplan" and "show me the location": the map itself, never the sales form */
 {const SH=/(?:^| )(?:وين|where is|where's|ورني|وريني|ورينا|اعرض|اعرضلي|افتح|افتحلي|شوف|اشوف|ابي اشوف|ودني|ودني ل|رجعني|ارجع|رجع|خلني اشوف|show|open|see|view|display|take me|go back|back to|bring up|pull up|let me see)(?: |$)/;
  const LOC=/(?:^| )(?:ال)?موقع(?: المشروع)?(?: علي الخريطه| بالخريطه)?$|الموقع علي الخريطه|الحي والخدمات|وش حوله|ايش حوله|location|neighbou?rhood|surroundings|what is (?:around|nearby)|nearby places|area map/;
  const MAP=/(?:^| )(?:ال|لل|ل|بال)?(?:خريطه|خارطه|ماب|ماستر ?بلان|مخطط عام|مخطط|المخطط العام)(?: |$)|(?:^| )(?:map|master ?plan|site ?plan|the plan|plan)(?: |$)/;
  const offPlan=/علي الخارطه|بيع الخارطه|off ?plan|floor ?plan|open ?plan|layout|kitchen|room|villa|house|home|فيلا|الفيلا|الفله|البيت|الدور|غرف|غرفه|مطبخ|داخل/.test(n);
  if(!unit&&!faceW&&!offPlan&&LOC.test(n)&&(SH.test(n)||words<=3)&&!/وين (?:موقع )?(?:المشروع|انارا)|where is (?:the project|anara)/.test(n)){r.t.push(tr("أبشر طال عمرك، أفتح لك صفحة الموقع: الحي والطرق والخدمات حول أنارا على الخريطة.","Opening the location page: the district, roads and places around Anara on the map."));r.run.push(()=>setTimeout(()=>{location.href="location.html?lang="+L},900));return r}
  if(!unit&&!faceW&&!offPlan&&MAP.test(n)&&(SH.test(n)||words<=3)){r.run.push(()=>{if(sel)deselect();fitSite(1000)});r.t.push(tr("أبشر، هذا المخطط العام كاملًا. المس أي قطعة وأعطيك تفاصيلها، أو قل لي وش تدوّر عليه وأصفّي لك.","Here is the whole masterplan. Tap any plot for its details, or tell me what you are looking for and I will filter it."));r.chips.push(chipQ("ورني فلل ضي المتاحة","Show available Dhai villas"),chipQ("فلل ركنية","Corner villas"));return r}}
}
 if(/(?:وين|اتجاه|جهه) (?:ال)?شمال|الشمال (?:وين|من وين)|اتجاه (?:المخطط|المشروع|القبله)|اتجاهات|which way is north|where is north|direction of (?:the )?(?:master ?plan|project|plan)|orientation of (?:the )?(?:master ?plan|project|plan)|compass/.test(n)&&!unit){const a=((S.north%360)+360)%360,i=Math.round(a/45)%8;
  r.t.push(tr(`الشمال في هذا المنظر باتجاه ${["أعلى الشاشة","أعلى يمين الشاشة","يمين الشاشة","أسفل يمين الشاشة","أسفل الشاشة","أسفل يسار الشاشة","يسار الشاشة","أعلى يسار الشاشة"][i]}، والبوصلة على المخطط تبيّنه وتبيّن اتجاه القبلة. وإذا تبي فلل بمدخل من اتجاه معيّن، قل لي الاتجاه وأصفّيها لك.`,`In this view, north points to the ${["top","top right","right","bottom right","bottom","bottom left","left","top left"][i]} of the screen. The compass on the plan shows it, along with the qibla direction. If you want villas with the entrance facing a particular way, tell me and I will filter them.`));r.chips.push(chipQ("فلل مدخلها من الشمال","Villas facing north"),chipQ("ورني المخطط من الأعلى","Show the plan from above"));return r}
 /* 7 saved, share, similar */
 if(/محفوظ|المحفوظه|المفضله|saved|favou?rites/.test(n)&&!/احفظ|save this/.test(n)){r.run.push(()=>$("#svOpen").click());r.t.push(tr("هذي القطع المحفوظة.","Here are your saved plots."));return r}
 if(/(?:^| )(?:احفظ|احفظها|احفظلي|save|bookmark)(?: |$)/.test(n)&&cu){r.run.push(()=>{if(sel!==cu.n)showPlot(cu.n,1);setTimeout(()=>{if($("#cSave").getAttribute("aria-pressed")!=="true")$("#cSave").click()},450)});r.t.push(tr(`حفظت لك القطعة ${nD(cu.n)}.`,`Plot ${nD(cu.n)} is saved.`));return r}
 if(/مشابه|مشابهه|زيها|مثلها|بديل|بدايل|similar|alternative|like this|like it/.test(n)&&cu){const ch=/ارخص|اقل|cheaper|less/.test(n),bg=/اكبر|اوسع|bigger|larger/.test(n);let sm=simOf(cu).map(x=>x[0].n);
  if(ch||bg){sm=U.filter(u=>u!==cu&&u.st==="a"&&u.ty===cu.ty&&u.xy&&cu.xy&&(!ch||(u.price&&cu.price&&u.price<cu.price))&&(!bg||u.area>cu.area)).map(u=>[u,Math.hypot(u.xy[0]-cu.xy[0],u.xy[1]-cu.xy[1])]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0].n);
   r.t.push(sm.length?tr(`هذي فلل متاحة من نفس نموذج القطعة ${nD(cu.n)} ${ch?"وبسعر أقل":""}${ch&&bg?" و":""}${bg?"وبأرض أكبر":""}، الأقرب لها أولًا.`,`These are available villas of the same model as plot ${nD(cu.n)}${ch?", at a lower price":""}${bg?", with a larger plot":""}, nearest first.`):tr("ما لقيت فيلا متاحة من نفس النموذج بهالشرط.","I could not find an available villa of the same model that fits."));r.cards.push(...sm);return r}if(sm.length){r.t.push(tr(`هذي قطع قريبة من القطعة ${nD(cu.n)} ومن النوع نفسه.`,`These plots are close to plot ${nD(cu.n)} and of the same type.`));r.cards.push(...sm.slice(0,3))}else r.t.push(tr("ما لقيت قطعًا مشابهة قريبة.","I could not find similar plots nearby."));return r}
 /* 8 questions about one plot */
 if(cu&&plotQ){const ask={price:/سعر|بكم|كم (?:قيمه|قيمتها)|price|cost|how much/,status:/متاح|متاحه|محجوز|مباع|حالتها|حاله|available|reserved|sold|status|taken/,land:/مساحه (?:ال)?ارض|الارض|ارضها|land|plot (?:size|area)/,nsa:/بيعيه|البيعيه|مسطح|بناء|saleable|built|bua|living area/,area:/مساحه|مساحتها|كم متر|area|size|how big/,beds:/غرف|غرفه|bed/,face:/واجه|مدخل|اتجاه|تفتح|شمالي|facing|entrance|orientation|which way/,street:/شارع|street|road/,park:/موقف|مواقف|parking/,zone:/اي حي|وين تقع|في اي|which district|where is it/,near:/قريب|قرب|جنب|حول|يبعد|تبعد|المسافه|بعدها|near|close|around|nearby|how far|distance|far from/,type:/اي نموذج|وش نوع|نوعها|which (?:model|type)|what type/,info:/معلومات|تفاصيل|(?:وش|عطني|كلمني|قل لي) عنها|details|about (?:it|this|that|the plot|the villa|plot)|tell me about|info/};
  const hit=Object.keys(ask).filter(k=>ask[k].test(n));const ext=hit.length===1&&hit[0]==="near"&&!s.nr.size&&know(n).length>0;
  if(hit.length&&!s.sup&&!ext){const u=cu;if(sel!==u.n)r.run.push(()=>showPlot(u.n));lastPlot=u.n;const p=[];
   for(const k of hit){
    if(k==="price")p.push(shown(u)?tr(`سعر القطعة ${nD(u.n)} ${N(u.price)} ر.س طال عمرك، وخطط الدفع عند فريق مبيعات أنارا.`,`Plot ${nD(u.n)} is listed at SAR ${N(u.price)}. Payment plans are with the Anara sales team.`):u.st==="s"?tr(`القطعة ${nD(u.n)} مباعة طال عمرك. تبي أرشّح لك فلل مشابهة متاحة؟`,`Plot ${nD(u.n)} is sold. Would you like similar available villas?`):tr(`سعر القطعة ${nD(u.n)} عند فريق مبيعات أنارا، أحوّلك لهم الحين.`,`The price of plot ${nD(u.n)} is with the Anara sales team. I'll connect you now.`));
    else if(k==="status")p.push(POL.status?tr(`القطعة ${nD(u.n)} ${T.ar.st[u.st]} حاليًا${u.st==="a"?"، وفريق المبيعات يأكد لك الحجز":u.st==="s"?". تبي أرشّح لك فلل مشابهة متاحة؟":""}${u.st==="s"?"":"."}`,`Plot ${nD(u.n)} is currently ${T.en.st[u.st].toLowerCase()}${u.st==="a"?", and the sales team confirms the booking":u.st==="s"?". Would you like similar available villas?":""}${u.st==="s"?"":"."}`):tr(`حالة القطعة ${nD(u.n)} ظاهرة لك في بطاقتها. التوفر يتغير، وفريق المبيعات يأكده لك.`,`The status of plot ${nD(u.n)} is shown on its card. Availability changes, so the sales team confirms it.`));
    else if(k==="land"||(k==="area"&&!hit.includes("land")&&!hit.includes("nsa")))p.push(tr(`مساحة أرض القطعة ${nD(u.n)} ${fL(u.area)} م²${k==="area"?`، والمساحة البيعية ${nsaS(u,1)} م²`:""}.`,`Plot ${nD(u.n)} has a land area of ${fL(u.area)} m²${k==="area"?` and a saleable area of ${nsaS(u,1)} m²`:""}.`));
    else if(k==="nsa")p.push(tr(`المساحة البيعية للقطعة ${nD(u.n)} ${nsaS(u,1)} م².`,`The saleable area of plot ${nD(u.n)} is ${nsaS(u,1)} m².`));
    else if(k==="beds")p.push(tr(`${vName(u.ty)} فيها ${bedS(u)} غرف نوم.`,`The ${vName(u.ty)} has ${bedS(u)} bedrooms.`));
    else if(k==="face")p.push(u.face?tr(`مدخل القطعة ${nD(u.n)} من ${faceN(u.face)}.`,`Plot ${nD(u.n)} has its entrance facing ${faceN(u.face).toLowerCase()}.`):tr("ما عندي اتجاه مؤكد لهذي القطعة.","I do not have a confirmed orientation for this plot."));
    else if(k==="street")p.push(u.front?tr(`الشارع الأمامي للقطعة ${nD(u.n)} عرضه ${fA(u.front)} م${u.side?`، والجانبي ${fA(u.side)} م`:""}.`,`Plot ${nD(u.n)} fronts ${/^(?:8|11|18)\b/.test(String(fA(u.front)))?"an":"a"} ${fA(u.front)} m street${u.side?`, with a ${fA(u.side)} m side street`:""}.`):tr("ما عندي عرض الشارع لهذي القطعة.","I do not have the street width for this plot."));
    else if(k==="park")p.push(tr(`القطعة ${nD(u.n)} لها ${u.park===1?"موقف واحد":u.park===2?"موقفان":u.park+" مواقف"}، والمواقف خارجية أمام الفيلا.`,`Plot ${nD(u.n)} has ${u.park} parking space${u.park>1?"s":""}, outside in front of the villa.`));
    else if(k==="zone")p.push(tr(`القطعة ${nD(u.n)} في الحي ${ZA[u.z]}.`,`Plot ${nD(u.n)} is in the ${ZN[u.z][0]} district.`));
    else if(k==="near"&&s.nr.size&&u.nr){p.push([...s.nr].map(a=>{const m=u.nr[a],C=amNear(a)[0].toUpperCase()+amNear(a).slice(1);return m<15?tr(`${amNear(a)} على بعد خطوات من القطعة ${nD(u.n)}.`,`${C} is steps away from plot ${nD(u.n)}.`):tr(`${amNear(a)} يبعد عن القطعة ${nD(u.n)} حوالي ${r5(m)} م.`,`${C} is about ${r5(m)} m from plot ${nD(u.n)}.`)}).join(" "))}
    else if(k==="near"){const nl=nearList(u,4);p.push(nl.length?tr(`أقرب شي للقطعة ${nD(u.n)}: `+nl.map(([a,m])=>`${amName(a)} ${m<15?"على بعد خطوات":"حوالي "+r5(m)+" م"}`).join("، ")+".",`Closest to plot ${nD(u.n)}: `+nl.map(([a,m])=>`${amName(a)} ${m<15?"steps away":"about "+r5(m)+" m"}`).join(", ")+"."):tr("ما عندي المسافات لهذي القطعة.","I do not have distances for this plot."))}
    else if(k==="type")p.push(tr(`القطعة ${nD(u.n)} عليها ${vName(u.ty)}.`,`Plot ${nD(u.n)} holds a ${vName(u.ty)}.`));
    else if(k==="info")p.push(plotFacts(u))}
   r.t.push([...new Set(p)].join(" "));r.cards.push(u.n);return r}}
 {const set=(cmp.length>=2?[...cmp]:recent.slice(-2)).map(x=>byN[x]).filter(Boolean);
  if(s.sup&&set.length>=2&&/ايهم|ايهما|اي وحده|اي واحده|مين فيهم|فيهم|بينهم|which (?:one|is|of)|of (?:them|the two)/.test(n)){const key={cheap:u=>u.price||9e9,exp:u=>-(u.price||0),big:u=>-u.area,small:u=>u.area,near:u=>u.nr&&s.supAm?u.nr[s.supAm]:9e9}[s.sup];const b=set.slice().sort((x,y)=>key(x)-key(y))[0];
   const line=u=>s.sup==="cheap"||s.sup==="exp"?(shown(u)?tr(`القطعة ${nD(u.n)} بسعر ${N(u.price)} ر.س`,`plot ${nD(u.n)} at SAR ${N(u.price)}`):tr(`القطعة ${nD(u.n)} سعرها عند المبيعات`,`plot ${nD(u.n)} priced by the sales team`)):tr(`القطعة ${nD(u.n)} أرضها ${fL(u.area)} م²`,`plot ${nD(u.n)} with ${fL(u.area)} m² of land`);
   {const kv=set.map(key);if(kv.every(v=>v===kv[0])){r.t.push(tr(`متساويتان في هذا: ${set.map(line).join("، و")}.`,`They are equal on that: ${set.map(line).join(", ")}.`));return r}}
   r.t.push(tr(`بينهم، ${{cheap:"الأرخص",exp:"الأغلى",big:"الأكبر أرضًا",small:"الأصغر أرضًا",near:"الأقرب"}[s.sup]} القطعة ${nD(b.n)}. ${set.map(line).join("، و")}.`,`Of these, plot ${nD(b.n)} is the ${{cheap:"cheapest",exp:"most expensive",big:"largest",small:"smallest",near:"closest"}[s.sup]}: ${set.map(line).join(", ")}.`));r.run.push(()=>showPlot(b.n));r.cards.push(b.n);return r}}
 /* 9 best match */
 if(s.sup){const tmp=slots(n);const pool=U.filter(u=>u.st==="a"&&(!tmp.ty.size||tmp.ty.has(u.ty))&&(!tmp.zn||u.z===tmp.zn)&&(!tmp.fc.size||tmp.fc.has(u.face))&&(!tmp.corner||u.corner)&&(s.sup==="near"||!tmp.nr.size||[...tmp.nr].every(k=>nearOK(u,k))));
  /* "the biggest" right after a search: pick among the villas found */
  if(lastWasFilter&&!tmp.k&&!s.plots.length){const ol=onList(),oa=ol.filter(u=>u.st==="a");if(oa.length){pool.length=0;pool.push(...oa);window.__fromFound=1}}
  const FF=window.__fromFound;window.__fromFound=0;const key={cheap:u=>u.price||9e9,exp:u=>-(u.price||0),big:u=>-u.area,small:u=>u.area,near:u=>u.nr?u.nr[s.supAm]:9e9}[s.sup];const ranked=pool.slice().sort((a,b)=>key(a)-key(b)),best=ranked[0];
  if(best){const sc=[tmp.ty.size===1?vName([...tmp.ty][0]):"",tmp.zn?tr("الحي "+ZA[tmp.zn],ZN[tmp.zn][0]+" district"):"",tmp.corner?tr("ركنية","corner"):""].filter(Boolean).join(tr("، ",", "));
   {const top=ranked.slice(0,3).map(u=>u.n);r.run.push(()=>top.length>1?spotPlots(top.slice().reverse(),"",{quick:1,hold:1700,done:()=>showPlot(best.n)}):showPlot(best.n));lastList=top;lastIdx=0}lastPlot=best.n;
   r.t.push(({cheap:()=>tr(`هذي القطعة ${best.n}، أقل سعر ${FF?"بين الفلل المتاحة اللي لقيتها لك":"بين الفلل المتاحة"}${sc?" ("+sc+")":""}${shown(best)?": "+N(best.price)+" ر.س":""}. تبي تدخلها بجولة 360° أو أسجّل اهتمامك؟`,`This is plot ${best.n}, the lowest price ${FF?"among the available villas I found":"among the available villas"}${sc?" ("+sc+")":""}${shown(best)?": SAR "+N(best.price):""}. Would you like the 360° tour, or shall I register your interest?`),
    exp:()=>tr(`هذي القطعة ${best.n}، أعلى سعر ${FF?"بين الفلل المتاحة اللي لقيتها لك":"بين الفلل المتاحة"}${sc?" ("+sc+")":""}${shown(best)?": "+N(best.price)+" ر.س":""}.`,`This is plot ${best.n}, the highest price ${FF?"among the available villas I found":"among the available villas"}${sc?" ("+sc+")":""}${shown(best)?": SAR "+N(best.price):""}.`),
    big:()=>tr(`هذي القطعة ${best.n}، أكبر مساحة أرض ${FF?"بين الفلل المتاحة اللي لقيتها لك":"بين الفلل المتاحة"}${sc?" ("+sc+")":""}: ${fA(best.area)} م².`,`This is plot ${best.n}, the largest land area ${FF?"among the available villas I found":"among the available villas"}${sc?" ("+sc+")":""}: ${fA(best.area)} m².`),
    small:()=>tr(`هذي القطعة ${best.n}، أصغر مساحة أرض ${FF?"بين الفلل المتاحة اللي لقيتها لك":"بين الفلل المتاحة"}${sc?" ("+sc+")":""}: ${fA(best.area)} م².`,`This is plot ${best.n}, the smallest land area ${FF?"among the available villas I found":"among the available villas"}${sc?" ("+sc+")":""}: ${fA(best.area)} m².`),
    near:()=>tr(`هذي القطعة ${best.n}، أقرب فيلا متاحة إلى ${amAny(s.supAm)}${sc?" ("+sc+")":""}، ${dist(best.nr[s.supAm])}.`,`This is plot ${best.n}, the closest available villa to ${amAny(s.supAm)}${sc?" ("+sc+")":""}, ${dist(best.nr[s.supAm])}.`)})[s.sup]());
   r.cards.push(...ranked.slice(0,3).map(u=>u.n));if(ranked.length>1)r.t.push(tr("وتحتها الخيارات اللي بعدها مباشرة.","The next closest options are listed below it."));return r}
  r.t.push(tr("ما لقيت فيلا متاحة بهالمواصفات.","I could not find an available villa that matches."));return r}
 /* 10 district */
 if(s.zn&&s.k===1&&!unit){r.run.push(()=>goZone(s.zn));r.t.push(tr(`أبشر، هذا الحي ${ZA[s.zn]}.`,`Here is the ${ZN[s.zn][0]} district.`));return r}
 if(s.amb&&s.k===0&&!unit){pendAmb=s.amb;r.t.push(tr(`تقصد الحي ${ZA[s.amb]}، ولا الفلل اللي مدخلها من ${faceN(s.amb)}؟`,`Do you mean the ${ZN[s.amb][0]} district, or villas with the entrance facing ${faceN(s.amb).toLowerCase()}?`));r.chips.push(chipQ("الحي","The district"),chipQ("المدخل","The entrance"));return r}
 if(s.amb){s.fc.add(s.amb);s.k++}
 const bareDir=s.fc.size===1&&!faceW&&!s.zn?{N:"NW",W:"NW",NW:"NW",S:"SE",E:"SE",SE:"SE"}[[...s.fc][0]]:"";
 if(/رقم (?:ال)?قطعه|plot number/.test(n)&&!s.plots.length){r.t.push(sel?tr(`رقم القطعة ${sel}.`,`The plot number is ${sel}.`):tr("اضغط على أي فيلا في المخطط ويظهر لك رقم قطعتها، أو عطني الرقم وأوديك لها.","Tap any villa on the plan to see its plot number, or give me the number and I will take you there."));return r}
 if(s.ty.size===1&&!s.plots.length&&/(?:مساحه|مساحات|حجم|كم) (?:ال)?(?:ارض|اراضي)|land (?:size|area)|plot (?:size|area)s?|size of the (?:land|plot)/.test(n)){const k=[...s.ty][0],ar=U.filter(u=>u.ty===k).map(u=>u.area).filter(Boolean);if(ar.length){const a=Math.min(...ar),b=Math.max(...ar);r.t.push(a===b?tr(`أراضي ${vName(k)} مساحتها ${fA(a)} م².`,`${vName(k)} plots are ${fA(a)} m².`):tr(`أراضي ${vName(k)} تبدأ من ${fA(a)} م² وتوصل إلى ${fA(b)} م² حسب القطعة، والمساحة البيعية ثابتة حسب النموذج.`,`${vName(k)} plots range from ${fA(a)} m² to ${fA(b)} m² depending on the plot; the saleable area is fixed by the model.`));r.chips.push(chipQ("أكبر أرض "+V[k].ar,"Biggest "+V[k].en+" plot"),chipQ("ورني فلل "+V[k].ar,"Show "+V[k].en+" villas"));return r}}
 if(/(?:^| )(?:شارك|شاركها|مشاركه|ارسلها|share)(?= |$)/.test(n)&&!/بروشور|brochure/.test(n)){if(cu){r.run.push(()=>{if(sel!==cu.n)showPlot(cu.n,1);setTimeout(()=>{const b=$("#cShare");b&&b.click()},sel===cu.n?0:700)});r.t.push(tr(`أبشر، هذي مشاركة القطعة ${nD(cu.n)}.`,`Sure, sharing plot ${nD(cu.n)}.`))}else r.t.push(tr("اختر القطعة اللي تبي تشاركها أول، أو عطني رقمها.","Pick the plot you want to share first, or give me its number."));return r}
 if(s.ty.size&&s.k===1&&!find&&!s.bedsF&&/غرف|غرفه|bed|مساحه|بيعيه|area|size|how big|معلومات|تفاصيل|(?:^| )عن(?: |$)|about|tell me|details|مواصفات|specs/.test(n)){const ks=[...s.ty];r.t.push(ks.map(typeInfo).join(tr("؛ ","; "))+tr(". والفيلا ثلاثة أدوار.",". The villa has three floors."));r.chips.push(...ks.map(k=>({l:tr("جولة "+V[k].ar,V[k].en+" tour"),a:"tourT:"+k})),chipQ("ورني فلل "+V[ks[0]].ar,"Show "+V[ks[0]].en+" villas"));return r}
 {const Kp=!s.pr&&s.k>0&&s.k===(s.ty.size?1:0)+(s.st.size?1:0)&&!find?know(n,s.ty).find(x=>x.price):null;
  if(Kp){r.t.push(Kp.t);if(s.ty.size)r.chips.push(...[...s.ty].map(k=>chipQ("ورني فلل "+V[k].ar+" المتاحة","Show available "+V[k].en+" villas")));r.chips.push(...Kp.chips);return r}}
 if(/شارع (?:ال)?(?:رييسي|تجاري|عام)|(?:ال)?شوارع الرييسيه|main (?:street|road)|high street/.test(n)){r.t.push(tr("ما عندي تصنيف للشارع الرئيسي على المخطط طال عمرك، لكن أقدر أصفّي لك الفلل حسب عرض الشارع الأمامي: 18 م، 20 م، أو أعرض من 20 م.","I do not have a main-street classification on the plan, but I can filter villas by the width of the street in front: 18 m, 20 m, or wider than 20 m."));r.chips.push(chipQ("فلل على شارع 20","Villas on a 20 m street"),chipQ("فلل على شارع عريض","Villas on a wide street"));return r}
 if(!unit&&!sel&&/(?:وين|فين) (?:ال)?(?:مدخل|بوابه|مداخل)|مدخل (?:المشروع|انارا)|بوابه المشروع|(?:project|main) (?:entrance|gate)|where is the (?:entrance|gate)/.test(n)){r.run.push(()=>setView("01"));r.t.push(tr("أنارا على طريق الدمام طال عمرك، وهذا المخطط من جهة طريق الدمام. وتفاصيل المداخل يأكدها لك فريق المبيعات.","Anara sits on Dammam Road, and this is the plan seen from the Dammam Road side. The sales team can confirm the entrance details."));r.chips.push(SALES());return r}
 if(/كيف (?:اوصل|اجي|اروح|نوصل|الوصول)|الطريق (?:ل|الي) (?:المشروع|انارا)|لوكيشن|وصف الموقع|الاتجاهات|directions|how (?:do i|to|can i) (?:get|reach)|route to|google maps|location pin/.test(n)){r.t.push(tr("أنارا في حي الوسام شرق الرياض، على طريق الدمام. صفحة الموقع فيها الخريطة والاتجاهات، تفضّل.","Anara is in Al Wesam district, east Riyadh, on Dammam Road. The location page has the map and directions."));r.chips.push({l:tr("افتح صفحة الموقع","Open the location page"),a:"href:location.html"});return r}
 /* "narrow it down": ask what to add */
 if(!s.k&&/(?:^| )(?:ضيق|ضيقه|ضيقها|ضيقلي|اضيق|نضيق|حدد|narrow|refine)(?: |$)/.test(n)&&words<=4){r.t.push(tr("أبشر طال عمرك، وش أضيف للبحث؟","Sure. What should I add to the search?"));r.chips.push(chipQ("المتاحة فقط","Available only"),chipQ("الركنية فقط","Corner only"),chipQ("على شارع 20","On a 20 m street"),chipQ("قريبة من مسجد","Near a mosque"));return r}
 /* street widths for the villas in view */
 if(!s.plots.length&&!sel&&!s.k&&/(?:كم|وش|ايش) (?:عرض )?(?:ال)?(?:شارع|شوارع)|(?:عرض|عروض) (?:ال)?(?:شارع|شوارع)|علي (?:شارع|شوارع) كم|(?:شارع|شوارع)ها كم|how wide (?:is|are) (?:the )?streets?|street widths?|what street/.test(n)){const l=(lastWasFilter&&onList().length?onList():U).filter(u=>u.front);const g={};l.forEach(u=>{const k=fA(u.front);g[k]=(g[k]||0)+1});const ks=Object.keys(g).sort((a,b)=>g[b]-g[a]).slice(0,2).sort((a,b)=>a-b),rest=l.length-ks.reduce((x,k)=>x+g[k],0);
  r.t.push(tr(`الشوارع الأمامية ${lastWasFilter?"للفلل اللي صفّيتها":"في أنارا"}: `+ks.map(k=>`${k} م (${N(g[k])} فيلا)`).join("، ")+(rest?`، والباقي (${N(rest)}) على شوارع أخرى`:"")+".",`Front street widths ${lastWasFilter?"for the villas shown":"in Anara"}: `+ks.map(k=>`${k} m (${N(g[k])} villas)`).join(", ")+(rest?`, and ${N(rest)} on other streets`:"")+"."));r.chips.push(...ks.map(k=>chipQ("على شارع "+k,"On a "+k+" m street")));return r}
 /* working from home */
 if(/(?:اشتغل|اعمل|شغلي) (?:من|في) (?:البيت|المنزل)|غرفه مكتب|مكتب (?:منزلي|بالبيت|في البيت)|home office|work(?:ing)? from home|study room/.test(n)&&!s.plots.length){r.t.push(tr("فيلا شروق فيها مكتب منزلي في الدور الأرضي، وغرف النوم كلها فوق بعيدة عنه.","The Shurooq villa has a home office on the ground floor, with all the bedrooms upstairs, away from it."));r.chips.push({l:tr("ادخل جولة شروق 360°","Open the Shurooq 360° tour"),a:"tourT:A"},chipQ("ورني فلل شروق المتاحة","Show available Shurooq villas"));return r}
 /* 11 filters */
 const countQ=/(?:^| )كم (?:عدد|باقي|بقي)|عدد (?:ال)?(?:فلل|قطع|وحدات)|how many/.test(n)&&!/غرف|bed|دور|floor|حي|district/.test(n)&&s.k===0;
 const amenOnly=s.k>0&&s.k===s.nr.size&&!unit&&!has(n,NEARW);
 if(s.k>0&&!amenOnly&&!countQ&&(unit||find||refine||lastWasFilter||s.k>=2||s.pr||s.ar)){
  const K=know(n,s.ty).filter(x=>x.sens&&!s.pr);
  const follow=/(?:^| )(?:منها|منهم|من (?:هذي|هذه|هذا|هذول|هاذي|هالـ?) ?|من ?(?:ال|هال)(?:خيارات|تصفيه|نتايج|نتائج|قائمه|فلل)|فقط|بس|لا هنت|of (?:them|these|those)|from (?:these|those|them)|among (?:them|these)|only|ones|those|these|just)(?= |$)/.test(n)||/^ ?(?:only|just) /.test(n);const refined=!!(refine||(lastWasFilter&&(follow||(!unit&&!find&&words<=3))));if(!refined)fReset();fSet._m=refined;fSet(s);fSet._m=0;
  if(s.fc.size&&![...s.fc].some(f=>U.some(u=>u.face===f))){fReset();r.t.push(tr(`ما فيه فلل مدخلها من ${[...s.fc].map(faceN).join(" أو ")} في أنارا.`,`There are no villas with the entrance facing ${[...s.fc].map(faceN).join(" or ").toLowerCase()} in Anara.`));return r}
  U.forEach(u=>u.on=match(u));let m=onList().length;if(!m&&refined&&!refine){fReset();fSet(s);U.forEach(u=>u.on=match(u));m=onList().length}lastWasFilter=1;
  if(!m){const d=fDesc();fReset();r.run.push(fApply);r.t.push(tr(`ما لقيت فلل بهالمواصفات (${d}). خفّف الشروط شوي وأدوّر لك من جديد.`,`No villas match (${d}). Loosen the conditions and I will search again.`));lastWasFilter=0;return r}
  r.run.push(()=>{if(sel)deselect();fApply();const l=onList();if(l.length>=2&&l.length<=6)spotPlots(l.map(u=>u.n),"",{hold:1700});else fitOn()});lastList=onList().slice(0,40).map(u=>u.n);lastIdx=-1;
  const mv=onList().length;/* one record per villa */const cnt=mv===1?tr("فيلا واحدة","1 villa"):mv===2?tr("فيلتين","2 villas"):tr(`${N(mv)} ${mv<=10?"فلل":"فيلا"}`,`${N(mv)} villas`);
  r.t.push(tr(`أبشر، صفّيت لك المخطط: ${fDesc()}. لقيت ${cnt} مطابقة، وهي ظاهرة لك الحين${m<=3?"":". تبي أضيّق البحث أكثر أو أفتح لك القائمة؟"}${m<=3?".":""}`,`Done. The plan is filtered: ${fDesc()}. I found ${cnt}, showing on the plan now.${m<=3?"":" Shall I narrow it further or open the list?"}`)+(K.length&&!K[0].price?" "+K[0].t:""));
  if(m<=3)r.cards.push(...onList().slice(0,3).map(u=>u.n));
  if(bareDir)r.chips.push(chipQ("أقصد الحي "+ZA[bareDir],"I mean the "+ZN[bareDir][0]+" district"));
  r.chips.push({l:tr("عرض القائمة","Show the list"),a:"list"},{l:tr("إعادة الضبط","Reset"),a:"reset"});return r}
 lastWasFilter=0;
 /* 12 knowledge */
 const K=know(n,s.ty);
 /* villa models */
 if(s.ty.size&&!K.length){const ks=[...s.ty];r.t.push(ks.map(typeInfo).join(tr("؛ ","; "))+tr(". والفيلا ثلاثة أدوار.",". The villa has three floors."));r.chips.push(...ks.map(k=>({l:tr("جولة "+V[k].ar,V[k].en+" tour"),a:"tourT:"+k})),...ks.slice(0,1).map(k=>chipQ("ورني فلل "+V[k].ar,"Show "+V[k].en+" villas")));return r}
 if(/نماذج|النماذج|انواع|الانواع|models|villa types|types of villa|(?:the|what|which) types|^ ?types ?$/.test(n)&&!K.length){r.t.push(["A","D","F"].map(typeInfo).join(tr("؛ ","; "))+tr(". وكل الفلل ثلاثة أدوار.",". Every villa has three floors."));r.chips.push(...tourChips());return r}
 /* amenity inside Anara */
 if(s.nr.size&&(amenOnly||!K.length)&&!K.some(x=>x.id==="park")){const ks=[...s.nr];const c=flyOK(ks[0]);r.run.push(()=>{const it=amItems(ks.filter(flyOK));if(it.length){if(sel)deselect();spot(it,amName(ks[0]))}else flyAm(ks[0])});const cntA=c?S.am[ks[0]].length:0,many=cntA>1;r.t.push(many&&ks[0]==="mosque"?tr(`في أنارا ${cntA} مساجد. خلّني أمر بك عليها واحد واحد على المخطط.`,`Anara has ${cntA} mosques. Let me take you to each one on the plan.`):many?tr(`${amThe(ks[0])} في أنارا في ${cntA} مواقع. خلّني أمر بك عليها على المخطط.`,`Anara has ${amThe(ks[0])} in ${cntA} places. Let me take you through them on the plan.`):c?tr(`${amThe(ks[0])} في أنارا، وهذا مكانه على المخطط.`,`Anara has ${amThe(ks[0]).replace("the ","a ")}. Here it is on the plan.`):tr(`${amThe(ks[0])} من مرافق أنارا.`,`${amThe(ks[0])[0].toUpperCase()+amThe(ks[0]).slice(1)} is part of Anara.`));r.chips.push(chipQ("ورني الفلل القريبة من "+AMT[ks[0]],"Show villas near "+("the "+T.en.am[ks[0]].toLowerCase())));return r}
 if(K.length){if(K.every(k=>k.off))r.off=1;K.forEach(k=>{r.t.push(k.t);if(k.chips)r.chips.push(...k.chips);if(k.run)r.run.push(k.run)});if(K.some(k=>k.greet))r.chips.push(...starters());return r}
 if(/كم (?:غرفه|غرف)|عدد (?:ال)?غرف|how many (?:bed ?)?rooms|number of (?:bed ?)?rooms/.test(n)){r.t.push(tr("عدد غرف النوم حسب النموذج: شروق 5 غرف، ضي 4 غرف، وفجر دوبلكس كل وحدة فيه 5 غرف. أي نموذج يناسبك؟","Bedrooms by model: Shurooq has 5, Dhai has 4, and Fajr is a duplex with 5 in each unit. Which model suits you?"));r.chips.push(chipQ("فلل 4 غرف","4 bedroom villas"),chipQ("فلل 5 غرف","5 bedroom villas"));return r}
 if(/دوره مياه|دورات|حمام|حمامات|مطبخ|مجلس|مقلط|صاله|خادمه|شغاله|سواق|سايق|غسيل|مخزن|مستودع|درج|سطح|بلكونه|تراس|ملحق|غرفه (?:نوم|طعام|جلوس)|bathroom|toilet|kitchen|majlis|living room|dining|maid|driver|laundry|storage|stairs|roof|balcon|terrace|bedroom/.test(n)){const k=cu?cu.ty:null;r.t.push(tr("تفاصيل الغرف من الداخل تشوفها في جولة 360° لكل نموذج، والمساعد داخل الجولة يجاوبك عن كل غرفة ومقاسها. "+(k?`تبي أفتح لك جولة ${vName(k)}؟`:"أي نموذج تبي تدخله؟"),"The rooms inside are best seen in each model's 360° tour, where the tour assistant answers about every room and its size. "+(k?`Shall I open the ${vName(k)} tour?`:"Which model would you like to step into?")));r.chips.push(...(k?[{l:tr("جولة "+V[k].ar,V[k].en+" tour"),a:"tourT:"+k,y:1}]:tourChips()));return r}
 if(/احسن|افضل|انصحني|تنصحني|تنصح|وش رايك|ايش رايك|الانسب|يناسبني|best|recommend|which (?:model|villa|one) should|advise|suits me|right for me/.test(n)){r.weak=1;r.t.push(tr("الأنسب يعتمد على احتياجك طال عمرك. قل لي كم غرفة نوم تحتاج وكم ميزانيتك تقريبًا، وأرشّح لك من المتاح على المخطط.","The right one depends on what you need. Tell me how many bedrooms you need and your rough budget, and I will suggest from what is available on the plan."));r.chips.push(chipQ("فلل 4 غرف","4 bedroom villas"),chipQ("فلل 5 غرف","5 bedroom villas"),chipQ("ميزانيتي مليونين","My budget is 2 million"));return r}
 if(!s.plots.length&&(unit||/عندكم|المتوفر|الخيارات|options|what do you have|what have you got/.test(n))&&words<=5&&(find||/وش|ايش|what/.test(n))){r.t.push(tr("أبشر. في أنارا ثلاثة نماذج: شروق وفجر بخمس غرف نوم، وضي بأربع غرف. عشان أرشّح لك الأنسب: كم غرفة تحتاج، وكم ميزانيتك تقريبًا؟","Sure. Anara has three models: Shurooq and Fajr with five bedrooms, and Dhai with four. To suggest the right one: how many bedrooms do you need, and what is your rough budget?"));r.chips.push(chipQ("ورني الفلل المتاحة","Show available villas"),chipQ("فلل 4 غرف","4 bedroom villas"),chipQ("فلل 5 غرف","5 bedroom villas"),chipQ("ميزانيتي مليونين","My budget is 2 million"));return r}
 if(/كم (?:يبعد|تبعد|المسافه)|يبعد عن|بعيد عن|how far|distance (?:to|from)|how long to/.test(n)){r.weak=1;r.t.push(tr("ما عندي وقت مؤكد لهذي الوجهة طال عمرك. اللي عندي بالسيارة تقريبًا: جامعة نايف 15 دقيقة، نادي الفروسية 16، بارك أفينيو مول 17، غرناطة مول 21، مستشفى سليمان الحبيب 22، ومطار الملك خالد 23 دقيقة. وصفحة الموقع فيها الخريطة كاملة.","I do not have a confirmed time for that destination. What I have, by car, approximately: Naif University 15 minutes, the equestrian club 16, Park Avenue Mall 17, Granada Mall 21, Sulaiman Al Habib Hospital 22, and King Khalid Airport 23 minutes. The location page has the full map."));r.chips.push({l:tr("افتح صفحة الموقع","Open the location page"),a:"href:location.html"});return r}
 /* 13 a plot number alone */
 if(s.plots.length){const u=byN[s.plots[0]];r.run.push(()=>showPlot(u.n));lastPlot=u.n;r.t.push(tr("أبشر. ","Here you go. ")+plotFacts(u)+(POL.status?tr(` وهي ${T.ar.st[u.st]} حاليًا${shown(u)?"، وسعرها "+N(u.price)+" ر.س":""}.`,` It is currently ${T.en.st[u.st].toLowerCase()}${shown(u)?", listed at SAR "+N(u.price):""}.`):"")+tr(" تبي تدخلها بجولة 360°، أو أقارنها بقطعة ثانية؟"," Would you like the 360° tour, or shall I compare it with another plot?"));r.cards.push(u.n);return r}
 {const m=n.match(/(?:^| )(\d{3,5})(?= |$)/);if(m&&(/قطعه|قطعة|رقم|plot|number|unit|فيلا|villa/.test(n)||words<=2)){r.t.push(tr(`ما فيه قطعة برقم ${m[1]} على المخطط. تأكد من الرقم طال عمرك.`,`There is no plot ${m[1]} on the plan. Please check the number.`));return r}}
 if(!cu&&words<=8&&(has(n,"هذي|هذا|هذه|هاذي|ذي|هالقطعه|هالفيلا|this|it|this one|that one")||/سعرها|مساحتها|واجهتها|احفظها|شاركها/.test(n))){r.t.push(tr("أي قطعة تقصد طال عمرك؟ اخترها من المخطط أو عطني رقمها.","Which plot do you mean? Pick it on the plan or give me its number."));r.chips.push(chipQ("ورني الفلل المتاحة","Show available villas"),chipQ("وش أرخص فيلا؟","What is the cheapest villa?"));return r}
 /* 14 land area and price without a plot */
 if(/مساحه|كم متر|area|size|how big/.test(n)){r.t.push(tr(`المساحة البيعية حسب النموذج تقريبًا: شروق 389 م²، ضي 275 م²، وفجر دوبلكس 346 م² لكل فيلا (692 م² للدوبلكس كامل). ومساحة الأرض تختلف من قطعة لأخرى، من ${N(LIM.ar[0])} إلى ${N(LIM.ar[1])} م². عطني رقم القطعة وأعطيك مساحتها بالضبط، أو قل لي المساحة اللي تبيها وأصفّي لك.`,`Saleable area by model, approximately: Shurooq 389 m², Dhai 275 m², and Fajr duplex 346 m² for each villa (692 m² for the whole duplex). Land area differs from plot to plot, from ${N(LIM.ar[0])} to ${N(LIM.ar[1])} m². Give me a plot number for its exact area, or tell me the size you want and I will filter.`));r.chips.push(chipQ("أرض أكبر من 400 متر","Land over 400 sqm"));return r}
 return null}
function flyOK(k){return !!(S&&S.am&&S.am[k]&&S.am[k].length)}
function starters(){return [chipQ("ورني فلل ضي","Show Dhai villas"),chipQ("فلل ركنية قريبة من مسجد","Corner villas near a mosque"),chipQ("وين المشروع؟","Where is the project?"),chipQ("قارن بين النماذج","Compare the models"),chipQ("سجّل اهتمامي","Register my interest")]}


const ALIAS=[[/^(?:رجع|رجعلي|رجعها|رجعه)(?: لي)? (?:كل شي|كل شيء|المخطط|الخريطه|زي ما كان|زي اول)$|^شيل كل شي$|^ورني الكل$/,"امسح الفلاتر","clear filters"],
 [/(?:دور|لف|حرك|دوّر) (?:لي )?(?:ال)?(?:مخطط|خريطه|منظر|كاميرا)|rotate(?: the)? (?:plan|map|view|camera|masterplan)|turn the (?:plan|map)|^spin/,"غير الزاويه","change the view"],
 [/^(?:بعد|ابعد شوي|بعد شوي|صغر شوي|ابعد الكاميرا|بعّد)$/,"ابعد","zoom out"],[/^(?:قرب شوي|قرب اكثر|كبر شوي|قرّب)$/,"قرب","zoom in"],
 [/^(?:only |just )?available(?: only| ones| villas| units)?$|^(?:what|which)(?: is| are| villas are)? available$|^(?:ال)?متاح(?:ه)?(?: بس| فقط)?$|^(?:وش|ايش) (?:ال)?متاح(?:ه)?$/,"ورني الفلل المتاحه","show available villas"],
 [/^how many (?:are |villas (?:are )?|were |have been )?sold$/,"ورني الفلل المباعه","show sold villas"],[/^how many (?:are |villas (?:are )?)?reserved$/,"ورني الفلل المحجوزه","show reserved villas"],
 [/كم (?:نوع|نموذج|موديل)|how many (?:types|models)/,"ايش انواع الفلل","what villa types do you have"],
 [/where exactly|exact location|exactly where|located exactly/,"وين المشروع","where is the project"],
 [/(?:^| )(?:بلوك|بلك|البلوك|بلوكات)(?= |$)|(?:^| )blocks?(?= |$)/,"كم حي","which districts"],
 [/شامل(?:ه)? (?:ال)?ضريبه|مع الضريبه|بدون ضريبه|includ\w* (?:the )?(?:vat|tax)|(?:vat|tax) included/,"كم الضريبه","vat"],
 [/تفاوض|يتفاوض|اخر سعر|نهايي السعر|negotia|best price|final price|last price/,"خصم","discount"]];
function fixQ(raw){let t=String(raw).replace(/riyadh ?park(?: mall)?|(?:ال)?رياض ?بارك/gi,"riyadhpk").replace(/[،,.!؛…]+(?=\s|$)/g," ").replace(/\s+/g," ").trim()
  .replace(/^(?:ألو|الو|آلو|الوو|allo|alo|hallo)(?=\s|$)/i,"هلا")
  .replace(/(^|\s)(?:أتاج|اتاج|تاج|أحتاج|احتاج|نحتاج|محتاج)(?=\s)/g,"$1ابي")
  .replace(/شناليه|شنالية|شمالييه|شماليّه/g,"شمالية")
  .replace(/(?:ثمان(?:ي|ية|يه)? ?عشر|ثمنطعش|ثمانطعش|ثمنتعش)/g,"18").replace(/(?:^|\s)(?:عشرين|عشرينة|twenty)(?=\s|$)/gi," 20").replace(/(?:خمس(?:ة|ه)? و ?عشرين|twenty[- ]five)/gi,"25").replace(/(?:ثلاثين|thirty)/gi,"30")
  .replace(/(\d{2}) ?(?:م|متر|m)? ?(?:بلس|plus|\+)/gi,"$1 او اكبر")
  .replace(/(?:شارع|شوارع|street)( (?:عرضه|عرضها|عرض))? ?(?:اكبر|أكبر|اعرض|أعرض|اوسع|أوسع|فوق|more than|wider than|over|above|bigger than) (?:من )?(\d{2})/gi,"شارع $2 او اكبر").replace(/(^|\s)فيل(?=\s)/g,"$1فيلا").replace(/(^|\s)الفل(?=\s)/g,"$1الفلل")
  .replace(/(?:انت|إنت|أنت) من وين|من وين (?:انت|إنت|أنت)|where are you from|who (?:made|built|created) you/gi,"من انت");
 t=t.replace(/(^|\s)(?:بلا|بله|فلا|فيله|فلة|فله)(?=\s+(?:شمال|جنوب|شرق|غرب|ضي|شروق|فجر|ركن|زاوي|متاح|على|علي|قريب|خمس|اربع|\d))/g,"$1فيلا");
 const q=nz(t).trim();if(!(lastWasFilter&&/(?:^| )(?:only|just|ones|of them|منها|منهم|فقط|بس)(?= |$)/.test(" "+q+" ")))for(const a of ALIAS)if(a[0].test(q))return tr(a[1],a[2]);
 if(/كم (?:دور|طابق)(?= |$)|how many (?:floors|storeys|stories|levels)/.test(q))return tr("كم دور","how many floors");
 if(/(?:من|ب)(?:ال)? ?(?:داخل|جوه|جوا)(?= |$)|from (?:the )?inside|(?:^| )interior(?= |$)|inside (?:the |a )?(?:villa|house)|(?:اشوف|ادخل|اتفرج علي?) (?:ال)?(?:فيلا|بيت)(?: من)?/.test(q)&&!/\d{3,}/.test(q)){const ty=[...slots(" "+q+" ").ty];if(ty.length===1)return tr("افتح جوله "+V[ty[0]].ar,"open the "+V[ty[0]].en+" tour");if(/داخل|جوه|جوا|inside|interior/.test(q))return tr("جوله","tour")}
 return t}

/* ---------- a whole message ---------- */
function answer(raw){L=isAr(raw)?"ar":/[a-z]/i.test(raw)?"en":L||cl();if(L!==cl()){CL=L;try{labels();greet()}catch(e){}}micL="";try{raw=fixQ(raw)}catch(e){}
 /* prices are on request: any price, budget or cheapest question goes to the sales team */
 if(!POL.price){const qn=nz(raw);if(/سعر|اسعار|بكم|بكام|قيمه|تكلف|ميزاني|مليون|ملايين|الف ريال|ريال|ر س|ارخص|رخيص|غالي|خصم|عرض سعر|price|cost|budget|how much|million|riyal|\bsar\b|cheap|expensive|afford|discount/.test(qn)){const r=R();r.t.push(tr("الأسعار عند الطلب طال عمرك، وفريق مبيعات أنارا يعطيك السعر وخطط الدفع لأي فيلا تختارها. سجّل اهتمامك ويتواصلون معك.","Prices are on request. The Anara sales team will give you the price and payment plans for any villa you choose. Register your interest and they will contact you."));r.chips.push(SALES(),chipQ("ورني الفلل المتاحة","Show available villas"));if(sel)r.cards.push(sel);return r}}
 const parts=raw.split(/[؟?\n]+|\s+(?:ثم|وبعدين|وبعدها|and then|then|after that)\s+|\s+(?=و(?:سجل|قارن|ودني|ورني|افتح|احجز|امسح)[ء-ي]*(?:\s|$))|\s+and\s+(?=(?:register|compare|show|open|take|book|clear|reset)\b)/i).map(x=>x.trim()).filter(Boolean);
 const out=R();let any=0,unk=0;
 {const PL=/^ ?(?:حياك الله|الله يحييك|يا هلا|كيف الحال|كيف حالك|شلونك|شخبارك|طال عمرك|يا طويل العمر|لو سمحت|الله يعافيك|please|how are you)(?: |$)/;const k=parts.filter(p=>!PL.test(nz(p).trim()));if(k.length&&k.length<parts.length){parts.length=0;parts.push(...k)}}
 for(const p of parts.slice(0,4)){let r=null;try{r=clause(p)}catch(e){console.warn("copilot",e)}if(r){any=1;if(r.off)out.off=1;out.t.push(...r.t);out.cards.push(...r.cards);out.chips.push(...r.chips);out.run.push(...r.run)}else unk++}
 if(!any){const qn=nz(raw),isQ=/[؟?]/.test(raw)||/(?:^| )(?:وش|ايش|كم|متي|ليش|كيف|هل|وين|مين|what|how|when|why|where|who|is|are|does|do|can)(?= |$)/.test(qn);fbN++;
  out.t.push(isQ?[tr("ما عندي هذي المعلومة طال عمرك، وفريق المبيعات يفيدك فيها. تبي أحوّلك لهم؟","I do not have that information, but the sales team can help. Shall I connect you?"),tr("هذي ما عندي عنها معلومة مؤكدة، والأفضل تسمعها من فريق المبيعات. أسجّل اهتمامك؟","I have no confirmed information on that; it is best heard from the sales team. Shall I register your interest?")][fbN%2]:[tr("ما وضح لي طلبك طال عمرك. جرّب مثلاً: «ورني فلل ضي المتاحة» أو «ودني للقطعة 2312».","I did not quite catch that. Try, for example: \"show available Dhai villas\" or \"take me to plot 2312\"."),tr("ممكن تعيدها بطريقة ثانية؟ أقدر أصفّي الفلل، أوديك لقطعة، أقارن، أو أفتح الجولة.","Could you put that another way? I can filter villas, take you to a plot, compare, or open a tour.")][fbN%2]);
  out.chips.push(Object.assign(SALES(),isQ?{y:1}:{}),...starters().slice(0,3));out.unk=1}
 else if(unk)out.t.push(tr("وباقي سؤالك ما عندي عنه معلومة مؤكدة، فريق المبيعات يفيدك فيه.","For the rest of your question I have no confirmed information; the sales team can help."));
 {const seen=new Set();out.chips=out.chips.filter(c=>{const k=c.a||c.q;return !seen.has(k)&&seen.add(k)}).slice(0,5);out.cards=[...new Set(out.cards)].slice(0,3)}
 {const txt=out.t.join(" ");if(!out.t.some((x,i)=>out.t.indexOf(x)!==i))lastA=txt||lastA;pendYes=out.chips.find(c=>c.y)||null;out.t=[...new Set(out.t)]}
 return out}

/* ---------- interface ---------- */
const CSS=`
#copPk{position:fixed;z-index:45;inset-inline-start:calc(var(--g) + 54px);bottom:calc(var(--copY,122px) + env(safe-area-inset-bottom));max-width:calc(100vw - 2*var(--g) - 54px - 52px);min-height:46px;padding:9px 34px 9px 14px;border-radius:18px;border-end-start-radius:6px;display:grid;gap:3px;color:var(--ink,#f3f1e7);background:linear-gradient(180deg,#2a3018f5,#151a0cf7);box-shadow:inset 0 0 0 1px #f3f1e71f,inset 0 1px 0 #f3f1e72e,0 22px 44px -20px #000;font-family:var(--f);cursor:pointer;overflow:hidden;opacity:0;transform:translateY(10px) scale(.92);transform-origin:0 100%;transition:opacity .3s,transform .55s cubic-bezier(.22,1.28,.36,1),bottom .4s}
#copPk[dir=rtl]{padding:9px 14px 9px 34px;transform-origin:100% 100%}
#copPk.on{opacity:1;transform:none}
body.sel #copPk{bottom:calc(var(--copC,400px) + 10px)}
body:has(#modal.on) #copPk,body:has(#fp:not(.hide)) #copPk{opacity:0;pointer-events:none}
#copPk p{margin:0;font-size:13px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#copPk .mo{display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--gold-300,#d3ccb3)}
#copPk svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#copPk button{position:absolute;top:4px;inset-inline-end:4px;width:28px;height:28px;display:grid;place-items:center;border:0;background:none;color:var(--ink-3,#f3f1e780);cursor:pointer}
#copPk .life{position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#d9cfa6,#b3a674);transform-origin:0 50%;animation:copLife 16s linear both}
#copPk[dir=rtl] .life{transform-origin:100% 50%}
@keyframes copLife{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.copPing{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:3}
.copPing i{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;border:2px solid #d9cfa6;box-shadow:0 0 18px #d9cfa680;opacity:0;animation:copPing 2.2s cubic-bezier(.2,.7,.2,1) 2 both}
.copPing i:nth-child(2){animation-delay:.35s}.copPing i:nth-child(3){animation-delay:.7s}
@keyframes copPing{0%{transform:scale(.3);opacity:.95}100%{transform:scale(2.4);opacity:0}}

#copB{position:fixed;z-index:44;inset-inline-end:calc(var(--g) + 58px);bottom:var(--g);width:48px;height:48px;padding:0;display:grid;place-items:center;border-radius:50%;font:600 14px var(--f);color:#12150a;background:linear-gradient(180deg,#e2d8ae,#b3a674);box-shadow:inset 0 1px 0 #ffffff80,0 14px 30px -12px #000d;cursor:pointer;transition:transform .5s var(--swell),opacity .3s,max-width .5s var(--ease),padding .5s var(--ease);}
#copB svg{width:22px;height:22px;flex:none}#copB:hover{transform:translateY(-2px)}#copB:active{transform:scale(.95)}
#copB .pl{position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 0 #d9cfa6aa;animation:copPulse 2.6s ease-out 1.2s 3;pointer-events:none}
@keyframes copPulse{0%{box-shadow:0 0 0 0 #d9cfa699}100%{box-shadow:0 0 0 18px #d9cfa600}}
body.copO #copB,body:has(#modal.on) #copB,body:has(#fp:not(.hide)) #copB{opacity:0;pointer-events:none;transform:scale(.8)}
#cop{position:fixed;z-index:60;inset-inline-end:calc(var(--g) + 58px);bottom:calc(var(--g) + 58px);width:380px;height:min(600px,calc(100svh - 190px));display:flex;flex-direction:column;border-radius:24px;overflow:hidden;opacity:0;visibility:hidden;transform:translateY(18px) scale(.96);transform-origin:var(--copO,0%) 100%;transition:opacity .28s,transform .5s var(--ease),visibility 0s .5s}
html[dir=rtl] #cop{--copO:0%}html[dir=ltr] #cop{--copO:100%}
body.copO #cop{opacity:1;visibility:visible;transform:none;transition:opacity .28s,transform .55s var(--ease),visibility 0s}
#cop .hd{display:flex;align-items:center;gap:10px;padding:14px 14px 12px 16px;border-bottom:1px solid var(--rule)}
#cop .av{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(180deg,#e2d8ae,#b3a674);color:#12150a;flex:none}#cop .av svg{width:20px;height:20px}
#cop .hd b{display:block;font-size:15px;font-weight:600;line-height:1.3}#cop .hd .yl{height:.86em;width:auto;display:inline-block;vertical-align:-.04em;margin:0 .15em}#cop .hd small{display:block;font-size:11.5px;color:var(--ink-3);line-height:1.3}
#cop .hd .x{margin-inline-start:auto;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;color:var(--ink-2);transition:background .2s}#cop .hd .x:hover{background:#ffffff14}
#cop .log{flex:1;overflow-y:auto;padding:14px 14px 6px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:#ffffff30 transparent;overscroll-behavior:contain}
#cop .m{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.75;animation:copIn .45s var(--ease) both;overflow-wrap:anywhere}
#cop .m.u{align-self:flex-end;background:linear-gradient(180deg,#d9cfa6,#b9ad7c);color:#12150a;border-end-end-radius:5px;font-weight:500}
#cop .m.a{align-self:flex-start;background:#ffffff12;border:1px solid #ffffff14;border-end-start-radius:5px}
#cop .m.a p{margin:0}#cop .m.a p+p{margin-top:6px}
@keyframes copIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#cop .ty{align-self:flex-start;display:flex;gap:5px;padding:13px 14px;border-radius:16px;background:#ffffff12;animation:copIn .3s var(--ease) both}
#cop .ty i{width:6px;height:6px;border-radius:50%;background:var(--ink-2);animation:copDot 1.1s infinite ease-in-out}#cop .ty i:nth-child(2){animation-delay:.15s}#cop .ty i:nth-child(3){animation-delay:.3s}
@keyframes copDot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
#cop .pc{align-self:stretch;display:grid;grid-template-columns:76px 1fr;gap:10px;padding:8px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;animation:copIn .5s var(--ease) both;text-align:start;cursor:pointer;transition:background .2s,border-color .2s}
#cop .pc:hover{background:#ffffff17;border-color:#d9cfa655}#cop .pc img{width:76px;height:76px;border-radius:11px;object-fit:cover}
#cop .pc b{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:600}#cop .pc b .n{padding:1px 8px;border-radius:999px;background:#d9cfa6;color:#12150a;font-size:12px}
#cop .pc small{display:block;font-size:12px;color:var(--ink-2);line-height:1.6;margin-top:2px}
#cop .pc .sp{display:flex;align-items:center;gap:6px;font-size:12px;margin-top:3px}#cop .pc .sp i{width:7px;height:7px;border-radius:50%}
#cop .pa{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}
#cop .pa button{flex:1;min-width:86px;height:34px;border-radius:10px;font-size:12.5px;font-weight:500;background:#ffffff14;border:1px solid #ffffff14;transition:background .2s}#cop .pa button:hover{background:#ffffff24}#cop .pa button.g{background:linear-gradient(180deg,#d9cfa6,#b3a674);color:#12150a;border:0;font-weight:600}
#cop .ch{display:flex;flex-wrap:wrap;gap:6px;animation:copIn .5s var(--ease) .08s both}
#cop .ch button{height:34px;padding:0 13px;border-radius:999px;font-size:12.5px;font-weight:500;border:1px solid #d9cfa650;color:var(--gold-200);background:#d9cfa60f;transition:background .2s,transform .3s var(--swell)}#cop .ch button:hover{background:#d9cfa626}#cop .ch button:active{transform:scale(.95)}
#cop form{display:flex;align-items:center;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--rule)}
#cop input{flex:1;min-width:0;height:44px;padding:0 15px;border-radius:14px;background:#ffffff12;border:1px solid #ffffff14;font-size:16px;outline:none;transition:border-color .2s,background .2s}#cop input:focus{border-color:#d9cfa680;background:#ffffff18}#cop input::placeholder{color:var(--ink-3)}
#cop .snd{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(180deg,#d9cfa6,#b3a674);color:#12150a;flex:none;transition:transform .35s var(--swell),opacity .2s}#cop .snd:active{transform:scale(.9)}#cop .snd:disabled{opacity:.4}#cop .snd svg{width:20px;height:20px}html[dir=rtl] #cop .snd svg{transform:scaleX(-1)}
#cop .ml{min-width:44px;padding:0 10px;height:44px;border-radius:12px;flex:none;font:600 12.5px var(--f);color:var(--gold-200);background:#d9cfa612;border:1px solid #d9cfa640}
#cop .mic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;flex:none;background:#ffffff12;border:1px solid #ffffff14;color:var(--ink);transition:background .2s,transform .35s var(--swell)}#cop .mic svg{width:20px;height:20px}#cop .mic:active{transform:scale(.9)}
body.copL #cop form input{border-color:#d9534f99;box-shadow:0 0 0 3px #d9534f22}
#cop .mic[aria-pressed=true]{background:#d9534f;border-color:#d9534f;color:#fff;animation:copMic 1.2s ease-in-out infinite}@keyframes copMic{0%,100%{box-shadow:0 0 0 0 #d9534f99}50%{box-shadow:0 0 0 9px #d9534f00}}
#cop .fb{align-self:flex-start;display:flex;gap:4px;margin-top:-4px;opacity:.55;transition:opacity .2s}#cop .fb:hover{opacity:1}#cop .fb button{width:30px;height:26px;border-radius:9px;display:grid;place-items:center;color:var(--ink-2)}#cop .fb button:hover{background:#ffffff14}#cop .fb button[aria-pressed=true]{color:#d9cfa6;background:#d9cfa61f}#cop .fb svg{width:15px;height:15px}
#pins .am.copP .dot{animation:copPin 1.2s ease-in-out 3}@keyframes copPin{0%,100%{box-shadow:0 0 0 0 #d9cfa6cc}50%{box-shadow:0 0 0 14px #d9cfa600}}
#copVeil{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .7s}
#copVeil:before,#copVeil:after{content:"";position:absolute;inset:0;transition:opacity .7s}
#copVeil:before{background:#0a0d0566}
#copVeil:after{background:radial-gradient(circle at var(--sx,50%) var(--sy,50%),#0a0d0500 0,#0a0d0500 110px,#0a0d05b3 300px);opacity:0}
body.copSp #copVeil{opacity:1}body.copSpA #copVeil:before{opacity:0}body.copSpA #copVeil:after{opacity:1}
body.copSp #pins .am:not(.copOn){opacity:.14!important;pointer-events:none!important}
body.copSp #pins .px,body.copSp #pins .zl{opacity:0!important;pointer-events:none!important}
#pins .am.copOn{opacity:1!important;pointer-events:auto!important;z-index:3}
#pins .am.copOn .dot{background:#d9cfa6;box-shadow:0 0 0 2px #12150a,0 0 0 4px #d9cfa6aa,0 8px 22px -4px #000c;transform:translate(-50%,-50%) scale(1.12)}
#pins .am.copOn .dot svg{stroke:#12150a}
#pins .am.copAct{z-index:5}#pins .am.copAct .dot{transform:translate(-50%,-50%) scale(1.45);animation:copRing 1.5s ease-out infinite}
@keyframes copRing{0%{box-shadow:0 0 0 2px #12150a,0 0 0 4px #d9cfa6,0 0 0 4px #d9cfa6aa}100%{box-shadow:0 0 0 2px #12150a,0 0 0 4px #d9cfa6,0 0 0 30px #d9cfa600}}
.copMk{position:absolute;left:0;top:0;width:0;height:0;pointer-events:auto;cursor:pointer;z-index:3}
.copMk i{position:absolute;left:-13px;top:-13px;width:26px;height:26px;border-radius:50%;border:2px solid #d9cfa6;background:#d9cfa633;box-shadow:0 0 0 0 #d9cfa699;transition:transform .5s var(--swell,ease)}
.copMk b{position:absolute;left:0;bottom:26px;transform:translateX(-50%) translateY(6px);opacity:0;white-space:nowrap;font:600 12.5px var(--f);color:#12150a;background:linear-gradient(180deg,#e9e1bd,#c9bd8a);padding:6px 11px;border-radius:999px;box-shadow:0 8px 22px -6px #000c;transition:opacity .35s,transform .45s var(--swell,ease);font-feature-settings:"tnum"}
.copMk.act{z-index:5}.copMk.act i{transform:scale(1.9);animation:copRing2 1.4s ease-out infinite}.copMk.act b{opacity:1;transform:translateX(-50%)}
@keyframes copRing2{0%{box-shadow:0 0 0 0 #d9cfa6aa}100%{box-shadow:0 0 0 16px #d9cfa600}}
#copCap{position:fixed;z-index:60;top:92px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;height:40px;padding:0 6px 0 16px;border-radius:999px;font:500 13.5px var(--f);color:var(--ink,#f3f1e7);animation:copIn .45s both;max-width:calc(100vw - 32px)}
#copCap[dir=rtl]{padding:0 16px 0 6px}
#copCap b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#copCap span{flex:none;white-space:nowrap}#copCap span{color:var(--gold-200,#d9cfa6);font-size:12.5px}
#copCap button{width:30px;height:30px;border-radius:50%;border:0;background:#ffffff1a;color:inherit;display:grid;place-items:center;cursor:pointer;flex:none}
#copCap svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}
@media (max-width:760px){#copCap{top:118px}}
@media (prefers-reduced-motion:reduce){#pins .am.copAct .dot,.copMk.act i{animation:none}}
@media (max-width:860px){
 #copB{inset-inline-end:auto;inset-inline-start:var(--g);bottom:calc(var(--copY,122px) + env(safe-area-inset-bottom));width:46px;height:46px}
 body.sel #copB{bottom:calc(var(--copC,400px) + 10px)}
 #cop{inset-inline:0;bottom:var(--kb,0px);width:auto;height:min(54svh,480px,calc(var(--vvh,100svh) - 70px));border-radius:24px 24px 0 0;transform:translateY(105%);transform-origin:50% 100%}
 #cop .hd{padding:10px 12px 9px 14px}#cop .hd::before{content:"";position:absolute;top:6px;left:50%;width:38px;height:4px;margin-left:-19px;border-radius:9px;background:#ffffff38}
 #cop .hd{position:relative;padding-top:16px}
 body.copO #bar,body.copO #ctrl,body.copO #todB,body.copO #hint,body.copO #tray{opacity:0!important;pointer-events:none!important}
 body.copO #card{opacity:0!important;pointer-events:none!important}
}
@media (prefers-reduced-motion:reduce){#cop,#copB,#cop .m,#cop .pc,#cop .ch{animation:none!important;transition:opacity .2s!important}#copB .pl{display:none}}
`;
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2l1.6 4.2a3 3 0 0 0 1.8 1.8l4.2 1.6-4.2 1.6a3 3 0 0 0-1.8 1.8L12 18.4l-1.6-4.2a3 3 0 0 0-1.8-1.8l-4.2-1.6 4.2-1.6a3 3 0 0 0 1.8-1.8z"/><path d="M19 16.5v3.4M17.3 18.2h3.4"/></svg>';
let el,log,inp,micB,open=0,greeted=0,hist=[],busy=0,rec=null,listening=0;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* same log and feedback channel as the villa tour assistants, so the weekly report covers the masterplan too */
function aPost(path,body){try{fetch("https://anara-guide.yovitech.workers.dev/"+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),keepalive:true}).catch(()=>{})}catch(e){}}
function micStop(hard){if(VR){vrStop(hard);return}listening=0;document.body.classList.remove("copL");micB&&micB.setAttribute("aria-pressed","false");inp.placeholder=UI().ph;const r0=rec;if(r0){if(hard)r0.dead=micStart.n;try{r0.stop()}catch(e){}}if(hard)rec=null}
let micL="";
function micLang(){return micL||cl()}
function micPaint(){const b=el.querySelector(".ml");if(!b)return;const to=cl()==="ar"?"en":"ar";b.textContent=to==="ar"?"العربية":"English";b.setAttribute("aria-label",to==="ar"?"التحويل إلى العربية":"Switch to English");b.lang=to}
function freshChat(){try{spotStop()}catch(e){}hist=[];log.innerHTML="";greeted=1;greet();log.scrollTop=0}
function setChatLang(l){CL=l;L=l;micL="";labels();freshChat();save()}
/* iPhone and iPad (and browsers without speech recognition): record the question and transcribe it on the server.
   Safari's built-in recognition is unreliable there (deaf after the first use). */
const IOSW=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function useVR(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&(window.AudioContext||window.webkitAudioContext))}
let VR=null,vrT=null;
function vrHint(ML,ar,en){clearTimeout(vrHint.t);inp.placeholder=ML==="ar"?ar:en;vrHint.t=setTimeout(()=>{if(!listening)inp.placeholder=UI().ph},4500)}
function vrUI(on,ML){listening=on?1:0;micB.setAttribute("aria-pressed",on?"true":"false");document.body.classList.toggle("copL",!!on);if(on){inp.value="";inp.placeholder=ML==="ar"?"أسمعك… اضغط المايك أو ↵ للإرسال":"Listening… tap the mic or ↵ to send"}else inp.placeholder=UI().ph}
function capPCM(ac,src,v){const sp0=()=>{try{const sp=ac.createScriptProcessor(4096,1,1);sp.onaudioprocess=e=>{if(!v.stopped)v.pcm.push(new Float32Array(e.inputBuffer.getChannelData(0)))};src.connect(sp);sp.connect(ac.destination);v.sp=sp}catch(e){}};
 /* recorded on the audio thread, so a busy page (the 360 view) cannot drop pieces of the voice */
 if(!ac.audioWorklet||typeof AudioWorkletNode==="undefined"){sp0();return}
 const code="class P extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(4096);this.n=0}process(i){const c=i[0]&&i[0][0];if(c){for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===4096){this.port.postMessage(this.b);this.b=new Float32Array(4096);this.n=0}}}return true}}registerProcessor('yovi-rec',P)";
 let u;try{u=URL.createObjectURL(new Blob([code],{type:"application/javascript"}))}catch(e){sp0();return}
 ac.audioWorklet.addModule(u).then(()=>{if(v.stopped)return;const n=new AudioWorkletNode(ac,"yovi-rec");n.port.onmessage=e=>{if(!v.stopped)v.pcm.push(e.data)};const g=ac.createGain();g.gain.value=0;src.connect(n);n.connect(g);g.connect(ac.destination);v.wn=n}).catch(sp0)}
async function getMic(){try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){if(e&&(e.name==="NotAllowedError"||e.name==="SecurityError"))throw e;return await navigator.mediaDevices.getUserMedia({audio:true})}}
async function micWhy(e,ar){const n=(e&&e.name)||"",msg=String(e&&e.message||""),T=(a,b)=>ar?a:b;let st="";try{st=(await navigator.permissions.query({name:"microphone"})).state}catch(x){}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return T("المتصفح هذا ما يدعم المايك. جرّب كروم أو سفاري، أو اكتب سؤالك.","This browser does not support the microphone. Try Chrome or Safari, or type your question.");
 if(n==="NotFoundError"||n==="OverconstrainedError")return T("ما لقيت مايكروفون في جهازك. وصّل مايك أو سماعة، أو اكتب سؤالك.","No microphone was found. Connect one, or type your question.");
 if(n==="NotReadableError"||n==="AbortError")return T("المايك مشغول ببرنامج ثاني، مثل مكالمة أو تسجيل. سكّره واضغط المايك مرة ثانية.","Another app is using the microphone, such as a call or a recording. Close it and tap the mic again.");
 if(n==="SecurityError"&&window.self!==window.top)return T("الصفحة مفتوحة داخل موقع ثاني ما يسمح بالمايك. افتح المنصة مباشرة وجرّب.","This page is inside another site that blocks the microphone. Open the platform directly and try again.");
 if(/dismiss/i.test(msg)||st==="prompt")return T("لما يطلع لك طلب المايك اختر «سماح»، ثم اضغط المايك مرة ثانية.","When the browser asks for the microphone, choose Allow, then tap the mic again.");
 if(/system/i.test(msg))return T("جهازك مانع المتصفح من المايك. على الماك: إعدادات النظام ← الخصوصية والأمان ← الميكروفون، فعّل المتصفح ثم أعد فتحه.","Your computer is blocking the browser from the microphone. On a Mac: System Settings → Privacy & Security → Microphone, switch the browser on, then reopen it.");
 if(st==="denied"||n==="NotAllowedError")return T("المايك مقفل لهذا الموقع في المتصفح. اضغط رمز الإعدادات جنب عنوان الصفحة ← الميكروفون ← سماح، ثم حدّث الصفحة. (في سفاري على الماك: سفاري ← الإعدادات ← المواقع ← الميكروفون.)","The microphone is blocked for this site. Click the settings icon next to the address → Microphone → Allow, then reload. (Safari on Mac: Safari → Settings → Websites → Microphone.)");
 return T("ما قدرت أفتح المايك. جرّب مرة ثانية، أو اكتب سؤالك.","I could not open the microphone. Try again, or type your question.")}
async function vrStart(){if(VR){vrStop();return}
 const ML=micLang();let st,ac0=null;VR={pending:1};vrUI(1,ML);
 try{st=await getMic()}catch(e){VR=null;vrUI(0);const m=await micWhy(e,ML==="ar");log.querySelectorAll(".micerr").forEach(x=>x.remove());post("a",`<p>${m}</p>`);try{log.lastElementChild.classList.add("micerr")}catch(_){}return}
 if(!VR||!VR.pending){st.getTracks().forEach(t=>t.stop());return}
 /* the level meter is made after the mic is open: made earlier, iPhone can record silence */
 try{const AC=window.AudioContext||window.webkitAudioContext;ac0=new AC();ac0.resume&&ac0.resume()}catch(e){}
 const mt=["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"].find(m=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||"";
 let mr=null;for(const o of [Object.assign({audioBitsPerSecond:32000},mt?{mimeType:mt}:{}),mt?{mimeType:mt}:{},{}]){try{mr=new MediaRecorder(st,o);break}catch(e){}}
 if(!mr){st.getTracks().forEach(t=>t.stop());VR=null;vrUI(0);vrDbg({},"recorder could not start · "+(mt||"no type"));return}
 const v={mr,st,ch:[],ML,spoke:0,cancel:0,an:0,t0:Date.now()};VR=v;
 /* live words while speaking, where the browser's recognizer is reliable (not iPhone); the server still writes the final text */
 if(0&&SR){try{const r=new SR();r.lang=ML==="ar"?"ar-SA":"en-US";r.interimResults=true;r.continuous=true;r.onresult=e=>{if(VR!==v)return;let x="";for(const q of e.results)x+=q[0].transcript;inp.value=x};r.onerror=()=>{};r.start();v.live=r}catch(e){}}
 mr.ondataavailable=e=>{if(e.data&&e.data.size)v.ch.push(e.data)};
 let fin=0;const finish=()=>{if(fin)return;fin=1;st.getTracks().forEach(t=>t.stop());try{v.ac&&v.ac.close()}catch(e){}if(!v.cancel)vrSend(v)};v.fin=finish;
 mr.onstop=()=>setTimeout(finish,60);mr.onerror=e=>{v.dbg=(v.dbg||"")+" · rec error "+((e&&e.error&&e.error.name)||"");finish()};
 const t0=Date.now();
 try{const ac=ac0;if(!ac)throw 0;v.ac=ac;if(ac.state==='suspended')ac.resume();const an=ac.createAnalyser();an.fftSize=1024;const src=ac.createMediaStreamSource(st);src.connect(an);
  v.pcm=[];v.sr=ac.sampleRate;capPCM(ac,src,v);
const d=new Uint8Array(an.fftSize);let quiet=0,last=Date.now(),loud=0,floor=0,nf=0,flat=1;v.an=1;
  v.iv=setInterval(()=>{if(VR!==v)return clearInterval(v.iv);an.getByteTimeDomainData(d);let s=0,mx=0;for(let i=0;i<d.length;i++){const x=(d[i]-128)/128;s+=x*x;if(x&&flat)flat=0}const rms=Math.sqrt(s/d.length),now=Date.now(),dt=now-last;last=now;
   if(flat&&now-t0>1200){v.an=0;clearInterval(v.iv);return}
   if(now-t0<350){floor+=rms;nf++;return}const fl=nf?Math.min(.012,floor/nf):0,on=Math.max(.018,fl*2.6),off=Math.max(.012,fl*1.7);
   try{micB.style.boxShadow=`0 0 0 ${Math.min(22,Math.round(rms*600))}px rgba(229,72,77,.35)`}catch(e){}if(rms>on){loud+=dt;if(loud>120)v.spoke=1;quiet=0;const k=(v.pcm||[]).length;if(v.s0==null)v.s0=k;v.s1=k}else if(rms<off){quiet+=dt;loud=Math.max(0,loud-dt)}
   if(now-t0>45000)vrStop();
   if(v.spoke&&!v.busyI&&!v.live&&now-(v.lastI||t0)>1100&&v.pcm.length>8){v.busyI=1;v.lastI=now;vrInterim(v).finally(()=>{v.busyI=0})}},80)}
 catch(e){v.to=setTimeout(()=>{if(VR===v)vrStop()},8000)}
 try{IOSW?mr.start():mr.start(250)}catch(e){vrDbg(v,"start failed "+(e&&e.name||""));vrStop(1)}}
function vrStop(cancel){const v=VR;VR=null;vrUI(0);try{micB.style.boxShadow=''}catch(e){}if(!v)return;if(v.pending){return}v.stopped=1;try{v.live&&v.live.abort()}catch(e){}clearInterval(v.iv);clearTimeout(v.to);v.cancel=cancel?1:0;try{if(v.mr.state!=="inactive"){try{v.mr.requestData()}catch(_){}v.mr.stop()}else v.fin()}catch(e){v.fin&&v.fin()}if(!cancel){inp.placeholder=v.ML==="ar"?"لحظة…":"One moment…";setTimeout(()=>{if(v.fin){v.dbg=(v.dbg||"")+" · no stop event";v.fin()}},2500)}}
function vrWav(v){let P=v.pcm;if(v.spoke&&v.s0!=null){const a=Math.max(0,v.s0-5);if(P.length-a>3)P=P.slice(a)}let n=0;for(const c of P)n+=c.length;const all=new Float32Array(n);let o=0;for(const c of P){all.set(c,o);o+=c.length}
 const R=12000,k=v.sr/R,m=Math.floor(n/k),buf=new ArrayBuffer(44+m*2),dv=new DataView(buf);const w=(p,t)=>{for(let i=0;i<t.length;i++)dv.setUint8(p+i,t.charCodeAt(i))};
 w(0,"RIFF");dv.setUint32(4,36+m*2,true);w(8,"WAVE");w(12,"fmt ");dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,R,true);dv.setUint32(28,R*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,"data");dv.setUint32(40,m*2,true);
 for(let i=0;i<m;i++){const a=Math.floor(i*k),b=Math.min(n,Math.floor((i+1)*k));let s=0;for(let j=a;j<b;j++)s+=all[j];s=s/Math.max(1,b-a);dv.setInt16(44+i*2,Math.max(-1,Math.min(1,s))*32767,true)}
 return new Blob([buf],{type:"audio/wav"})}
function vrTime(){const v=vrT;vrT=null;if(!v)return;try{const d=document.createElement("div");d.style.cssText="font:11px/1.3 var(--f,system-ui);opacity:.5;padding:2px 14px";d.textContent="⏱ listen "+((v.tS-v.t0)/1000).toFixed(1)+"s · to text "+((v.tT-v.tS)/1000).toFixed(1)+"s · answer "+((Date.now()-v.tT)/1000).toFixed(1)+"s";log.appendChild(d);log.scrollTop=log.scrollHeight}catch(e){}}
async function vrInterim(v){try{const L0=v.pcm.length;const blob=vrWav(v);const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(",")[1]||"");r.onerror=no;r.readAsDataURL(blob)});const res=await fetch(AIU,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({audio:b64,mime:"audio/wav",lang:v.ML,i:1})});if(!res.ok)return;const j=await res.json(),t=String(j.t||"").trim();if(t){v.iTxt=t;v.iLen=L0}if(t&&VR===v)inp.value=t}catch(e){}}
function vrDbg(v,why){try{const d=document.createElement("div");d.style.cssText="font:11px/1.3 var(--f,system-ui);opacity:.55;padding:2px 14px";d.textContent="voice check v27: "+why+" · "+(v.dbg||"")+" · chunks "+((v.ch||[]).length)+" · pcm "+((v.pcm||[]).length);log.appendChild(d);log.scrollTop=log.scrollHeight}catch(e){}}
async function vrSend(v){const ML=v.ML,miss=()=>vrHint(ML,"ما سمعت شي. اضغط المايك وتكلّم.","I did not hear anything. Tap the mic and speak.");
 let blob=new Blob(v.ch,{type:(v.mr.mimeType||"audio/mp4")});if(v.pcm&&v.pcm.length>2){try{blob=vrWav(v)}catch(e){}}v.dbg=(v.dbg?v.dbg+" · ":"")+"kb "+Math.round(blob.size/1024)+" · "+(blob.type||"?")+" · meter "+(v.an?"on":"off")+(v.spoke?" · voice":"")+" · "+Math.round((Date.now()-v.t0)/100)/10+"s";if(blob.size<300){vrDbg(v,"empty");return miss()}
 inp.placeholder=ML==="ar"?"لحظة…":"One moment…";
 let b64="";try{b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(",")[1]||"");r.onerror=no;r.readAsDataURL(blob)})}catch(e){return miss()}
 v.tS=Date.now();let t="",er="";
 /* the live words already cover everything said: use them now, no second upload */
 if(0){}else try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);const res=await fetch(AIU,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({audio:b64,mime:blob.type,lang:ML}),signal:ac.signal});clearTimeout(tm);if(res.ok){const j=await res.json();t=String(j.t||"").trim();er=j.e||j.why||""}else er="http "+res.status}catch(e){er=String(e).slice(0,60)}
 inp.placeholder=UI().ph;
 if(!t||/^[\s.…,"']*$/.test(t)){vrDbg(v,er||"no words");return miss()}
 v.tT=Date.now();vrT=v;inp.value=t;setTimeout(()=>{if(inp.value===t)inp.value="";ask(t,1)},120)}
function micStart(){if(useVR()){vrStart();return}if(!SR){post("a",`<p>${tr("المتصفح هذا ما يدعم الإدخال الصوتي. اكتب سؤالك طال عمرك.","This browser does not support voice input. Please type your question.")}</p>`);return}
 const prev=rec;micStop(true);let r1;try{r1=micStart.R||(micStart.R=new SR())}catch(e){return}const my=(micStart.n=(micStart.n||0)+1);rec=r1;r1.t0=Date.now();const ML=micLang();r1.lang=ML==="en"?"en-US":"ar-SA";r1.interimResults=true;r1.continuous=false;r1.maxAlternatives=4;let heard="",sent=0,live=0,tm=[];
 const hint=(ar,en)=>{clearTimeout(micStart.ht);inp.placeholder=ML==="ar"?ar:en;micStart.ht=setTimeout(()=>{if(!listening)inp.placeholder=UI().ph},4500)};clearTimeout(micStart.ht);
 const done=()=>{tm.forEach(clearTimeout);if(rec===r1)rec=null;listening=0;micB.setAttribute("aria-pressed","false");document.body.classList.remove("copL");inp.placeholder=UI().ph};
 /* pick the reading the assistant understands best: plot numbers, models, filters */
 const best=res=>{let top="",sc=-1;for(let i=0;i<res.length;i++){const t=(res[i].transcript||"").trim();if(!t)continue;let k=0;try{const s=slots(nz(fixQ(t)));k=s.k*2+s.plots.length*3+(s.sup?2:0)}catch(e){}k+=(res[i].confidence||0)+(i===0?.3:0);if(k>sc){sc=k;top=t}}return top};
 r1.onstart=r1.onaudiostart=r1.onsoundstart=r1.onspeechstart=()=>{r1.cur=my;live=1};
 r1.onresult=e=>{if(rec!==r1||sent||micStart.n!==my||r1.dead===my)return;r1.cur=my;live=1;r1.t=Date.now();const x=e.results[e.results.length-1];if(!x)return;heard=(x.isFinal?best(x):(x[0]&&x[0].transcript||"")).trim()||heard;inp.value=heard;
  /* iPhone often never fires end after a final phrase: finish here so the next tap starts fresh */
  if(x.isFinal&&heard){sent=1;done();try{r1.stop()}catch(_){}const v=heard.trim();inp.value="";if(v&&!busy){inp.placeholder=UI().ph;ask(v,1)}}};
 r1.onend=()=>{if(rec!==r1||sent||r1.cur!==my||r1.dead===my)return;sent=1;done();const v=(heard||"").trim();inp.value="";if(v&&!busy){inp.placeholder=UI().ph;ask(v,1)}else if(!v)hint("ما سمعت شي. اضغط المايك وتكلّم.","I did not hear anything. Tap the mic and speak.")};
 r1.onerror=e=>{if(rec!==r1||r1.cur!==my||r1.dead===my)return;const c=e.error;if(c==="no-speech"||c==="aborted")return;/* onend follows and reports */
  sent=1;done();inp.value="";
  if(c==="service-not-allowed"&&/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&"ontouchend" in document)post("a",`<p>${tr("فعّل Siri والإملاء من الإعدادات عشان يشتغل المايك، أو اكتب سؤالك.","Voice needs Siri & Dictation turned on in Settings. Or type your question.")}</p>`);else if(c==="not-allowed"||c==="service-not-allowed")post("a",`<p>${tr("اسمح للمتصفح باستخدام المايكروفون عشان أسمعك، أو اكتب سؤالك.","Please allow microphone access so I can hear you, or type your question.")}</p>`);
  else if(c==="audio-capture")post("a",`<p>${tr("ما لقيت مايكروفون شغّال على جهازك. اكتب سؤالك طال عمرك.","I could not find a working microphone on this device. Please type your question.")}</p>`);
  else if(c==="network")post("a",`<p>${tr("خدمة التعرف على الصوت ما اتصلت. جرّب مرة ثانية أو اكتب سؤالك.","The voice service could not connect. Please try again or type your question.")}</p>`);
  else if(c==="language-not-supported")post("a",`<p>${tr("المتصفح هذا ما يدعم الصوت بهاللغة. اكتب سؤالك طال عمرك.","This browser does not support voice in this language. Please type your question.")}</p>`);
  else hint("ما ضبط الصوت. اضغط المايك مرة ثانية.","Voice did not start. Tap the mic again.")};
 const begin=retry=>{if(rec!==r1||listening)return;try{r1.start();listening=1;micB.setAttribute("aria-pressed","true");document.body.classList.add("copL");inp.value="";inp.placeholder=ML==="ar"?"أسمعك بالعربي… تكلّم":"Listening in English… speak now";
   tm.push(setTimeout(()=>{if(rec===r1&&!live&&!sent){sent=1;try{r1.stop()}catch(e){}done();hint("ما اشتغل المايك. اضغطه مرة ثانية.","The mic did not start. Tap it again.")}},12000));
   tm.push(setTimeout(()=>{if(rec===r1&&!sent){try{r1.stop()}catch(e){}setTimeout(()=>{if(rec===r1&&!sent){sent=1;const v=(heard||'').trim();done();inp.value='';if(v&&!busy)ask(v,1)}},1500)}},15000))}
  catch(e){if(prev&&!retry){setTimeout(()=>begin(1),300);return}done();hint("ما اشتغل المايك. اضغطه مرة ثانية.","The mic did not start. Tap it again.")}};
 /* a recognition that is still closing makes the next one fail, so give it a moment */
 begin()}
let CL="";const cl=()=>CL||lang;
const UI=()=>({name:cl()==="ar"?"يوفي":"Yovi",sub:cl()==="ar"?"مساعد مشروع أنارا":"Anara project assistant",ask:cl()==="ar"?"اسأل يوفي":"Ask Yovi",ph:cl()==="ar"?"اكتب سؤالك أو طلبك…":"Type a question or a request…",close:cl()==="ar"?"إغلاق":"Close",send:cl()==="ar"?"إرسال":"Send"});
function build(){const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
 const b=document.createElement("button");b.id="copB";b.type="button";b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5l1.6 4.4 4.4 1.6-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6z"/><path d="M17.5 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg><i class="pl"></i>`;document.body.appendChild(b);b.onclick=()=>toggle(1);
 el=document.createElement("section");el.id="cop";el.className="glass card";el.setAttribute("role","dialog");el.setAttribute("aria-label","Yovi");
 el.innerHTML=`<div class="hd"><span class="av"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></span><div><b></b><small></small></div><button class="x" type="button"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="log" aria-live="polite"></div><form autocomplete="off"><input type="text" enterkeyhint="send" maxlength="240"><button class="ml" type="button" aria-label="Voice language"></button><button class="mic" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button><button class="snd" type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>`;
 document.body.appendChild(el);log=el.querySelector(".log");inp=el.querySelector("input");
 el.querySelector(".x").onclick=()=>toggle(0);inp.addEventListener("keydown",e=>{if(listening&&e.key.length===1){const v=inp.value;micStop(true);inp.value="";inp.placeholder=UI().ph}});micB=el.querySelector(".mic");micB.onclick=()=>{if(VR){vrStop();return}if(useVR()){vrStart();return}if(listening&&rec&&Date.now()-(rec.t||rec.t0||0)<20000)micStop();else micStart()};if(useVR()){
/* voice note like WhatsApp: tap = record until tap again or Enter; hold = record while held, send on release */
(function(){const B=micB;if(!B)return;B.style.touchAction="none";B.style.webkitUserSelect="none";B.style.userSelect="none";B.style.webkitTouchCallout="none";B.addEventListener("contextmenu",e=>e.preventDefault());
 let t0=0,down=0,stopUp=0,ht=0;
 B.onclick=e=>{if(e.detail===0){(VR&&!VR.pending)?vrStop():micStart()}};
 B.addEventListener("pointerdown",e=>{if(e.button>0)return;e.preventDefault();if((VR&&!VR.pending)){stopUp=1;return}t0=Date.now();down=1;stopUp=0;micStart();clearTimeout(ht);ht=setTimeout(()=>{if(down&&(VR&&!VR.pending))(inp.placeholder=micLang()==="ar"?"ارفع إصبعك للإرسال":"Release to send")},450)});
 const up=()=>{clearTimeout(ht);if(stopUp){stopUp=0;if((VR&&!VR.pending))vrStop();return}if(down){down=0;if(Date.now()-t0>450&&(VR&&!VR.pending))vrStop()}};
 B.addEventListener("pointerup",up);B.addEventListener("pointercancel",up)})();
}
 /* a tap or click outside the chat closes it (a drag on the map does not) */
 {let dn=null;document.addEventListener("pointerdown",e=>{dn=[e.clientX,e.clientY,e.target]},true);document.addEventListener("pointerup",e=>{if(!open||!dn)return;const t=dn[2],mv=Math.hypot(e.clientX-dn[0],e.clientY-dn[1]);dn=null;if(mv>8||!t||!t.closest)return;if(t.closest("#cop,#copB,#modal,#toast,.ats,#ats,#pano"))return;toggle(0)},true)}
 el.querySelector("form").onsubmit=e=>{e.preventDefault();if(VR){vrStop();return}const v=inp.value.trim();if(listening)micStop(true);if(!v)return;inp.value="";ask(v)};el.querySelector(".ml").onclick=()=>{const was=listening;if(was)micStop(true);setChatLang(cl()==="ar"?"en":"ar");if(was)micStart()};micPaint();
 el.addEventListener("click",e=>{const f=e.target.closest("[data-fb]");if(f){const [id,v]=f.dataset.fb.split(":");f.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===f));aPost("fb",{id,v:+v});return}const q=e.target.closest("[data-q]");if(q&&!busy){ask(q.dataset.q);return}const a=e.target.closest("[data-a]");if(a){e.stopPropagation();act(a.dataset.a);return}const pc=e.target.closest(".pc");if(pc){const n=window.K?K(pc.dataset.n):+pc.dataset.n;showPlot(n);if(mob())toggle(0)}});
 ["pointerdown","wheel","touchstart","touchmove"].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open&&!$("#modal").classList.contains("on"))toggle(0)});
 if(window.visualViewport){const kb=()=>{const v=visualViewport;const k=Math.max(0,innerHeight-v.height-v.offsetTop);el.style.setProperty("--kb",k+"px");el.style.setProperty("--vvh",v.height+"px");if(open)log.scrollTop=log.scrollHeight};visualViewport.addEventListener("resize",kb);visualViewport.addEventListener("scroll",kb)}
 labels();
 /* keep the button clear of the plot card on phones */
 new MutationObserver(()=>{if(mob()&&document.body.classList.contains("sel"))requestAnimationFrame(()=>document.documentElement.style.setProperty("--copC",(card.offsetHeight||400)+"px"))}).observe(document.body,{attributes:true,attributeFilter:["class"]});
 try{const s=JSON.parse(sessionStorage.getItem("anara-cop")||"null");if(s&&s.h&&s.h.length){hist=s.h;log.innerHTML=hist.join("");greeted=1;if(s.o&&!mob())toggle(1,1)}}catch(e){}}
function labels(){const u=UI();$("#copB").setAttribute("aria-label",u.ask);$("#copB").title=u.ask;el.dir=cl()==="ar"?"rtl":"ltr";el.querySelector(".hd b").innerHTML=(cl()==="ar"?"اسأل ":"Ask ")+'<img class="yl" src="img/yovilogo.png" alt="YOVI">';el.querySelector(".hd small").textContent=u.sub;inp.placeholder=u.ph;el.querySelector(".x").setAttribute("aria-label",u.close);el.querySelector(".snd").setAttribute("aria-label",u.send);micB&&micB.setAttribute("aria-label",cl()==="ar"?"تحدث":"Speak");try{micPaint()}catch(e){}}
function greet(){L=cl();log.querySelectorAll(".g").forEach(x=>x.remove());const a=document.createElement("div");a.className="m a g";a.innerHTML=`<p>${tr("هلا بك طال عمرك، أنا يوفي مساعدك في مشروع أنارا. اسألني عن المشروع، أو قل لي وش تدوّر عليه وأوريك إياه على المخطط.","Welcome. I am Yovi, your assistant for the Anara project. Ask me about the project, or tell me what you are looking for and I will show it on the plan.")}</p>`;
 const c=document.createElement("div");c.className="ch g";c.innerHTML=starters().map(x=>`<button type="button" data-q="${esc(x.q)}">${esc(x.q)}</button>`).join("");log.prepend(a,c);[a,c].forEach(x=>x.dir=cl()==="ar"?"rtl":"ltr");hist=[...log.children].filter(x=>!x.classList.contains("ty")).map(x=>x.outerHTML);if(log.children.length<=2)log.scrollTop=0}
function save(){try{sessionStorage.setItem("anara-cop",JSON.stringify({h:hist.slice(-40),o:open}))}catch(e){}}
function toggle(v,quiet){open=v?1:0;if(open)peekOff();document.body.classList.toggle("copO",!!open);if(open){try{fp(false)}catch(e){}barShut&&barShut();if(!quiet)window.track&&track("copilot_open",{});
  if(!greeted){greeted=1;greet()}
  setTimeout(()=>{log.scrollTop=log.scrollHeight;if(!mob())inp.focus();if(sel&&!mob()){try{cardPos()}catch(e){}}},80);if(sel&&mob()){/* keep the chosen plot in view above the sheet */}}
 else{if(listening)micStop(true);inp.blur();if(sel)requestAnimationFrame(()=>{try{cardPos()}catch(e){}})}save();requestAnimationFrame(()=>{try{frame()}catch(e){}})}
function post(role,html,cls){if(role==="a"&&vrT)setTimeout(vrTime,0);const d=document.createElement("div");d.className=cls||("m "+role);d.innerHTML=html;log.appendChild(d);hist.push(d.outerHTML);log.scrollTo({top:log.scrollHeight,behavior:"smooth"});return d}
function chipsRow(list){if(!list.length)return;const h=list.map(c=>c.q?`<button type="button" data-q="${esc(c.q)}">${esc(c.q)}</button>`:`<button type="button" data-a="${esc(c.a)}">${esc(c.l)}</button>`).join("");post("a",h,"ch")}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function plotCard(n){const u=byN[n];if(!u)return;const v=V[u.ty];
 post("a",`<img src="img/${v.img}.webp" alt=""><div><b>${esc(vName(u.ty))}<span class="n num">${nD(u.n)}</span></b><small>${tr("الأرض","Land")} <span class="num">${fL(u.area)}</span> ${tr("م²","m²")} · ${tr("البيعية","Saleable")} <span class="num">${nsaS(u,1)}</span> ${tr("م²","m²")} · <span class="num">${bedS(u)}</span> ${tr("غرف","beds")}</small><div class="sp"><i style="background:${ST[u.st]}"></i>${T[L].st[u.st]}${u.price&&u.st!=="s"?` · <span class="num">${N(u.price)}</span> ${tr("ر.س","SAR")}`:""}</div></div><div class="pa">${v.tour?`<button type="button" class="g" data-a="tour:${u.n}">${tr("جولة 360°","360° tour")}</button>`:""}<button type="button" data-a="reg:${u.n}">${u.st==="s"?tr("اطلب مشابهة","Request similar"):tr("سجّل اهتمامك","Register interest")}</button><button type="button" data-a="cmp:${u.n}">${tr("قارن","Compare")}</button></div>`,"pc").dataset.n=n;
 {const d=log.lastChild;d.setAttribute("data-n",n);hist[hist.length-1]=d.outerHTML}}
function act(a){const [k,v]=a.split(":");const n=window.K&&k!=="tourT"&&k!=="lang"&&k!=="href"?K(v):+v;
 if(k==="tour"&&byN[n]){openTour(byN[n].ty,n)}else if(k==="tourT"){openTour(v,sel&&byN[sel].ty===v?sel:"")}
 else if(k==="reg"){openReg(byN[n]?n:(sel||null))}
 else if(k==="cmp"&&byN[n]){if(!cmp.includes(n)){if(cmp.length>=3)cmp.shift();cmp.push(n)}trayDraw();if(cmp.length>=2){doCompare([...cmp])}else{post("a",`<p>${tr(`أضفت القطعة ${n} للمقارنة. اختر قطعة ثانية أو قل لي رقمها.`,`Plot ${n} is added to the comparison. Pick another plot or tell me its number.`)}</p>`);save()}}
 else if(k==="list"){toggle(0);setTimeout(()=>{fp(true);const b=$('#fp [data-tab="l"]');b&&b.click()},200)}
 else if(k==="reset"){fReset();fApply();fitSite(900);post("a",`<p>${tr("رجّعت المخطط يعرض كل الفلل.","The plan shows all villas again.")}</p>`);save()}
 else if(k==="lang"){setChatLang(v);try{micStart()}catch(e){}return}
 else if(k==="tel"){location.href="tel:"+TELN}else if(k==="href"){location.href=v+"?lang="+lang}
 window.track&&track("copilot_action",{action:k})}
let lastQ="",lastQT=0;
let viaMic=0;
const AIU="https://anara-guide.yovitech.workers.dev/ask";let AIH=[];
/* questions the rules cannot answer go to the AI fallback (worker /ask: Anara facts only, capped, guarded); null = keep the rules' reply */
async function aiAsk(q){const lng=isAr(q)?"ar":"en";let j=null;try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);let u="x";try{u=localStorage.getItem("anara-uid")||"x"}catch(e){}
  const res=await fetch(AIU,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q,lang:lng,hist:AIH.slice(-6),sel:(sel&&byN[sel]&&byN[sel].pl)||sel||0,u}),signal:ac.signal});clearTimeout(tm);if(res.ok)j=await res.json()}catch(e){}
 if(!j||j.off||!j.say||j.topic==="unknown")return null;
 L=lng;j.say=String(j.say).replace(/\s*[(（](?:شروق|ضي|فجر|Shurooq|Dhai|Fajr|[ADF])[)）]/g,"").replace(/(?:\b(?:model|Model)|نموذج|النموذج)\s+([ADF])\b(?:\s*(?:Shurooq|Dhai|Fajr|شروق|ضي|فجر))?/g,(m,k)=>(lng==="ar"?"نموذج "+V[k].ar:V[k].en)).replace(/\s{2,}/g," ").trim();const r=R();r.ai=1;r.t.push(j.say);AIH.push({r:"u",t:q},{r:"a",t:j.say});AIH=AIH.slice(-8);
 if(j.topic==="blocked"){r.chips.push(SALES());return r}
 const p=[...new Set((j.plots||[]).map(n=>window.K?K(n):n))].filter(n=>byN[n]);
 if(p.length===1){lastPlot=p[0];r.run.push(()=>showPlot(p[0]));if(mob())r.cards.push(p[0])}
 else if(p.length>1){lastList=p;lastIdx=0;r.run.push(()=>spotPlots(p.slice().reverse(),"",{quick:1,hold:1700,done:()=>showPlot(p[0])}));r.cards=p.slice(0,3)}
 if(j.action==="amenity"&&j.amenity&&S&&S.am&&S.am[j.amenity])r.run.push(()=>{const it=amItems([j.amenity]);if(it.length>1)spot(it,amName(j.amenity));else flyAm(j.amenity)});
 if(j.action==="zone"&&(j.zone==="NW"||j.zone==="SE"))r.run.push(()=>goZone(j.zone));
 if(j.action==="tour"&&V[j.model])r.chips.push({l:tr("ادخل جولة "+V[j.model].ar+" 360°","Open the "+V[j.model].en+" 360° tour"),a:"tourT:"+j.model});
 if(j.action==="register"||j.action==="sales"||(!p.length&&j.action==="none"))r.chips.push(SALES());
 return r}
let askQ=null;function ask(text,mic){if(busy){askQ=[text,mic];return}try{spotStop(1)}catch(e){}peekOff();viaMic=mic?1:0;text=String(text||"").replace(/\s+/g," ").trim();{const h=text.split(" ");if(h.length>=4&&h.length%2===0&&h.slice(0,h.length/2).join(" ")===h.slice(h.length/2).join(" "))text=h.slice(0,h.length/2).join(" ")}const now=Date.now();if(!text||(text===lastQ&&now-lastQT<4000))return;lastQ=text;lastQT=now;busy=1;post("u",esc(text));const ty=document.createElement("div");ty.className="ty";ty.innerHTML="<i></i><i></i><i></i>";log.appendChild(ty);log.scrollTo({top:log.scrollHeight,behavior:"smooth"});
 let r;try{r=answer(text)}catch(e){console.warn("copilot",e);L=isAr(text)?"ar":"en";r=R();r.t.push(tr("صار خطأ بسيط، جرّب تكتب طلبك بطريقة ثانية.","Something went wrong. Please try wording it differently."))}
 const micNote=()=>{if(mic&&r.unk){const o=L==="ar"?"en":"ar";r.t.push(o==="ar"?"إذا كنت تتكلم بالعربي، اضغط «العربية» وتكلّم من جديد.":"If you were speaking English, tap English and speak again.");r.chips.unshift({l:o==="ar"?"العربية":"English",a:"lang:"+o})}};
 const fin=()=>{if(!r.ai){AIH.push({r:"u",t:text},{r:"a",t:r.t.join(" ").slice(0,300)});AIH=AIH.slice(-8)}
 window.track&&track("copilot_ask",Object.assign({ok:r.unk?0:1,len:text.length,reply_lang:L},r.unk?{q:text.slice(0,90)}:{}));
 const qid=(function(){try{let s=sessionStorage.getItem("anara-sid");if(!s){s="z"+Math.random().toString(36).slice(2,7).padEnd(5,"0");sessionStorage.setItem("anara-sid",s)}return s}catch(e){return "z"+Math.random().toString(36).slice(2,7).padEnd(5,"0")}})()+Date.now().toString(36).slice(-6)+Math.random().toString(36).slice(2,6);aPost("log",{id:qid,q:text,lang:L,room:"MP:"+(sel||"plan")+(viaMic?":v":""),src:r.ai?"ai":r.unk?"unk":r.off?"off":"rule",key:"masterplan",a:r.t.join(" ")});
 setTimeout(()=>{ty.remove();if(r.t.length)post("a",r.t.map(x=>`<p>${esc(x)}</p>`).join(""));MA=0;r.run.forEach(f=>{try{f()}catch(e){console.warn("copilot run",e)}});const moved=MA&&r.run.length&&!r.unk;r.cards.filter(n=>mob()||n!==sel||r.cards.length>1).forEach(plotCard);chipsRow(r.chips);post("a",`<button type="button" data-fb="${qid}:1" aria-label="Helpful"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11v9H4v-9zM7 11l4-8a2.5 2.5 0 0 1 2.5 2.5V9h5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.300 20H7"/></svg></button><button type="button" data-fb="${qid}:-1" aria-label="Not helpful"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 13V4h3v9zM17 13l-4 8a2.5 2.5 0 0 1-2.500-2.500V15h-5a2 2 0 0 1-2-2.300l1.200-7A2 2 0 0 1 6.700 4H17"/></svg></button>`,"fb");busy=0;save();if(askQ){const q=askQ;askQ=null;setTimeout(()=>ask(q[0],q[1]),250)}if(moved&&open&&mob()&&!$("#modal.on")){const t=r.t.join(" ");setTimeout(()=>{if(!open||busy)return;toggle(0,1);peek(t);try{frame()}catch(e){}},viaMic?350:900)}},r.ai||viaMic?60:Math.min(700,300+text.length*6))};
 if((r.unk||r.weak)&&!r.off){const AIW=r.unk?8000:2800;Promise.race([aiAsk(text),new Promise(ok=>setTimeout(()=>ok(null),AIW))]).then(x=>{if(x)r=x;else micNote()}).catch(()=>micNote()).finally(fin)}else{micNote();fin()}}

/* ---------- wiring into the page ---------- */
function hook(){{const _go=window.go;if(typeof _go==="function")window.go=function(){MA=1;return _go.apply(this,arguments)}}
/* leave room for the chat when the map frames something */
 const _in=window.insets;window.insets=function(){const I=_in();if(open){if(mob())I.b=Math.max(I.b,el.offsetHeight+10);else{const r=el.getBoundingClientRect();if(r.left<innerWidth/2)I.l=Math.max(I.l,r.right+8);else I.r=Math.max(I.r,innerWidth-r.left+8)}}return I};
 const _av=window.availX;window.availX=function(w){let [a,b]=_av(w);if(open&&!mob()){const r=el.getBoundingClientRect();if(r.left<w/2)a=Math.max(a,r.right+8);else b=Math.min(b,r.left-8)}return[a,b]};
 /* a plot tapped on the map while the chat is open on a phone: show it in the chat, since the card is hidden */
 const _sel=window.select;window.select=function(n,o){_sel(n,o);if(byN[n])seen(n);if(open&&mob()&&byN[n]&&!(o&&o.from==="copilot")){lastPlot=n;seen(n);plotCard(n);save()}};
 const _p=window.pins;window.pins=function(){_p.apply(this,arguments);try{PG.forEach(g=>{g.el.style.transform=`translate(${g.p[0]*IW*view.s+view.x}px,${g.p[1]*IW*view.s+view.y}px)`})}catch(e){}if(!SP)return;try{const sc=view.s;for(let i=0;i<SP.items.length;i++){const it=SP.items[i];if(it.el&&!it.el.isConnected){spotStop();return}const x=it.p[0]*IW*sc+view.x,y=it.p[1]*IW*sc+view.y;if(it.mk)it.mk.style.transform=`translate(${x}px,${y}px)`;if(i===SP.i){SP.veil.style.setProperty("--sx",x+"px");SP.veil.style.setProperty("--sy",y+"px")}}}catch(e){}};
 /* the visitor takes the map back: the guided camera lets go */
 {const m=$("#map");const off=e=>{if(SP&&!(e.target.closest&&e.target.closest(".copMk,.am.copOn")))spotStop()};m.addEventListener("pointerdown",off,true);m.addEventListener("wheel",off,{capture:true,passive:true});document.addEventListener("keydown",e=>{if(e.key==="Escape")spotStop()})}
 const _r=window.render;let _pl=lang;window.render=function(){_r.apply(this,arguments);try{if(lang!==_pl){_pl=lang;CL="";L=lang;micL="";labels();if(greeted)freshChat();save()}else labels()}catch(e){}}}
function start(){if(typeof U==="undefined"||!U.length||typeof S==="undefined"||!S){return setTimeout(start,250)}build();hook();window.AnaraCopilot={ask:t=>{toggle(1);ask(t)},answer:t=>{try{spotStop(1)}catch(e){}return answer(t)},open:()=>toggle(1),close:()=>toggle(0)}}
start();
})();
