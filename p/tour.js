/* Anara 360° interior tours: a villa-type picker and the tour itself, both inside the same experience (no new tab). */
(function(){
const TYPES=[
 {k:"A",en:"Shurooq",ar:"شروق",img:"img/shurooq.webp",beds:5,area:"388.88",url:"../"},
 {k:"D",en:"Dhai",ar:"ضي",img:"img/v_dhuha.webp",beds:4,area:"274.78",url:"../d/"},
 {k:"F",en:"Fajr",ar:"فجر",img:"img/v_fajr.webp",beds:5,area:"346.13",ea:"",dup:1,url:"../c/"}];
const L={en:{t:"Explore villa models",s:"Choose a villa and step inside in 360°",go:"Enter the tour",soon:"Coming soon",beds:"bedrooms",villa:"Villa",m2:"m²",dup:"Duplex",close:"Close",back:"All villas"},
 ar:{t:"استكشف نماذج الفلل",s:"اختر الفيلا وتجوّل بداخلها 360°",go:"ادخل الجولة",soon:"قريباً",beds:"غرف نوم",villa:"فيلا",m2:"م²",dup:"دوبلكس",close:"إغلاق",back:"كل الفلل"}};
const lg=()=>document.documentElement.lang==="ar"?"ar":"en";
let el=null,fr=null,pushed=false;
const css=`
body.tourhide>*:not(#tour){visibility:hidden!important}body.tourfull #tour.full{backdrop-filter:none;-webkit-backdrop-filter:none}
#tour{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;background:#07080599;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;pointer-events:none;transition:opacity .3s}
#tour.on{opacity:1;pointer-events:auto}
#tour .pk{width:min(760px,calc(100vw - 24px));max-height:calc(100svh - 24px);overflow:auto;padding:22px;border-radius:28px;background:linear-gradient(180deg,#191d10f5,#11140af7);box-shadow:0 0 0 1px #e9d9a62b,0 40px 80px -30px #000;transform:translateY(12px) scale(.98);transition:transform .45s cubic-bezier(.2,.9,.25,1.15)}
#tour.on .pk{transform:none}
#tour .hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px;color:#f4efe0}
#tour .hd h3{margin:0;font-weight:300;font-size:24px}#tour .hd p{margin:4px 0 0;font-size:13px;color:#f3f1e799}
#tour .x{width:40px;height:40px;border-radius:13px;border:0;background:#ffffff12;color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}
#tour .x svg{width:16px;height:16px;stroke:currentColor;stroke-width:2;fill:none}
#tour .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
#tour .vc{position:relative;display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#ffffff08;box-shadow:inset 0 0 0 1px #ffffff14;color:#f4efe0;text-align:start;border:0;padding:0;font:inherit;cursor:pointer;transition:transform .3s,box-shadow .3s}
#tour .vc:not([disabled]):hover{transform:translateY(-3px);box-shadow:inset 0 0 0 1px #e9d9a666,0 18px 30px -18px #000}
#tour .vc[disabled]{cursor:default}
#tour .vc .im{position:relative;aspect-ratio:4/3;overflow:hidden}
#tour .vc img{width:100%;height:100%;object-fit:cover;display:block}
#tour .vc[disabled] img{filter:grayscale(.55) brightness(.6)}
#tour .vc .tg{position:absolute;top:10px;inset-inline-start:10px;height:26px;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;font-size:11.5px;background:#0b0d07b3;backdrop-filter:blur(8px);color:#f3f1e7}
#tour .vc .bd{padding:12px 14px 14px;display:flex;flex-direction:column;gap:2px}
#tour .vc b{font-weight:400;font-size:18px}#tour .vc small{font-size:12px;color:#f3f1e780}
#tour .vc .go{margin-top:10px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13.5px;font-weight:600;background:linear-gradient(180deg,#efe2b6,#c8b57b);color:#12150a}
#tour .vc .go svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#tour .vc[disabled] .go{background:#ffffff0d;color:#f3f1e780;font-weight:500;box-shadow:inset 0 0 0 1px #ffffff1a}
#tour .fv{position:fixed;inset:0;background:#0b0d07;display:none}
#tour.full .pk{display:none}#tour.full .fv{display:block}#tour.full{background:#0b0d07}
#tour .fv iframe{width:100%;height:100%;border:0;display:block}
#tour .fv .bar{position:absolute;top:calc(12px + env(safe-area-inset-top));inset-inline-start:12px;display:flex;gap:8px;z-index:2}
#tour .fv .bar button{height:40px;padding:0 14px;border-radius:13px;border:0;display:flex;align-items:center;gap:8px;font:inherit;font-size:13px;color:#f4efe0;background:#12150acc;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px #ffffff24;cursor:pointer}
#tour .fv .bar svg{width:16px;height:16px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
[dir=rtl] #tour .fv .bar .bk svg{transform:scaleX(-1)}
#tour .ld{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;transition:opacity .4s}
#tour .ld i{width:36px;height:36px;border-radius:50%;border:2.5px solid #f1d98a44;border-top-color:#f1d98a;animation:trs .8s linear infinite}
@keyframes trs{to{transform:rotate(360deg)}}
@media (max-width:760px){#tour .pk{padding:16px;border-radius:24px}#tour .hd h3{font-size:20px}
 #tour .gr{grid-template-columns:1fr;gap:10px}#tour .vc{flex-direction:row;align-items:stretch}#tour .vc .im{width:42%;aspect-ratio:auto;flex:none}
 #tour .vc .bd{flex:1;justify-content:center}#tour .vc .go{height:36px;font-size:12.5px}}`;
const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',DOOR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13.2 21V3.2h7.3V21"/><path d="M13.2 3.2l4.2 1.7v14.6l-4.2 1.5" fill="currentColor" fill-opacity=".18"/><path d="M11 21h11"/><circle cx="7" cy="4.8" r="1.6"/><path d="M6.9 7.3 5.6 12.6l2.7 2.6.8 5.3"/><path d="M5.7 12.4 3.4 20.4"/><path d="M6.4 8.9l3 1.9 2.4-1.3"/><path d="M6.5 9.2 4 11.4"/></svg>';
function build(){if(el)return;const s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
 el=document.createElement("div");el.id="tour";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.innerHTML=`<div class="pk"><div class="hd"><div><h3></h3><p></p></div><button class="x c1">${X}</button></div><div class="gr"></div></div><div class="fv"><div class="ld"><i></i></div><div class="bar"><button class="bk"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><span></span></button><button class="c2">${X}<span></span></button></div></div>`;
 document.body.appendChild(el);
 el.querySelector(".c1").onclick=()=>close();el.querySelector(".c2").onclick=()=>close();el.querySelector(".bk").onclick=()=>pick(true);
 el.addEventListener("click",e=>{if(e.target===el&&!el.classList.contains("full"))close();const v=e.target.closest(".vc:not([disabled])");if(v)open(v.dataset.k)});
 addEventListener("keydown",e=>{if(e.key==="Escape"&&el.classList.contains("on"))close()});
 addEventListener("popstate",()=>{if(el.classList.contains("on")){pushed=false;close(true)}})}
function fill(){const l=lg(),T=L[l];el.querySelector(".hd h3").textContent=T.t;el.querySelector(".hd p").textContent=T.s;el.querySelector(".c1").setAttribute("aria-label",T.close);
 el.querySelector(".bk span").textContent=T.back;el.querySelector(".c2 span").textContent=T.close;
 el.querySelector(".gr").innerHTML=TYPES.map(v=>`<button class="vc" data-k="${v.k}" ${v.url?"":"disabled"}><span class="bd"><b>${l==="ar"?T.villa+" "+v.ar:v[l]+" "+T.villa}${v.dup?" · "+T.dup:""}</b><small><span class="num">${v.area}</span> ${T.m2}${v.ea?` <bdi dir="ltr" class="num">(${v.ea})</bdi>`:""} · <span class="num">${v.beds}</span> ${T.beds}</small><span class="go">${v.url?DOOR+T.go:T.soon}</span></span></button>`).join("")}
function mark(k){try{if(!pushed){const u=new URL(location.href);u.searchParams.set("tour",k||"1");history.pushState({tour:1},"",u);pushed=true}else{const u=new URL(location.href);u.searchParams.set("tour",k||"1");history.replaceState({tour:1},"",u)}}catch(e){}}
function pick(keep){document.body.classList.remove("tourfull","tourhide");window.track&&track("tour_picker_open");build();fill();if(fr){fr.remove();fr=null}el.classList.remove("full");el.classList.add("on");document.documentElement.style.overflow="hidden";mark("")}
function open(k,plot){build();fill();const v=TYPES.find(t=>t.k===k);window.track&&track("tour_start",{villa_type:k,plot:plot||"",available:!!(v&&v.url)});if(!v||!v.url){pick();return}
 try{localStorage.setItem("tourLang",lg())}catch(e){}el.classList.add("on","full");document.documentElement.style.overflow="hidden";document.body.classList.add("tourfull");setTimeout(()=>{if(el.classList.contains("full"))document.body.classList.add("tourhide")},450);const ld=el.querySelector(".ld");ld.style.opacity=1;
 if(fr)fr.remove();fr=document.createElement("iframe");fr.allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking; web-share; clipboard-write; microphone; autoplay";fr.setAttribute("allowfullscreen","");
 fr.src=v.url+(v.url.includes("?")?"&":"?")+"lang="+lg()+"&embed=1"+(plot?"&plot="+encodeURIComponent(plot):"");fr.onload=()=>{ld.style.opacity=0;let ok=false;try{const d=fr.contentDocument,T=L[lg()];const st=d.createElement("style");st.textContent=".anara-x{display:flex!important;align-items:center;justify-content:center;padding:0!important;width:32px;min-width:32px}.anara-sep{width:1px;align-self:stretch;margin:6px 2px;background:#ffffff2e}.anara-x svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}";d.head.appendChild(st);
   const swap=()=>{d.querySelectorAll(".lang").forEach(n=>{if(n.querySelector(".anara-x"))return;n.insertAdjacentHTML("afterbegin",`<button class="chip anara-x" aria-label="${T.close}" title="${T.close}">${X}</button><i class="anara-sep"></i>`);n.querySelector(".anara-x").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();close()},true)})};swap();new MutationObserver(swap).observe(d.body,{childList:true,subtree:true});
   d.addEventListener("keydown",e=>{if(e.key==="Escape")close()});ok=d.querySelectorAll(".anara-x").length>0}catch(e){}el.querySelector(".fv .bar").style.display=ok?"none":""};el.querySelector(".fv").prepend(fr);mark(k)}
function close(fromPop){if(!el)return;el.classList.remove("on","full");document.body.classList.remove("tourfull","tourhide");document.documentElement.style.overflow="";setTimeout(()=>{if(fr&&!el.classList.contains("on")){fr.remove();fr=null}},350);
 if(!fromPop&&pushed){pushed=false;try{history.back()}catch(e){}}else{try{const u=new URL(location.href);if(u.searchParams.has("tour")){u.searchParams.delete("tour");history.replaceState(null,"",u)}}catch(e){}}}
// every "360° tour" link opens the picker here instead of a new tab; links that name a type open that tour
document.addEventListener("click",e=>{const a=e.target.closest('[data-href="tourA"],[data-href="tourD"],[data-href="tourC"],[data-tour]');if(!a)return;e.preventDefault();e.stopPropagation();const k=a.dataset.tour||({tourD:"D",tourC:"F"})[a.dataset.href]||(a.dataset.t==="vA"?"A":"");let pl=a.dataset.plot||"";if(!pl){try{pl=new URL(a.href,location.href).searchParams.get("plot")||""}catch(_){}}k?open(k,pl):pick()},true);
window.AnaraTours={pick,open,close};
try{const q=new URLSearchParams(location.search).get("tour");if(q)addEventListener("load",()=>setTimeout(()=>{q==="1"?pick():open(q)},300))}catch(e){}
})();

(function(){const s=document.createElement("style");s.textContent=`#tour .vc .bd{padding:18px 18px 16px;gap:4px}#tour .vc b{font-size:20px}@media (max-width:760px){#tour .vc{flex-direction:column}#tour .vc .bd{padding:14px 16px}#tour .vc b{font-size:18px}}`;document.head.appendChild(s)})();