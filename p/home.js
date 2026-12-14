/* count-up numbers when they scroll into view */
const cFmt=(el,v)=>{const dec=+(el.dataset.dec||0);return (el.dataset.pre||"")+(dec?v.toFixed(dec):NF.format(Math.round(v)))+(el.dataset.suf||"")};
/* the target is re-read every frame, so live numbers that arrive mid-animation land on the right value */
function countUp(el){if(el._done)return;el._done=1;const t0=performance.now(),d=1600+Math.min(900,String(Math.round(+el.dataset.count)).length*120);
  const st=n=>{const k=Math.min(1,(n-t0)/d),q=1-Math.pow(1-k,4);el.textContent=cFmt(el,+el.dataset.count*q);if(k<1)requestAnimationFrame(st);else el._fin=1};requestAnimationFrame(st)}
const setLive=(el,v)=>{el.dataset.count=v;if(el._fin)el.textContent=cFmt(el,v)};
let io;function observe(){const bo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.backgroundImage=`url(${innerWidth<=900&&e.target.dataset.bgS?e.target.dataset.bgS:e.target.dataset.bg})`;bo.unobserve(e.target)}}),{rootMargin:"800px"});$$("[data-bg]").forEach(e=>bo.observe(e));io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("on");el.querySelectorAll&&el.querySelectorAll("[data-count]").forEach(countUp);if(el.dataset&&el.dataset.count)countUp(el);io.unobserve(el)}),{threshold:.18,rootMargin:"0px 0px -4% 0px"});
  $$(".rv,.clip,[data-count],.villa").forEach(e=>io.observe(e))}

function render(){const D=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.title=D.title;
  $$("[data-t]").forEach(e=>{const v=D[e.dataset.t];if(typeof v==="string")e.textContent=v});try{dmDraw()}catch(_){}
  $$("[data-href]").forEach(a=>a.href=href(a.dataset.href));$$(".lang .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  $("#infra").innerHTML=INFRA[lang].map(x=>`<span class="chip">${x}</span>`).join("");
  $("#faqs").innerHTML=FAQ[lang].map(([q,a])=>`<details><summary>${q}<span class="pm"><svg class="i" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M12 5v14M5 12h14"/></svg></span></summary><p>${a}</p></details>`).join("");
  if(io){io.disconnect();observe()}}
$$(".lang .chip").forEach(b=>b.onclick=()=>{if(lang===b.dataset.l)return;lang=b.dataset.l;try{localStorage.setItem("anara-lang",lang)}catch(e){}render()});

/* header: one logo, always visible; hides while scrolling down, returns on scroll up */
let ly=0;addEventListener("scroll",()=>{const y=scrollY,h=$("#hdr");document.body.classList.toggle("past",y>innerHeight*.5);if(y>ly+6&&y>120)h.classList.add("hide");else if(y<ly-6)h.classList.remove("hide");ly=y;
  $$("[data-par]").forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.style.transform=`translate3d(0,${(r.top*+e.dataset.par).toFixed(1)}px,0)`})},{passive:true});

/* live availability for the masterplan teaser */
/* every inventory number on this page comes from the same live file the masterplan uses (mp/units.json);
   the numbers written in the HTML are only a fallback if that file can't load */
fetch("mp/units.json",{cache:"no-cache"}).then(r=>r.json()).then(d=>{/* one row per villa (900 villas on 885 plots): a Fajr duplex plot and plot 2391 each carry two rows */const vc=u=>1;const c={a:0,r:0,s:0},ty=new Set();let tv=0;d.u.forEach(u=>{c[u[2]]=(c[u[2]]||0)+vc(u);tv+=vc(u);ty.add(u[1])});c.total=tv;c.plots=new Set(d.u.map(u=>u[0])).size;c.models=ty.size;
  $$("[data-ref]").forEach(e=>setLive(e,c[e.dataset.ref]??e.dataset.count))}).catch(()=>{});

render();observe();
const t0=performance.now();const bi=$("#boot .bar i");bi.style.width="60%";
let rd=0;const ready=()=>{if(rd++)return;bi.style.width="100%";setTimeout(()=>{$("#boot").classList.add("out");document.body.classList.add("ready");$$(".hero .rv").forEach(e=>e.classList.add("on"));$$(".hero [data-count]").forEach(countUp)},Math.max(250,1400-(performance.now()-t0)))};
const hi=new Image();hi.onload=hi.onerror=ready;hi.src=innerWidth>900?(document.documentElement.dir==="rtl"?"img/hero8_ar.webp":"img/hero8_en.webp"):"img/hero8_p.webp";setTimeout(ready,3500);

/* location teaser: keep the 16:9 map covering the section so the Anara pin stays on the site */
(function(){const w=document.getElementById("lmw"),sec=document.getElementById("location");if(!w)return;const f=()=>{const W=sec.clientWidth,H=sec.clientHeight;const k=Math.max(W/16,H/9)*(innerWidth<=900?1.5:1);w.style.width=k*16+"px";w.style.height=k*9+"px"};f();addEventListener("resize",f)})();

/* hide the corner badge once the footer (which carries its own) is on screen */
(function(){const f=document.querySelector("footer");if(!f)return;new IntersectionObserver(e=>document.body.classList.toggle("atfoot",e[0].isIntersecting)).observe(f)})();
/* phones: centre the map teaser on Anara */
(function(){const w=document.getElementById("lmw"),sec=document.getElementById("location");if(!w)return;const f=()=>{w.style.left=""};f();addEventListener("resize",f)})();

(function(){const b=document.getElementById("fsH");if(!b)return;const d=document.documentElement,rq=d.requestFullscreen||d.webkitRequestFullscreen;if(!rq||!(document.fullscreenEnabled||document.webkitFullscreenEnabled)){b.hidden=true;return}
 const on='<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',off='<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>';
 b.onclick=()=>{if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else rq.call(d)};
 const u=()=>{b.querySelector("svg").innerHTML=(document.fullscreenElement||document.webkitFullscreenElement)?on:off};document.addEventListener("fullscreenchange",u);document.addEventListener("webkitfullscreenchange",u)})();
function roadLabel(t,path,off,str,ar){/* Arabic: HTML label (correct letter joining on every browser), placed and rotated along the road */
 let tp=t.querySelector("textPath"),h=t._h;
 if(!ar){if(h)h.style.display="none";t.style.display="";if(!tp){t.textContent="";tp=document.createElementNS("http://www.w3.org/2000/svg","textPath");tp.setAttribute("href","#"+path.id);tp.setAttribute("text-anchor","middle");t.appendChild(tp)}tp.setAttribute("startOffset",off);if(tp.textContent!==str)tp.textContent=str;return}
 t.style.display="none";if(!h){h=t._h=document.createElement("span");h.className="rdl";h.setAttribute("aria-hidden","true");h.style.cssText="position:absolute;left:0;top:0;z-index:3;pointer-events:none;white-space:nowrap;font-family:var(--f);font-weight:600;color:#f6e3a6;-webkit-text-stroke:0;text-shadow:0 0 3px #14180b,0 0 3px #14180b,0 1px 2px #14180bcc,1px 0 2px #14180bcc,-1px 0 2px #14180bcc;direction:rtl;transform-origin:50% 50%";{const host=t.ownerSVGElement.parentElement;if(getComputedStyle(host).position==="static")host.style.position="relative";host.appendChild(h)}}
 const L=path.getTotalLength();const M=path.getScreenCTM();if(!L||!M){h.style.display="none";return}h.style.display="";
 const o=Math.max(1,Math.min(L-1,+off)),S=q=>{const r=q.matrixTransform(M);return[r.x,r.y]},a=S(path.getPointAtLength(Math.max(0,o-8))),b=S(path.getPointAtLength(Math.min(L,o+8))),p=S(path.getPointAtLength(o));
 let g=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;if(g>90)g-=180;if(g<-90)g+=180;
 const fs=parseFloat(getComputedStyle(t).fontSize)||14,sc=Math.hypot(M.a,M.b)||1,px=Math.max(11,Math.min(17,(+t.getAttribute("font-size")||fs)*sc));
 h.style.fontSize=px.toFixed(1)+"px";h.style.opacity=t.style.opacity===""?1:t.style.opacity;h.style.transition=t.style.transition||"";if(h.textContent!==str)h.textContent=str;
 const nx=-Math.sin(g*Math.PI/180),ny=Math.cos(g*Math.PI/180),dy=px*.45;const hr=h.parentElement.getBoundingClientRect();h.style.transform=`translate(${(p[0]+nx*dy-hr.left).toFixed(1)}px,${(p[1]+ny*dy-hr.top).toFixed(1)}px) translate(-50%,-50%) rotate(${g.toFixed(1)}deg)`;
}
function dmDraw(){const t=document.querySelector(".dmsvg text"),pa=document.getElementById("dmr");if(!t||!pa)return;roadLabel(t,pa,innerWidth<=900?1000:1010,T[lang].dmm,lang==="ar")}dmDraw();addEventListener("resize",dmDraw);
/* keep full screen when moving between pages: while full screen, open location/masterplan in an in-page layer */
(function(){const fsOn=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);let fr=null;
 const close=()=>{if(!fr)return;fr.style.opacity=0;setTimeout(()=>{fr&&fr.remove();fr=null;document.documentElement.style.overflow=""},350)};
 const hook=()=>{try{const d=fr.contentDocument;d.addEventListener("click",e=>{if(e.defaultPrevented)return;const a=e.target.closest("a[href]");if(!a||a.target==="_blank"||a.closest("[data-tour],[data-href=\"tourA\"]")||a.matches("[data-tour],[data-href=\"tourA\"]"))return;const h=a.getAttribute("href");const u=new URL(a.href);if(u.origin===location.origin&&u.pathname.replace(/index\.html$/,"")===location.pathname.replace(/index\.html$/,"")){e.preventDefault();close();const l=u.searchParams.get("lang");if(l&&l!==document.documentElement.lang){try{localStorage.setItem("anara-lang",l)}catch(_){}}}},true)}catch(e){}};
 const open=u=>{if(!fr){fr=document.createElement("iframe");fr.allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking; web-share; clipboard-write; microphone; autoplay";fr.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0;z-index:500;background:#0f1208;opacity:0;transition:opacity .35s";document.body.appendChild(fr);fr.addEventListener("load",hook)}document.documentElement.style.overflow="hidden";fr.src=u;requestAnimationFrame(()=>fr.style.opacity=1)};
 document.addEventListener("click",e=>{if(!fsOn())return;const a=e.target.closest("a[href]");if(!a||a.target==="_blank")return;const h=a.getAttribute("href")||"";if(/^(location|masterplan)\.html/.test(h)){e.preventDefault();open(h)}},true);
 const ex=()=>{if(!fsOn()&&fr){location.href=fr.contentWindow.location.href}};document.addEventListener("fullscreenchange",ex);document.addEventListener("webkitfullscreenchange",ex)})();

(function(){const b=document.getElementById("shH");if(!b)return;b.onclick=()=>{const ar=document.documentElement.lang==="ar";const u=location.origin+location.pathname.replace(/index\.html$/,"")+"?lang="+(ar?"ar":"en");
 AnaraShare({url:u,title:ar?"أنارا من شركة سمو العقارية · فلل في شرق الرياض":"Anara by Sumou · Villas in east Riyadh",text:ar?"أنارا من شركة سمو العقارية: مجتمع متكامل على طريق الدمام. استكشف المخطط واختر فيلتك.":"Anara by Sumou: an integrated community on Dammam Road. Explore the masterplan and find your villa.",img:"img/hero2.webp"})}})();
