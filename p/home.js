"use strict";
const T={
ar:{loading:"جارٍ التحضير",nAbout:"عن أنارا",nPlan:"المخطط العام",nLoc:"الموقع",nVillas:"الفلل",nTour:"جولة ٣٦٠°",nFaq:"الأسئلة",find:"ابحث عن وحدتك",
eyebrow:"أنارا · شرق الرياض",heroT:"هنا، تجتمع تفاصيل الحياة.",heroS:"أنارا من سمو. مجتمع متكامل على طريق الدمام، يجمع المساكن والمساحات الخضراء والوجهات التجارية ضمن رؤية تمنح الحياة اليومية مساحة أوسع.",
sArea:"م² مساحة المشروع",sGreen:"مساحات خضراء",sPlots:"فيلا سكنية",sModels:"نماذج فلل",enter360:"ادخل الجولة ٣٦٠°",
aboutT:"حياة لم تعهدها من قبل.",aboutP1:"أنارا، الأيقونة الأكبر من نوعها لسمو العقارية في الرياض، مجتمع متكامل يجمع السكني والتجاري والإداري، ويعيد تعريف التناغم بين المعيشة والأعمال والرفاهية.",aboutP2:"مساحات سكنية عصرية، ووجهات تجارية حيوية، ومرافق ترفيهية ومساحات خضراء طبيعية، تنسج معًا مفهومًا أكثر ثراءً للحياة اليومية.",kvUnits:"وحدة سكنية",kvDist:"حيّان",kvAvail:"وحدة متاحة الآن",plots:"قطعة",
planT:"شاهد الصورة كاملة.",planP:"استكشف أنارا عبر المخطط العام التفاعلي: تعرّف على الأحياء السكنية والوجهات التجارية، واختر وحدتك لتطّلع على موقعها وتفاصيلها، ثم ادخل الفيلا بجولة ٣٦٠°.",planCta:"استكشف المخطط التفاعلي",
greenT:"مساحات خضراء تنبض في قلب الوجهة.",greenP:"ممشى الوادي يمتد بهدوء بين الحدائق والمسطحات الخضراء، وممرات المشاة والمناطق الترفيهية تقرّب الجيرة وتمنح كل يوم لحظة استرخاء خارج حدود المنزل.",f1:"حدائق ومسطحات خضراء",f2:"ممشى الوادي",f3:"ممرات مشاة",f4:"مناطق ترفيهية",f5:"مراكز تجارية",c1:"ممشى الوادي",c2:"الوادي من الأعلى",c3:"شوارع هادئة بين الفلل",
locT:"مكانك في امتداد الرياض.",locP:"في شرق الرياض، وعلى امتداد طريق الدمام النابض بالحياة، تتصل أنارا بأهم مراكز المدينة وشبكات الطرق الحيوية بكل سهولة.",road:"طريق الدمام · طريق الأمير محمد بن سلمان",locCta:"استكشف الموقع",min:"دقيقة",lsN:"وجهة قريبة",lsMin:"دقيقة إلى الأقرب",lsAir:"دقيقة إلى المطار",nearby:"الأماكن القريبة",byCar:"بالسيارة",minDrive:"دقيقة بالسيارة",kmLine:"كم خط مستقيم",dirs:"الاتجاهات",zoomIn:"اقترب من أنارا",zoomOut:"عرض المنطقة",satCredit:"صورة فضائية مرخّصة مع المخطط العام لأنارا",mapNote:"صورة فضائية مرخّصة. الخطوط اتجاهات مباشرة، وأزمنة القيادة تقديرية.",
vT:"بيت يشبهك، ومساحة تناسبك.",vP:"ثلاثة نماذج فلل تجمع بين رحابة المساحات العائلية وخصوصية المنزل وحفاوة الاستقبال، بواجهات تستلهم العمارة السعودية برؤية معاصرة.",
area:"م² المساحة البيعية",beds:"غرف نوم",nplots:"قطعة",gf:"الأرضي",ff:"الأول",sf:"الملحق",tour360:"جولة ٣٦٠°",soon:"جولة ٣٦٠° قريبًا",onPlan:"على المخطط",
tourT:"ادخل بيتك قبل أن يُبنى.",tourP:"جولة ٣٦٠° داخل فلل شروق، غرفة بغرفة وبأبعادها الحقيقية، بالعربية والإنجليزية.",t1:"تنقّل بين الأدوار والغرف بلمسة على الأرضية أو الباب.",t2:"جولة موجّهة بصوت راوٍ يأخذك من المدخل إلى السطح.",t3:"اسأل المساعد عن أي غرفة أو مساحة أو اتجاه الشمس، ويجيبك فورًا.",t4:"قِس أي مساحة بنفسك، وشارك المشهد مع عائلتك.",tourCta:"ابدأ الجولة",
inT:"من داخل فلل شروق.",i1:"مجلس الرجال",i2:"صالة الطعام",i3:"غرفة النوم الرئيسية",i4:"جلسة السطح",
invT:"لماذا تستثمر في أنارا.",iv1t:"مزايا متكاملة في وجهة واحدة",iv1p:"مساحات سكنية راقية ووجهات تجارية واعدة ومساحات خضراء ومرافق ترفيهية ورياضية، في بيئة ترفع جودة الحياة والقيمة الاستثمارية.",iv2t:"استثمار تحيط به الطبيعة",iv2p:"حدائق ومساحات مفتوحة في أنحاء أنارا تجعلها أكثر جاذبية للسكن والاستثمار، وتصنع قيمة مستدامة على المدى الطويل.",iv3t:"المستوى الأرقى من الفخامة",iv3p:"واجهات مميزة وتوزيع ذكي للمساحات وإطلالات راقية، وفق أرقى معايير العمارة المعاصرة.",infraT:"بنية تحتية ذكية بأعلى المعايير العالمية:",
smT:"سمو العقارية. نشكّل مدن المستقبل.",smP:"منذ عام 2007، تقود سمو العقارية تطوير المجتمعات والضواحي المتكاملة في المملكة، ملتزمة بالتسليم في الوقت المحدد ضمن مستهدفات رؤية 2030. وأنارا هي أيقونتها الأكبر في الرياض.",sm1:"م² مساحات تطويرية",sm2:"م² مساحات بنائية",sm3:"وحدة سكنية",sm4:"مشروع تطوير شامل",sm5:"مشروع بنية تحتية",sm6:"مدن في المملكة",
faqT:"الأسئلة الشائعة",ctaT:"من هنا، تبدأ رحلة اختيارك.",ctaP:"تصفّح الوحدات المتاحة، وادخل الفيلا بجولة ٣٦٠°، وتواصل مع فريق المبيعات لتبدأ خطوتك التالية.",call:"اتصل بنا",
fTag:"أنارا من سمو. هنا، تجتمع تفاصيل الحياة.",fExplore:"استكشف",fTours:"جولات ٣٦٠°",fContact:"تواصل معنا",vA:"فلل شروق",vDsoon:"فلل ضي · قريبًا",vCsoon:"فلل فجر · قريبًا",
disc:"الصور والتصوّرات المعمارية لأغراض توضيحية. تخضع مواصفات الوحدات وأسعارها وتوفرها للتأكيد. يُرجى التواصل مع فريق المبيعات للحصول على أحدث التفاصيل.",copy:"© 2026 أنارا. جميع الحقوق محفوظة.",
title:"أنارا من سمو | فلل ومجتمع سكني في الرياض"},
en:{loading:"PREPARING",nAbout:"About",nPlan:"Masterplan",nLoc:"Location",nVillas:"Villas",nTour:"360° tour",nFaq:"FAQ",find:"Find your home",
eyebrow:"Anara · East Riyadh",heroT:"Where life comes together.",heroS:"Anara by Sumou. An integrated community on Dammam Road, bringing homes, green spaces and retail together in a plan that gives everyday life more room.",
sArea:"m² masterplan",sGreen:"green spaces",sPlots:"villas",sModels:"villa models",enter360:"Step inside in 360°",
aboutT:"A life you have not known before.",aboutP1:"Anara is Sumou's largest landmark in Riyadh: an integrated community of homes, retail and offices that redefines the balance between living, working and leisure.",aboutP2:"Contemporary homes, lively retail, leisure facilities and natural green spaces, woven into a richer everyday life.",kvUnits:"homes",kvDist:"districts",kvAvail:"units available now",plots:"plots",
planT:"See the whole picture.",planP:"Explore Anara on the interactive masterplan: discover its districts and retail destinations, pick a unit to see its location and details, then step inside the villa in 360°.",planCta:"Explore the masterplan",
greenT:"Green spaces at the heart of the community.",greenP:"The Wadi Walk winds quietly through gardens and lawns, while walkways and leisure areas bring neighbours closer and give every day a moment outdoors.",f1:"Gardens and lawns",f2:"Wadi Walk",f3:"Walkways",f4:"Leisure areas",f5:"Retail centres",c1:"The Wadi Walk",c2:"The wadi from above",c3:"Quiet streets between the villas",
locT:"Your place in Riyadh's growth.",locP:"In east Riyadh, along the lively Dammam Road, Anara connects easily to the city's main centres and road network.",road:"Dammam Road · Prince Mohammed bin Salman Road",locCta:"Explore the location",min:"min",lsN:"nearby destinations",lsMin:"min to the nearest",lsAir:"min to the airport",nearby:"Nearby",byCar:"by car",minDrive:"min drive",kmLine:"km straight line",dirs:"Directions",zoomIn:"Zoom to Anara",zoomOut:"Show the area",satCredit:"Licensed satellite image with the Anara masterplan",mapNote:"Licensed satellite image. Lines show direction only; drive times are estimates.",
vT:"A home that suits you.",vP:"Three villa models that balance generous family space, privacy and hospitality, with façades inspired by Saudi architecture in a contemporary language.",
area:"m² saleable area",beds:"bedrooms",nplots:"plots",gf:"Ground",ff:"First",sf:"Annex",tour360:"360° tour",soon:"360° tour soon",onPlan:"On masterplan",
tourT:"Walk through your home before it is built.",tourP:"A 360° tour inside the Shurooq villa, room by room and true to size, in Arabic and English.",t1:"Move between floors and rooms with a tap on the floor or a doorway.",t2:"A narrated guided tour takes you from the entrance to the roof.",t3:"Ask the assistant about any room, size or where the sun falls, and get an answer at once.",t4:"Measure any space yourself and share the view with your family.",tourCta:"Start the tour",
inT:"Inside the Shurooq villa.",i1:"Men's majlis",i2:"Dining room",i3:"Master bedroom",i4:"Roof sitting area",
invT:"Why invest in Anara.",iv1t:"Everything in one destination",iv1p:"Fine homes, promising retail, green spaces and leisure and sports facilities, in a setting that raises quality of life and investment value.",iv2t:"An investment surrounded by nature",iv2p:"Gardens and open spaces across Anara make it more attractive to live in and invest in, building lasting value.",iv3t:"Luxury at its highest level",iv3p:"Distinctive façades, smart layouts and fine views, built to the highest standards of contemporary architecture.",infraT:"Smart infrastructure to the highest international standards:",
smT:"Sumou Real Estate. Shaping the cities of the future.",smP:"Since 2007, Sumou has led the development of integrated communities and suburbs across the Kingdom, delivering on time in line with Vision 2030. Anara is its largest landmark in Riyadh.",sm1:"m² developed land",sm2:"m² built-up area",sm3:"homes",sm4:"master-planned developments",sm5:"infrastructure projects",sm6:"cities in the Kingdom",
faqT:"Frequently asked questions",ctaT:"Your journey starts here.",ctaP:"Browse the available units, step inside the villa in 360° and contact our sales team to take your next step.",call:"Call us",
fTag:"Anara by Sumou. Where life comes together.",fExplore:"Explore",fTours:"360° tours",fContact:"Contact",vA:"Shurooq villa",vDsoon:"Dhuha villa · soon",vCsoon:"Fajr villa · soon",
disc:"Images and architectural visuals are for illustration only. Unit specifications, prices and availability are subject to confirmation. Please contact the sales team for the latest details.",copy:"© 2026 Anara. All rights reserved.",
title:"Anara by Sumou | Villas and a residential community in Riyadh"}};
const FAQ={ar:[["أين يقع مشروع أنارا؟","في شرق الرياض على طريق الدمام، على مقربة من طريق الأمير محمد بن سلمان، وعلى بعد نحو 25 دقيقة من مطار الملك خالد الدولي."],["ما أنواع الوحدات التي يضمها المشروع؟","ثلاثة نماذج فلل: شروق (5 غرف نوم، 388.88 م²)، وضي (4 غرف نوم، 274.78 م²)، وفجر الدوبلكس (5 غرف نوم، 346.13 م²)، إلى جانب مبانٍ سكنية تجارية."],["كيف يمكنني استكشاف المخطط العام؟","عبر المخطط العام التفاعلي: تصفّح الأحياء، وصفِّ الوحدات المتاحة، واختر قطعتك لتطّلع على موقعها وتفاصيلها."],["هل يمكنني استكشاف المشروع افتراضيًا؟","نعم. جولة ٣٦٠° داخل فلل شروق متاحة الآن بجولة موجّهة ومساعد يجيب عن أسئلتك، وجولتا ضي وفجر قريبًا."],["كيف أستفسر عن وحدة؟","اختر الوحدة من المخطط العام وسجّل اهتمامك، أو اتصل بفريق المبيعات على 920028029."],["كيف أتعرّف على الأسعار والوحدات المتاحة؟","الوحدات المتاحة معروضة على المخطط العام، وللأسعار وأحدث التفاصيل تواصل مع فريق المبيعات."]],
en:[["Where is Anara?","In east Riyadh on Dammam Road, close to Prince Mohammed bin Salman Road and about 25 minutes from King Khalid International Airport."],["What types of units are there?","Three villa models: Shurooq (5 bedrooms, 388.88 m²), Dhuha (4 bedrooms, 274.78 m²) and the Fajr duplex (5 bedrooms, 346.13 m²), plus mixed-use residential and retail buildings."],["How can I explore the masterplan?","On the interactive masterplan: browse the districts, filter available units and pick a plot to see its location and details."],["Can I explore the project virtually?","Yes. A 360° tour inside the Shurooq villa is live now, with a guided tour and an assistant that answers your questions. Dhuha and Fajr tours are coming soon."],["How do I enquire about a unit?","Pick the unit on the masterplan and register your interest, or call the sales team on 920028029."],["How do I find prices and availability?","Available units are shown on the masterplan. For prices and the latest details, contact the sales team."]]};
const INFRA={ar:["شبكة طرق","شبكة المياه","شبكة الكهرباء","شبكة الإنارة","شبكة الهاتف","شبكة الصرف الصحي","تصريف مياه الأمطار","ممرات مشاة"],en:["Road network","Water","Electricity","Street lighting","Telecom","Sewerage","Stormwater drainage","Walkways"]};
const VILLAS=[
 {img:"shurooq",ar:"شروق",en:"Shurooq",type:"Type A",area:"388.88",beds:5,plots:440,fl:[["189.77","gf"],["151.79","ff"],["47.32","sf"]],tour:"tourA"},
 {img:"dhuha",ar:"ضي",en:"Dhuha",type:"Type D",area:"274.78",beds:4,plots:431,fl:[["126.76","gf"],["113.32","ff"],["34.71","sf"]],tour:null},
 {img:"fajr",ar:"فجر",en:"Fajr",type:"Duplex",area:"346.13",beds:5,plots:14,fl:[["166.64","gf"],["118.94","ff"],["60.56","sf"]],tour:null}];
Object.assign(T.ar,{lgA:"متاحة",lgR:"محجوزة",lgS:"مباعة",invE:"الاستثمار",kmRoad:"كم بالطريق",mapNote:"صورة فضائية مرخّصة مع المخطط العام. المسارات على شبكة الطرق، وأزمنة القيادة تقديرية.",dmm:"طريق الدمام",toDmm:"إلى الدمام",toRyd:"إلى الرياض",openPlan:"استكشف المخطط العام",eyebrow:"شرق الرياض · طريق الدمام"});
Object.assign(T.en,{lgA:"Available",lgR:"Reserved",lgS:"Sold",invE:"Investment",kmRoad:"km by road",mapNote:"Licensed satellite image with the masterplan. Routes follow the road network; drive times are estimates.",dmm:"Dammam Road",toDmm:"To Dammam",toRyd:"To Riyadh",openPlan:"Explore the masterplan",eyebrow:"East Riyadh · Dammam Road"});
const TOUR_A="https://anara.yovistudios.com/";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang=(()=>{try{const q=new URLSearchParams(location.search).get("lang");if(q==="en"||q==="ar")return q;const s=localStorage.getItem("anara-lang");if(s==="en"||s==="ar")return s}catch(e){}return "ar"})();
const t=k=>T[lang][k];
const href=k=>k==="mp"?`masterplan.html?lang=${lang}`:k==="tourA"?`${TOUR_A}?lang=${lang}`:"#";
const NF=new Intl.NumberFormat("en-US");

/* count-up numbers when they scroll into view */
function countUp(el){if(el._done)return;el._done=1;const to=+el.dataset.count,dec=+(el.dataset.dec||0),pre=el.dataset.pre||"",suf=el.dataset.suf||"",t0=performance.now(),d=1600+Math.min(900,String(Math.round(to)).length*120);
  const st=n=>{const k=Math.min(1,(n-t0)/d),q=1-Math.pow(1-k,4),v=to*q;el.textContent=pre+(dec?v.toFixed(dec):NF.format(Math.round(v)))+suf;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
let io;function observe(){const bo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.backgroundImage=`url(${e.target.dataset.bg})`;bo.unobserve(e.target)}}),{rootMargin:"800px"});$$("[data-bg]").forEach(e=>bo.observe(e));io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("on");el.querySelectorAll&&el.querySelectorAll("[data-count]").forEach(countUp);if(el.dataset&&el.dataset.count)countUp(el);io.unobserve(el)}),{threshold:.18,rootMargin:"0px 0px -4% 0px"});
  $$(".rv,.clip,[data-count],.villa").forEach(e=>io.observe(e))}

function render(){const D=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.title=D.title;
  $$("[data-t]").forEach(e=>{const v=D[e.dataset.t];if(typeof v==="string")e.textContent=v});
  $$("[data-href]").forEach(a=>a.href=href(a.dataset.href));$$(".lang .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  $("#infra").innerHTML=INFRA[lang].map(x=>`<span class="chip">${x}</span>`).join("");
  const mx=Math.max(...VILLAS.flatMap(v=>v.fl.map(f=>+f[0])));
  $("#vgrid").innerHTML=VILLAS.map((v,i)=>`<article class="villa glass card rv d${i+1}${$("#vgrid .villa.on")?" on":""}"><div class="ph"><img src="img/${v.img}.webp" alt="" loading="lazy"><span class="tag glass dark">${v.tour?D.tour360:D.soon}</span></div>
    <div class="bd"><h3><small>${lang==="ar"?"فيلا":"Villa"}</small>${v[lang]}</h3>
    <div class="facts"><div><b class="num">${v.area}</b><span>${D.area}</span></div><div><b class="num">${v.beds}</b><span>${D.beds}</span></div><div><b class="num">${v.plots}</b><span>${D.nplots}</span></div></div>
    <div class="bars">${v.fl.map(f=>`<div class="b"><span>${D[f[1]]}</span><span class="t"><i style="--w:${(+f[0]/mx*100).toFixed(1)}%"></i></span><span class="num">${f[0]}</span></div>`).join("")}</div>
    <div class="act">${v.tour?`<a class="btn gold" href="${href("tourA")}" target="_blank" rel="noopener">${D.tour360}</a>`:`<span class="btn line" aria-disabled="true">${D.soon}</span>`}<a class="btn line" href="${href("mp")}">${D.onPlan}</a></div></div></article>`).join("");
  $("#faqs").innerHTML=FAQ[lang].map(([q,a])=>`<details><summary>${q}<span class="pm"><svg class="i" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M12 5v14M5 12h14"/></svg></span></summary><p>${a}</p></details>`).join("");
  if(window.LOC)LOC.lang();if(io){io.disconnect();observe()}}
$$(".lang .chip").forEach(b=>b.onclick=()=>{if(lang===b.dataset.l)return;lang=b.dataset.l;try{localStorage.setItem("anara-lang",lang)}catch(e){}render()});

/* header: one logo, always visible; hides while scrolling down, returns on scroll up */
let ly=0;addEventListener("scroll",()=>{const y=scrollY,h=$("#hdr");if(y>ly+6&&y>120)h.classList.add("hide");else if(y<ly-6)h.classList.remove("hide");ly=y;
  $$("[data-par]").forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.style.transform=`translate3d(0,${(r.top*+e.dataset.par).toFixed(1)}px,0)`})},{passive:true});

/* live availability for the masterplan teaser */
fetch("mp/units.json").then(r=>r.json()).then(d=>{const c={a:0,r:0,s:0};d.u.forEach(u=>c[u[2]]++);$$("[data-ref]").forEach(e=>e.dataset.count=c[e.dataset.ref]);$("#kvAv").dataset.count=c.a}).catch(()=>{});

/* ---------- LOCATION: full-screen map on the licensed satellite image ---------- */
const ICO={airport:'<path d="M2 16l20-6-20-6 4 6zM6 10h8"/>',education:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',shopping:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',landmark:'<path d="M4 21h16M6 21V10l6-6 6 6v11M10 21v-5h4v5"/>',leisure:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>'};
const CAT={ar:{all:"الكل",airport:"مطار",education:"تعليم",shopping:"تسوّق",health:"صحة",landmark:"معلم",leisure:"ترفيه"},en:{all:"All",airport:"Airport",education:"Education",shopping:"Shopping",health:"Health",landmark:"Landmark",leisure:"Leisure"}};
window.LOC=(function(){
  const sec=$("#location"),map=$("#lmap"),w=$("#lw"),svg=$("#lsvg"),ov=$("#lov");let D=null,W=0,H=0;const v={s:.1,x:0,y:0};let minS=.02,maxS=1.2,anim=0,dirty=1,sel=-1,cat="all",tick=0;
  const NS="http://www.w3.org/2000/svg";const mob=()=>innerWidth<=860;
  function ins(){const m=mob(),pr=$("#lpanel").getBoundingClientRect(),sr=sec.getBoundingClientRect();if(m)return{l:0,r:0,t:110,b:$("#lpanel").classList.contains("min")?60:sr.bottom-pr.top+10};const R=pr.width+30;return lang==="ar"?{l:R,r:20,t:80,b:30}:{l:20,r:R,t:80,b:30}}
  function fit(b,ms=1100,pad=.86){const vw=map.clientWidth,vh=map.clientHeight,I=ins();const aw=vw-I.l-I.r,ah=vh-I.t-I.b;const s=Math.max(minS,Math.min(maxS,Math.min(aw/(b[2]-b[0]),ah/(b[3]-b[1]))*pad));go({s,x:I.l+aw/2-(b[0]+b[2])/2*s,y:I.t+ah/2-(b[1]+b[3])/2*s},ms)}
  function clamp(){const vw=map.clientWidth,vh=map.clientHeight;minS=Math.max(vw/W,vh/H)*.999;v.s=Math.max(minS,Math.min(maxS,v.s));v.x=Math.min(0,Math.max(vw-W*v.s,v.x));v.y=Math.min(0,Math.max(vh-H*v.s,v.y))}
  function go(to,ms){cancelAnimationFrame(anim);const sv={...v};Object.assign(v,to);clamp();const T2={...v};Object.assign(v,sv);const fr={...v},t0=performance.now(),e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
    const st=n=>{const k=ms?Math.min(1,(n-t0)/ms):1,q=e(k);const ls=Math.log(fr.s)+(Math.log(T2.s)-Math.log(fr.s))*q;v.s=Math.exp(ls);const f=Math.abs(T2.s-fr.s)>1e-9?(v.s-fr.s)/(T2.s-fr.s):q;v.x=fr.x+(T2.x-fr.x)*f;v.y=fr.y+(T2.y-fr.y)*f;dirty=1;if(k<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)}
  function zoomAt(f,cx,cy,ms){const s=Math.max(minS,Math.min(maxS,v.s*f)),wx=(cx-v.x)/v.s,wy=(cy-v.y)/v.s;go({s,x:cx-wx*s,y:cy-wy*s},ms||0)}
  const TL={};
  function tiles(){const s=v.s*(devicePixelRatio||1);const L=s>.55?3:s>.26?2:s>.13?1:0;if(!L)return;const f=L===3?1:L===2?2:4,T=512*f,vw=map.clientWidth,vh=map.clientHeight;
    const x0=Math.max(0,Math.floor(-v.x/v.s/T)),y0=Math.max(0,Math.floor(-v.y/v.s/T)),x1=Math.min(Math.ceil(W/T)-1,Math.floor((vw-v.x)/v.s/T)),y1=Math.min(Math.ceil(H/T)-1,Math.floor((vh-v.y)/v.s/T));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const id=L+"_"+x+"_"+y;if(TL[id])continue;const el=new Image();el.decoding="async";el.style.cssText=`left:${x*T}px;top:${y*T}px;width:${Math.min(T,W-x*T)}px;height:${Math.min(T,H-y*T)}px;z-index:${L};visibility:hidden`;el.onload=()=>el.style.visibility="";el.src=`loc/${L}/${x}_${y}.webp`;$("#ltiles").appendChild(el);TL[id]=el}}
  const P=(p)=>[p[0]*v.s+v.x,p[1]*v.s+v.y];
  const pd=a=>"M"+a.map(p=>p[0]+" "+p[1]).join("L");
  let routeEl=null,routeGlow=null,carEl=null,routeLen=0,routeT0=0,dm=[],DMpts=[];
  function build(){svg.setAttribute("width",W);svg.setAttribute("height",H);svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
    let s=`<defs><filter id="gl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
    // Prince Mohammed bin Salman Road (subtle) and Dammam Road (highlighted)
    D.roads[1].r.forEach(p=>s+=`<path d="${pd(p)}" fill="none" stroke="#e4dfd0" stroke-opacity=".38" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`);
    D.roads[0].r.forEach(p=>s+=`<path d="${pd(p)}" fill="none" stroke="#f0d68e" stroke-opacity=".22" stroke-width="14" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path class="dmm" d="${pd(p)}" fill="none" stroke="#f6dd95" stroke-width="4.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`);
    D.site.o.forEach(p=>s+=`<path d="${pd(p)}Z" fill="#e4dfd0" fill-opacity=".28" stroke="#f3f1e7" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`);
    s+=`<path id="rg" d="" pathLength="1" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-linecap="round" stroke-linejoin="round"/><path id="rt" d="" pathLength="1" fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round"/><circle id="rc" r="0" fill="#fff"/>`;
    svg.innerHTML=s;routeEl=$("#rt");routeGlow=$("#rg");
    DMpts=D.roads[0].r.reduce((a,b)=>a.length>b.length?a:b);
    // overlay markers
    ov.innerHTML="";D.places.forEach((p,i)=>{const d=document.createElement("div");d.className="poi";d.dataset.i=i;d.innerHTML=`<div class="dot glass dark"><span class="ic"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></span></div><div class="lb"></div>`;d.onclick=e=>{e.stopPropagation();pick(i)};ov.appendChild(d);p.el=d});
    const h=document.createElement("div");h.className="ahome";h.innerHTML=`<span class="beam"></span><span class="pulse"></span><a class="hc glass dark" href="${href("mp")}">${$("#hdr .home").innerHTML}<img src="img/by_sumou_white.png" alt=""><small><span data-x="openPlan"></span><svg class="i" viewBox="0 0 24 24" style="width:12px;height:12px"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small></a>`;ov.appendChild(h);D.homeEl=h;
    ["rl1","rl2","dd","dr"].forEach(k=>{const e=document.createElement("div");e.className=k[0]==="r"?"rlab":"rdir";e.innerHTML=`<div class="in${k[0]==="d"?" glass dark":""}"></div>`;ov.appendChild(e);dm.push(e)});
    lang_()}
  function lang_(){if(!D)return;D.places.forEach(p=>p.el.querySelector(".lb").textContent=p.n[lang]);ov.querySelectorAll("[data-x]").forEach(e=>e.textContent=t(e.dataset.x));
    D.homeEl.querySelector(".hc").href=href("mp");
    $("#lcats").innerHTML=["all",...new Set(D.places.map(p=>p.k))].map(k=>`<button class="chip" data-c="${k}" aria-pressed="${cat===k}">${CAT[lang][k]}</button>`).join("");
    $("#places").innerHTML=D.places.map((p,i)=>`<li data-i="${i}" class="${i===sel?"on":""}" ${cat!=="all"&&p.k!==cat?"hidden":""}><span class="ic"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></span><span class="nm">${p.n[lang]}</span><span class="tm"><span class="num">${p.t}</span> ${t("min")}</span></li>`).join("");
    dm[0].firstChild.textContent=t("dmm");dm[1].firstChild.textContent=t("dmm");if(sel>=0)cardFill();dirty=1}
  // position along Dammam Road at a given arc distance from the point nearest the site
  function along(d){const a=DMpts;let bi=0,bd=1e18;a.forEach((p,i)=>{const q=(p[0]-D.site.p[0])**2+(p[1]-D.site.p[1])**2;if(q<bd){bd=q;bi=i}});let i=bi,rem=Math.abs(d),dir=d>0?-1:1;
    while(rem>0){const j=i+dir;if(j<0||j>=a.length)break;const L=Math.hypot(a[j][0]-a[i][0],a[j][1]-a[i][1]);if(L>=rem){const f=rem/L;return{p:[a[i][0]+(a[j][0]-a[i][0])*f,a[i][1]+(a[j][1]-a[i][1])*f],ang:Math.atan2(a[j][1]-a[i][1],a[j][0]-a[i][0])}}rem-=L;i=j}
    const j=Math.max(0,Math.min(a.length-1,i-dir));return{p:a[i],ang:Math.atan2(a[i][1]-a[j][1],a[i][0]-a[j][0])}}
  function place(el,p,show,extra=""){const q=P(p);el.style.opacity=show?1:0;el.style.transform=`translate(${q[0]}px,${q[1]}px)${extra}`}
  function frame(){if(!D)return;requestAnimationFrame(frame);if(!dirty&&!routeT0)return;dirty=0;sec.classList.add('moving');clearTimeout(sec._mt);sec._mt=setTimeout(()=>sec.classList.remove('moving'),180);clamp();w.style.transform=`translate3d(${v.x}px,${v.y}px,0) scale(${v.s})`;tiles();
    D.places.forEach(p=>place(p.el,p.p,true));place(D.homeEl,D.site.p,true);
    // Dammam Road name + direction pills, kept on screen around Anara
    const sc=Math.min(map.clientWidth,map.clientHeight)/v.s;const z=v.s>.09;
    const l1=along(sc*.22),l2=along(-sc*.22),dd=along(sc*.36),dr=along(-sc*.36);
    const deg=a=>{let g=a*180/Math.PI;if(g>90)g-=180;if(g<-90)g+=180;return g};
    place(dm[0],l1.p,z,"");dm[0].firstChild.style.transform=`translate(-50%,-160%) rotate(${deg(l1.ang)}deg)`;
    place(dm[1],l2.p,false);
    // which end of Dammam Road is "toward Dammam": the north-east end (first points of the path)
    const arrow=a=>`<svg viewBox="0 0 24 24" style="transform:rotate(${a*180/Math.PI}deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
    place(dm[2],dd.p,true);dm[2].firstChild.innerHTML=`${arrow(dd.ang)}<span>${t("toDmm")}</span>`;
    place(dm[3],dr.p,true);dm[3].firstChild.innerHTML=`${arrow(dr.ang)}<span>${t("toRyd")}</span>`;
    if(sel>=0)cardPos();
    if(routeT0){const k=Math.min(1,(performance.now()-routeT0)/1700),q=1-Math.pow(1-k,3);routeEl.style.strokeDashoffset=routeLen*(1-q);routeGlow.style.strokeDashoffset=routeLen*(1-q);const L=routeEl.getTotalLength(),pt=routeEl.getPointAtLength(L*q),rc=$('#rc');rc.setAttribute('cx',pt.x);rc.setAttribute('cy',pt.y);rc.setAttribute('r',6/v.s);if(k>=1)routeT0=0}
    if(routeEl){routeEl.style.strokeWidth=4/v.s;routeGlow.style.strokeWidth=14/v.s;const rc=$('#rc');if(rc&&+rc.getAttribute('r'))rc.setAttribute('r',6/v.s)}}
  function pick(i,fromList){sel=i;sec.classList.add('picked');const p=D.places[i];D.places.forEach((q,j)=>{q.el.classList.toggle("on",j===i);q.el.classList.toggle("dim",j!==i&&cat!=="all"&&q.k!==cat)});$$("#places li").forEach(l=>l.classList.toggle("on",+l.dataset.i===i));
    const d=pd(p.r);routeEl.setAttribute("d",d);routeGlow.setAttribute("d",d);routeLen=1;[routeEl,routeGlow].forEach(e=>{e.style.strokeDasharray="1 1";e.style.strokeDashoffset=1});
    const xs=p.r.map(q=>q[0]).concat(D.site.p[0],p.p[0]),ys=p.r.map(q=>q[1]).concat(D.site.p[1],p.p[1]);const b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];const pad=300;
    fit([b[0]-pad,b[1]-pad-500,b[2]+pad,b[3]+pad],1100,.9);setTimeout(()=>{routeT0=performance.now();dirty=1},500);
    cardFill();$("#pcard").classList.remove("on");setTimeout(()=>{$("#pcard").classList.add("on");dirty=1},900);
    if(fromList&&mob())$("#lpanel").classList.add("min"),sec.classList.add("pmin")}
  function cardFill(){const p=D.places[sel];$("#pcC").textContent=CAT[lang][p.k];$("#pcN").textContent=p.n[lang];$("#pcT").textContent=p.t;$("#pcK").textContent=p.m;$("#pcG").href=p.u}
  function cardPos(){const p=D.places[sel],c=$("#pcard"),q=P(p.p),cw=c.offsetWidth||270,ch=(c.firstChild.offsetHeight||170)+30,vw=map.clientWidth,vh=map.clientHeight;
    const x=Math.max(cw/2+10,Math.min(vw-cw/2-10,q[0])),y=Math.max(ch+70,Math.min(vh-10,q[1]));c.style.transform=`translate(${x}px,${y}px)`;c.querySelector(".tp").style.left=`calc(50% + ${Math.max(-cw/2+20,Math.min(cw/2-20,q[0]-x))}px)`}
  function unpick(){sel=-1;$('#rc').setAttribute('r',0);sec.classList.remove('picked');$("#pcard").classList.remove("on");D.places.forEach(q=>q.el.classList.remove("on"));$$("#places li").forEach(l=>l.classList.remove("on"));routeEl.setAttribute("d","");routeGlow.setAttribute("d","")}
  $("#pcX").onclick=unpick;
  $("#places").addEventListener("click",e=>{const l=e.target.closest("li");if(l)pick(+l.dataset.i,1)});
  $("#lcats").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;cat=b.dataset.c;lang_();D.places.forEach(q=>q.el.classList.toggle("dim",cat!=="all"&&q.k!==cat))});
  const tog=()=>{$("#lpanel").classList.toggle("min");sec.classList.toggle("pmin",$("#lpanel").classList.contains("min"))};$("#lpH").onclick=tog;
  const ctr=()=>[map.clientWidth/2,map.clientHeight/2];
  $("#lzI").onclick=()=>zoomAt(1.7,...ctr(),400);$("#lzO").onclick=()=>zoomAt(1/1.7,...ctr(),400);
  $("#lzA").onclick=()=>{unpick();fit(D.ap,1300,.9)};$("#lzF").onclick=()=>{unpick();fit(D.ov,1100)};
  // pointer: drag + pinch; wheel zooms only once the map fills the screen (so page scrolling keeps working)
  const pts=new Map();let dg=null,pn=null,mv=0;
  map.addEventListener("pointerdown",e=>{if(e.target.closest(".poi,.home"))return;map.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cancelAnimationFrame(anim);mv=0;if(pts.size===1)dg={x:e.clientX,y:e.clientY,vx:v.x,vy:v.y};else{const [a,b]=[...pts.values()];pn={d:Math.hypot(a.x-b.x,a.y-b.y),s:v.s,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,vx:v.x,vy:v.y};dg=null}});
  map.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const r=map.getBoundingClientRect();
    if(pn&&pts.size>=2){const [a,b]=[...pts.values()];const s=Math.max(minS,Math.min(maxS,pn.s*Math.hypot(a.x-b.x,a.y-b.y)/pn.d)),cx=(a.x+b.x)/2-r.left,cy=(a.y+b.y)/2-r.top;const wx=(pn.cx-r.left-pn.vx)/pn.s,wy=(pn.cy-r.top-pn.vy)/pn.s;v.s=s;v.x=cx-wx*s;v.y=cy-wy*s;dirty=1;return}
    if(dg){const dx=e.clientX-dg.x,dy=e.clientY-dg.y;if(!mv&&Math.hypot(dx,dy)>5){mv=1;map.classList.add("drag")}if(mv){v.x=dg.vx+dx;v.y=dg.vy+dy;dirty=1}}});
  const up=e=>{pts.delete(e.pointerId);map.classList.remove("drag");if(pts.size<2)pn=null;dg=null};map.addEventListener("pointerup",up);map.addEventListener("pointercancel",up);
  map.addEventListener("wheel",e=>{const r=sec.getBoundingClientRect();if(Math.abs(r.top)>8&&!e.ctrlKey)return;e.preventDefault();const m=map.getBoundingClientRect();zoomAt(Math.exp(-(e.ctrlKey?e.deltaY*3:e.deltaY)*.0018),e.clientX-m.left,e.clientY-m.top)},{passive:false});
  let C;
  async function init(){D=await (await fetch("loc/loc.json")).json();W=D.w;H=D.h;w.style.width=W+"px";w.style.height=H+"px";const b=$("#lb0");b.style.cssText=`left:0;top:0;width:${W}px;height:${H}px`;b.src="loc/b.webp";
    build();clamp();const vw=map.clientWidth;v.s=minS;dirty=1;frame();fit(D.ov,0);
    C=Compass($("#lcmp"),{lang:()=>lang,onMode:c=>{const g=svg.querySelector("#cg");g&&g.remove();if(c.mode===1||c.mode===2){const L=7000,o=D.site.p;const ray=(az,col)=>{const a=az*Math.PI/180;return `<path d="M${o[0]} ${o[1]}L${o[0]+Math.sin(a)*L} ${o[1]-Math.cos(a)*L}" stroke="${col}" stroke-width="2.4" stroke-dasharray="10 9" vector-effect="non-scaling-stroke" fill="none"/>`};
      svg.insertAdjacentHTML("beforeend",`<g id="cg">${c.mode===1?ray(c.QIBLA,"#9fd08a"):ray(c.SUN.rise,"#f0c46a")+ray(c.SUN.set,"#e0784a")}</g>`)}}});
    // when the section enters the view, fly to Anara then show the area
    const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();fit(D.ap,0,.9);setTimeout(()=>fit(D.ov,2200),900)}},{threshold:.55});o.observe(sec)}
  addEventListener("resize",()=>{dirty=1});
  let started=0;const lazy=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=1;lazy.disconnect();init()}},{rootMargin:"600px"});lazy.observe(sec);
  return{lang:lang_}})();

render();observe();
const t0=performance.now();const bi=$("#boot .bar i");bi.style.width="60%";
let rd=0;const ready=()=>{if(rd++)return;bi.style.width="100%";setTimeout(()=>{$("#boot").classList.add("out");document.body.classList.add("ready");$$(".hero .rv").forEach(e=>e.classList.add("on"));$$(".hero [data-count]").forEach(countUp)},Math.max(250,1400-(performance.now()-t0)))};
const hi=new Image();hi.onload=hi.onerror=ready;hi.src=innerWidth>900?"img/hero.webp":"img/hero_s.webp";setTimeout(ready,3500);
