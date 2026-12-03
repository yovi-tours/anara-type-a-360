/* Anara · Location: full-screen map on the licensed satellite image */
const ICO={airport:'<path d="M2 16l20-6-20-6 4 6zM6 10h8"/>',education:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',shopping:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',landmark:'<path d="M4 21h16M6 21V10l6-6 6 6v11M10 21v-5h4v5"/>',leisure:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>'};
const CAT={ar:{all:"الكل",airport:"مطار",education:"تعليم",shopping:"تسوّق",health:"صحة",landmark:"معلم",leisure:"ترفيه"},en:{all:"All",airport:"Airport",education:"Education",shopping:"Shopping",health:"Health",landmark:"Landmark",leisure:"Leisure"}};
const hrefL=k=>k==="home"?`./?lang=${lang}`:href(k);
const map=$("#lmap"),w=$("#lw"),svg=$("#lsvg"),ov=$("#lov"),cv=$("#lcv"),cx2=cv.getContext("2d"),NS="http://www.w3.org/2000/svg";
let D=null,W=0,H=0,minS=.02,maxS=1.2,anim=0,dirty=1,sel=-1,cat="all",C=null;const v={s:.1,x:0,y:0};
const mob=()=>innerWidth<=860;
function ins(extraTop=0){const vw=map.clientWidth,vh=map.clientHeight,p=$("#lpanel").getBoundingClientRect();
  if(mob())return{l:20,r:20,t:84+extraTop,b:vh-p.top+16};const R=vw-p.left+16,Lp=p.right+16;return lang==="ar"?{l:Lp,r:20,t:90+extraTop,b:90}:{l:20,r:R,t:90+extraTop,b:90}}
function clamp(){const vw=map.clientWidth,vh=map.clientHeight;minS=Math.max(vw/W,vh/H);v.s=Math.max(minS,Math.min(maxS,v.s));v.x=Math.min(0,Math.max(vw-W*v.s,v.x));v.y=Math.min(0,Math.max(vh-H*v.s,v.y))}
function fitT(b,I,pad=.92){const vw=map.clientWidth,vh=map.clientHeight,aw=vw-I.l-I.r,ah=vh-I.t-I.b;const s=Math.min(aw/(b[2]-b[0]),ah/(b[3]-b[1]))*pad;return{s,x:I.l+aw/2-(b[0]+b[2])/2*s,y:I.t+ah/2-(b[1]+b[3])/2*s}}
function go(to,ms,done){cancelAnimationFrame(anim);const sv={...v};Object.assign(v,to);clamp();const T2={...v};Object.assign(v,sv);const fr={...v},t0=performance.now(),e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  // zoom out a little in the middle of long moves (fly-over), like a camera
  const far=Math.hypot((T2.x/T2.s)-(fr.x/fr.s),(T2.y/T2.s)-(fr.y/fr.s))*Math.min(fr.s,T2.s)/Math.max(map.clientWidth,1);
  const st=n=>{const k=ms?Math.min(1,(n-t0)/ms):1,q=e(k);let ls=Math.log(fr.s)+(Math.log(T2.s)-Math.log(fr.s))*q;if(far>.8)ls-=Math.sin(Math.PI*q)*Math.min(.6,far*.2);
    v.s=Math.exp(ls);const cxw=(map.clientWidth/2-fr.x)/fr.s+((map.clientWidth/2-T2.x)/T2.s-(map.clientWidth/2-fr.x)/fr.s)*q,cyw=(map.clientHeight/2-fr.y)/fr.s+((map.clientHeight/2-T2.y)/T2.s-(map.clientHeight/2-fr.y)/fr.s)*q;
    v.x=map.clientWidth/2-cxw*v.s;v.y=map.clientHeight/2-cyw*v.s;dirty=1;if(k<1)anim=requestAnimationFrame(st);else{Object.assign(v,T2);dirty=1;done&&done()}};anim=requestAnimationFrame(st)}
function zoomAt(f,x,y,ms){const s=Math.max(minS,Math.min(maxS,v.s*f)),wx=(x-v.x)/v.s,wy=(y-v.y)/v.s;go({s,x:x-wx*s,y:y-wy*s},ms||0)}
const TL={};
function tiles(){const s=v.s*(devicePixelRatio||1);const L=s>.55?3:s>.26?2:s>.13?1:0;if(!L)return;const f=L===3?1:L===2?2:4,T=512*f,vw=map.clientWidth,vh=map.clientHeight;
  const x0=Math.max(0,Math.floor(-v.x/v.s/T)),y0=Math.max(0,Math.floor(-v.y/v.s/T)),x1=Math.min(Math.ceil(W/T)-1,Math.floor((vw-v.x)/v.s/T)),y1=Math.min(Math.ceil(H/T)-1,Math.floor((vh-v.y)/v.s/T));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const id=L+"_"+x+"_"+y;if(TL[id])continue;const el=new Image();el.decoding="async";el.style.cssText=`left:${x*T}px;top:${y*T}px;width:${Math.min(T,W-x*T)}px;height:${Math.min(T,H-y*T)}px;z-index:${L};visibility:hidden`;el.onload=()=>el.style.visibility="";el.src=`loc/${L}/${x}_${y}.webp`;$("#ltiles").appendChild(el);TL[id]=el}}
const P=p=>[p[0]*v.s+v.x,p[1]*v.s+v.y];
const pd=a=>"M"+a.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L");
let DM=[],rname,rtD,rtR;
function build(){svg.setAttribute("width",W);svg.setAttribute("height",H);svg.setAttribute("viewBox",`0 0 ${W} ${H}`);let s="";
  D.roads[1].r.forEach(p=>s+=`<path d="${pd(p)}" fill="none" stroke="#e4dfd0" stroke-opacity=".35" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`);
  D.roads[0].r.forEach(p=>s+=`<path d="${pd(p)}" fill="none" stroke="#f0d68e" stroke-opacity=".22" stroke-width="12" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="${pd(p)}" fill="none" stroke="#f6dd95" stroke-width="3.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`);
  D.site.o.forEach(p=>s+=`<path d="${pd(p)}Z" fill="#e4dfd0" fill-opacity=".3" stroke="#fffbe8" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`);
  s+=`<g id="route"><path id="rc" d="" fill="none" stroke="#0f1208" stroke-opacity=".65" stroke-linecap="round" stroke-linejoin="round"/><path id="rl" d="" fill="none" stroke="#e9cf86" stroke-linecap="round" stroke-linejoin="round"/><path id="rf" d="" fill="none" stroke="#fff8e1" stroke-linecap="round" opacity="0"></path><circle id="rdot" r="0" fill="#fff8e1" stroke="#e9cf86"/></g>`;
  svg.innerHTML=s;DM=D.roads[0].r.reduce((a,b)=>a.length>b.length?a:b);
  ov.innerHTML="";D.places.forEach((p,i)=>{const d=document.createElement("div");d.className="poi";d.dataset.i=i;d.innerHTML=`<div class="dot"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></div><div class="hv glass card"><span class="ic"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></span><span><b></b><small></small></span></div>`;d.onclick=e=>{e.stopPropagation();pick(i)};ov.appendChild(d);p.el=d});
  const h=document.createElement("div");h.className="ahome";h.innerHTML=`<span class="pulse"></span><span class="beam"></span><a class="hc glass card">${$(".hdr .home .logo").outerHTML}<img src="img/by_sumou_white.png" alt=""><small><span data-x="openPlan"></span><svg class="i" viewBox="0 0 24 24" style="width:12px;height:12px"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small></a>`;ov.appendChild(h);D.homeEl=h;
  rname=document.createElement("div");rname.className="rname";rname.innerHTML='<div class="in"></div>';ov.appendChild(rname);
  rtD=document.createElement("div");rtD.className="rtag";rtD.innerHTML='<div class="in"></div>';ov.appendChild(rtD);
  rtR=document.createElement("div");rtR.className="rtag";rtR.innerHTML='<div class="in"></div>';ov.appendChild(rtR)}
function render(){const L=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.title=L.locPT;
  $$("[data-t]").forEach(e=>{const x=L[e.dataset.t];if(typeof x==="string")e.textContent=x});$$("[data-href]").forEach(a=>a.href=hrefL(a.dataset.href));$$(".lang .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  if(!D)return;D.places.forEach(p=>{p.el.querySelector(".hv b").textContent=p.n[lang];p.el.querySelector(".hv small").innerHTML=`<span class="num">${p.t}</span> ${L.min} ${L.hoverDrive} · <span class="num">${p.m}</span> ${lang==="ar"?"كم":"km"}`});
  ov.querySelectorAll("[data-x]").forEach(e=>e.textContent=L[e.dataset.x]);D.homeEl.querySelector(".hc").href=href("mp");
  $("#lcats").innerHTML=`<button class="chip all" data-c="all" aria-pressed="${cat==="all"}">${CAT[lang].all}</button>`+[...new Set(D.places.map(p=>p.k))].map(k=>`<button class="chip" data-c="${k}" aria-pressed="${cat===k}" title="${CAT[lang][k]}" aria-label="${CAT[lang][k]}"><svg viewBox="0 0 24 24">${ICO[k]}</svg></button>`).join("");
  $("#places").innerHTML=D.places.map((p,i)=>`<li data-i="${i}" class="${i===sel?"on":""}" ${cat!=="all"&&p.k!==cat?"hidden":""}><span class="ic"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></span><span class="nm">${p.n[lang]}</span><span class="tm"><span class="num">${p.t}</span> ${L.min}</span></li>`).join("");
  rname.firstChild.textContent=L.dmm;if(sel>=0)cardFill();C&&C.redraw();dirty=1}
/* points along Dammam Road, measured from the point nearest Anara; +d heads to Dammam (north-east) */
let near=-1;
function along(d){const a=DM;if(near<0){let bd=1e18;a.forEach((p,i)=>{const q=(p[0]-D.site.p[0])**2+(p[1]-D.site.p[1])**2;if(q<bd){bd=q;near=i}})}
  let i=near,rem=Math.abs(d);const dir=d>0?-1:1;
  while(true){const j=i+dir;if(j<0||j>=a.length)return{p:a[i],ang:Math.atan2(a[i][1]-a[i-dir][1],a[i][0]-a[i-dir][0]),end:1};const L=Math.hypot(a[j][0]-a[i][0],a[j][1]-a[i][1]);
    if(L>=rem){const f=rem/L;return{p:[a[i][0]+(a[j][0]-a[i][0])*f,a[i][1]+(a[j][1]-a[i][1])*f],ang:Math.atan2(a[j][1]-a[i][1],a[j][0]-a[i][0])}}rem-=L;i=j}}
function roadTags(){const vw=map.clientWidth,vh=map.clientHeight,I=ins(),inV=q=>q[0]>I.l+60&&q[0]<vw-I.r-60&&q[1]>I.t+20&&q[1]<vh-I.b-20;
  const far=dir=>{let best=null;const step=Math.max(30,70/v.s);for(let d=step;d<9000;d+=step){const a=along(dir*d);const q=P(a.p);if(inV(q))best=a;else if(best)break;if(a.end)break}return best};
  const put=(el,a,txt,arrowFwd)=>{if(!a){el.style.opacity=0;return}el.style.opacity=1;let g=a.ang*180/Math.PI;let flip=false;if(g>90||g<-90){g+=180;flip=true}
    const q=P(a.p),nx=-Math.sin(g*Math.PI/180),ny=Math.cos(g*Math.PI/180);el.style.transform=`translate(${(q[0]+nx*20).toFixed(1)}px,${(q[1]+ny*20).toFixed(1)}px)`;
    const fwd=arrowFwd!==flip;const ar=`<svg viewBox="0 0 24 24" style="transform:scaleX(${fwd?1:-1})"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
    el.firstChild.style.transform=`rotate(${g.toFixed(1)}deg) translate(-50%,-50%)`;el.firstChild.innerHTML=fwd?`<span>${txt}</span>${ar}`:`${ar}<span>${txt}</span>`};
  const z=v.s>.06;rtD.style.display=rtR.style.display=rname.style.display=z?"":"none";if(!z)return;
  put(rtD,far(1),T[lang].toDmm,true);put(rtR,far(-1),T[lang].toRyd,true);
  const n=along(-Math.min(380,130/v.s));let g=n.ang*180/Math.PI;if(g>90||g<-90)g+=180;const q=P(n.p),nx=Math.sin(g*Math.PI/180),ny=-Math.cos(g*Math.PI/180);
  rname.style.transform=`translate(${(q[0]+nx*16).toFixed(1)}px,${(q[1]+ny*16).toFixed(1)}px)`;rname.firstChild.style.transform=`rotate(${g.toFixed(1)}deg) translate(-50%,-50%)`}
let rT0=0,rDur=1800,RL=0;
function frame(){requestAnimationFrame(frame);if(!D||(!dirty&&!rT0))return;dirty=0;clamp();w.style.transform=`translate3d(${v.x}px,${v.y}px,0) scale(${v.s})`;tiles();
  D.places.forEach(p=>{const q=P(p.p);p.el.style.transform=`translate(${q[0]}px,${q[1]}px)`});const h=P(D.site.p);D.homeEl.style.transform=`translate(${h[0]}px,${h[1]}px)`;
  roadTags();if(sel>=0)cardPos();
  const sw=1/v.s;$("#rc").style.strokeWidth=11*sw;$("#rl").style.strokeWidth=4.5*sw;$("#rf").style.strokeWidth=2*sw;$("#rf").style.strokeDasharray=`${2*sw} ${14*sw}`;
  const rd=$("#rdot");if(sel>=0&&RL){rd.setAttribute("r",6*sw);rd.style.strokeWidth=2*sw}else rd.setAttribute("r",0);
  if(rT0){const k=Math.min(1,(performance.now()-rT0)/rDur),q=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;$("#rl").style.strokeDashoffset=RL*(1-q);$("#rc").style.strokeDashoffset=RL*(1-q);const pt=$("#rl").getPointAtLength(RL*q);rd.setAttribute("cx",pt.x);rd.setAttribute("cy",pt.y);if(k>=1){rT0=0;$("#rf").style.opacity=.9;$("#pcard").classList.add("on");dirty=1}}
  if(RL&&!rT0){$("#rf").style.strokeDashoffset=-((performance.now()/1000*40)%16)*sw;dirty=1}
  guides()}
function guides(){const dpr=devicePixelRatio||1,Wc=cv.clientWidth,Hc=cv.clientHeight;if(cv.width!==Wc*dpr||cv.height!==Hc*dpr){cv.width=Wc*dpr;cv.height=Hc*dpr}
  cx2.setTransform(1,0,0,1,0,0);cx2.clearRect(0,0,cv.width,cv.height);if(!C||!C.mode)return;cx2.setTransform(dpr,0,0,dpr,0,0);const h=P(D.site.p);drawGuides(cx2,C,h[0],h[1],0,Wc,Hc,getComputedStyle(document.body).fontFamily)}
function pick(i){sel=i;const p=D.places[i];D.places.forEach((q,j)=>q.el.classList.toggle("on",j===i));$$("#places li").forEach(l=>l.classList.toggle("on",+l.dataset.i===i));
  $("#pcard").classList.remove("on");cardFill();const d=pd(p.r);["rc","rl","rf"].forEach(k=>$("#"+k).setAttribute("d",d));RL=$("#rl").getTotalLength();["rl","rc"].forEach(k=>{$("#"+k).style.strokeDasharray=RL+" "+RL;$("#"+k).style.strokeDashoffset=RL});$("#rf").style.opacity=0;
  const xs=p.r.map(q=>q[0]),ys=p.r.map(q=>q[1]);const b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)],pad=180;
  if(mob()){$("#lpanel").classList.add("min");document.body.classList.add("pmin")}
  setTimeout(()=>{const len=p.r.reduce((a,q,k)=>k?a+Math.hypot(q[0]-p.r[k-1][0],q[1]-p.r[k-1][1]):0,0);rDur=Math.max(1400,Math.min(2800,len*.45));
    go(fitT([b[0]-pad,b[1]-pad,b[2]+pad,b[3]+pad],ins(210),.94),1300,()=>{rT0=performance.now();dirty=1})},mob()?350:0)}
function cardFill(){const p=D.places[sel];$("#pcI").innerHTML=`<svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg>`;$("#pcI").title=CAT[lang][p.k];$("#pcN").textContent=p.n[lang];$("#pcT").textContent=p.t;$("#pcK").textContent=p.m;$("#pcG").href=p.u}
function cardPos(){const p=D.places[sel],c=$("#pcard"),q=P(p.p),cw=c.offsetWidth||280,ch=c.firstChild.offsetHeight||190,vw=map.clientWidth,vh=map.clientHeight;
  const below=q[1]-ch-40<70;c.classList.toggle("below",below);const x=Math.max(cw/2+12,Math.min(vw-cw/2-12,q[0]));c.style.transform=`translate(${x}px,${q[1]}px)`;c.querySelector(".tp").style.left=`calc(50% + ${Math.max(-cw/2+22,Math.min(cw/2-22,q[0]-x))}px)`}
function unpick(){sel=-1;$("#pcard").classList.remove("on");D.places.forEach(q=>q.el.classList.remove("on"));$$("#places li").forEach(l=>l.classList.remove("on"));["rc","rl","rf"].forEach(k=>$("#"+k).setAttribute("d",""));RL=0;rT0=0;dirty=1}
$("#pcX").onclick=unpick;
$("#places").addEventListener("click",e=>{const l=e.target.closest("li");if(l)pick(+l.dataset.i)});
$("#lcats").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;cat=b.dataset.c;render();D.places.forEach(q=>q.el.classList.toggle("dim",cat!=="all"&&q.k!==cat))});
$("#lpH").onclick=()=>{$("#lpanel").classList.toggle("min");document.body.classList.toggle("pmin",$("#lpanel").classList.contains("min"));setTimeout(()=>dirty=1,520)};
const ctr=()=>[map.clientWidth/2,map.clientHeight/2];
$("#lzI").onclick=()=>zoomAt(1.7,...ctr(),450);$("#lzO").onclick=()=>zoomAt(1/1.7,...ctr(),450);
$("#lzA").onclick=()=>{unpick();go(fitT(D.ap,ins(120),.9),1400)};$("#lzF").onclick=()=>{unpick();go(fitT(ov_(),ins(),.92),1100)};
const ov_=()=>[Math.min(D.ov[0],D.site.p[0]-600),D.ov[1],Math.max(D.ov[2],D.site.p[0]+1400),D.ov[3]];
const pts=new Map();let dg=null,pn=null,mv=0;
map.addEventListener("pointerdown",e=>{if(e.target.closest(".poi,.ahome"))return;map.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cancelAnimationFrame(anim);mv=0;if(pts.size===1)dg={x:e.clientX,y:e.clientY,vx:v.x,vy:v.y};else{const [a,b]=[...pts.values()];pn={d:Math.hypot(a.x-b.x,a.y-b.y),s:v.s,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,vx:v.x,vy:v.y};dg=null}});
map.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pn&&pts.size>=2){const [a,b]=[...pts.values()];const s=Math.max(minS,Math.min(maxS,pn.s*Math.hypot(a.x-b.x,a.y-b.y)/pn.d)),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;const wx=(pn.cx-pn.vx)/pn.s,wy=(pn.cy-pn.vy)/pn.s;v.s=s;v.x=cx-wx*s;v.y=cy-wy*s;dirty=1;return}
  if(dg){const dx=e.clientX-dg.x,dy=e.clientY-dg.y;if(!mv&&Math.hypot(dx,dy)>5){mv=1;map.classList.add("drag")}if(mv){v.x=dg.vx+dx;v.y=dg.vy+dy;dirty=1}}});
const up=e=>{pts.delete(e.pointerId);map.classList.remove("drag");if(pts.size<2)pn=null;dg=null};map.addEventListener("pointerup",up);map.addEventListener("pointercancel",up);
map.addEventListener("wheel",e=>{e.preventDefault();cancelAnimationFrame(anim);zoomAt(Math.exp(-(e.ctrlKey?e.deltaY*3:e.deltaY)*.0018),e.clientX,e.clientY)},{passive:false});
addEventListener("resize",()=>dirty=1);
$$(".lang .chip").forEach(b=>b.onclick=()=>{if(lang===b.dataset.l)return;lang=b.dataset.l;try{localStorage.setItem("anara-lang",lang)}catch(e){}render();setTimeout(()=>dirty=1,50)});
addEventListener("keydown",e=>{if(e.key==="Escape")unpick()});
(async()=>{render();const bi=$("#boot .bar i");bi.style.width="40%";D=await (await fetch("loc/loc.json")).json();W=D.w;H=D.h;w.style.width=W+"px";w.style.height=H+"px";
  const b=$("#lb0");b.style.cssText=`left:0;top:0;width:${W}px;height:${H}px`;await new Promise(r=>{b.onload=r;b.onerror=r;b.src="loc/b.webp"});bi.style.width="100%";
  build();render();C=Compass($("#lcmp"),{lang:()=>lang,onMode:()=>{dirty=1}});
  Object.assign(v,fitT(D.ap,ins(120),.9));clamp();dirty=1;frame();
  setTimeout(()=>{$("#boot").classList.add("out");setTimeout(()=>go(fitT(ov_(),ins(),.92),2400),700)},250);
  const q=new URLSearchParams(location.search).get("place");if(q){const i=D.places.findIndex(p=>p.c===q);if(i>=0)setTimeout(()=>pick(i),3600)}})();
