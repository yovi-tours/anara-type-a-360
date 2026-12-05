function roadLabel(t,path,off,str,ar){/* Arabic: HTML label (correct letter joining on every browser), placed and rotated along the road */
 let tp=t.querySelector("textPath"),h=t._h;
 if(!ar){if(h)h.style.display="none";t.style.display="";if(!tp){t.textContent="";tp=document.createElementNS("http://www.w3.org/2000/svg","textPath");tp.setAttribute("href","#"+path.id);tp.setAttribute("text-anchor","middle");t.appendChild(tp)}tp.setAttribute("startOffset",off);if(tp.textContent!==str)tp.textContent=str;return}
 t.style.display="none";if(!h){h=t._h=document.createElement("span");h.className="rdl";h.setAttribute("aria-hidden","true");h.style.cssText="position:fixed;left:0;top:0;z-index:3;pointer-events:none;white-space:nowrap;font-family:var(--f);font-weight:600;color:#f6e3a6;-webkit-text-stroke:0;text-shadow:0 0 3px #14180b,0 0 3px #14180b,0 1px 2px #14180bcc,1px 0 2px #14180bcc,-1px 0 2px #14180bcc;direction:rtl;transform-origin:50% 50%";document.body.appendChild(h)}
 const L=path.getTotalLength();const M=path.getScreenCTM();if(!L||!M){h.style.display="none";return}h.style.display="";
 const o=Math.max(1,Math.min(L-1,+off)),S=q=>{const r=q.matrixTransform(M);return[r.x,r.y]},a=S(path.getPointAtLength(Math.max(0,o-8))),b=S(path.getPointAtLength(Math.min(L,o+8))),p=S(path.getPointAtLength(o));
 let g=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;if(g>90)g-=180;if(g<-90)g+=180;
 const fs=parseFloat(getComputedStyle(t).fontSize)||14,sc=Math.hypot(M.a,M.b)||1,px=Math.max(11,Math.min(17,(+t.getAttribute("font-size")||fs)*sc));
 h.style.fontSize=px.toFixed(1)+"px";h.style.opacity=t.style.opacity===""?1:t.style.opacity;h.style.transition=t.style.transition||"";if(h.textContent!==str)h.textContent=str;
 const nx=-Math.sin(g*Math.PI/180),ny=Math.cos(g*Math.PI/180),dy=px*.45;h.style.transform=`translate(${(p[0]+nx*dy).toFixed(1)}px,${(p[1]+ny*dy).toFixed(1)}px) translate(-50%,-50%) rotate(${g.toFixed(1)}deg)`;
 const sec=t.closest("section,.lmapw,body");if(sec&&sec!==document.body){const r=sec.getBoundingClientRect();h.style.visibility=(r.bottom<0||r.top>innerHeight)?"hidden":"visible"}}
const T3=false;
/* Anara · Location: full-screen map on the licensed satellite image */
const ICO={airport:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
education:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/>',
shopping:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
health:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="M3.2 12H9l1-1.5 2 4 2-6 1.5 3.5h5.3"/>',
landmark:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l9 5H3z"/>',
leisure:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>'};
const CAT={ar:{all:"الكل",airport:"مطار",education:"تعليم",shopping:"تسوّق",health:"صحة",landmark:"معلم",leisure:"ترفيه"},en:{all:"All",airport:"Airport",education:"Education",shopping:"Shopping",health:"Health",landmark:"Landmark",leisure:"Leisure"}};
const hrefL=k=>k==="home"?`./?lang=${lang}`:href(k);
const map=$("#lmap"),w=$("#lw"),svg=$("#lsvg"),ov=$("#lov"),cv=$("#lcv"),cx2=cv.getContext("2d"),NS="http://www.w3.org/2000/svg";
let D=null,W=0,H=0,minS=.02,maxS=1.2,anim=0,dirty=1,sel=-1,cat="all",C=null;const v={s:.1,x:0,y:0};
const mob=()=>innerWidth<=860;
function ins(extraTop=0){const vw=map.clientWidth,vh=map.clientHeight,p=$("#lpanel").getBoundingClientRect();
  if(mob()){const pc=$("#pcard");const bt=sel>=0?vh-170:p.top;if(sel>=0){const pl=D.places[sel],ys=pl.r.map(q=>q[1]),mid=(Math.min(...ys)+Math.max(...ys))/2,low=pl.p[1]>=mid;return low?{l:36,r:36,t:96,b:230}:{l:36,r:36,t:290,b:40}}return{l:20,r:20,t:84+extraTop,b:vh-bt+16}}if($("#lpanel").classList.contains("min"))return{l:96,r:20,t:150+extraTop,b:60};const R=vw-p.left+16,Lp=p.right+16;return (p.left+p.right)/2<vw/2?{l:Lp,r:20,t:90+extraTop,b:90}:{l:20,r:R,t:90+extraTop,b:90}}
let lowS=1;function clamp(){const vw=map.clientWidth,vh=map.clientHeight,ms=mob()&&sel>=0;minS=Math.max(vw/W,vh/H)*lowS;v.s=Math.max(minS,Math.min(maxS,v.s));const ex=0;v.x=W*v.s<vw?(vw-W*v.s)/2:Math.min(0,Math.max(vw-W*v.s,v.x));v.y=H*v.s<vh-ex?(vh-ex-H*v.s)/2:Math.min(0,Math.max(vh-H*v.s-ex,v.y))}
function edgeHint(h){let e=$("#ahint");if(!e){e=document.createElement("button");e.id="ahint";e.className="glass dark";e.innerHTML=`<span class="lg">${$(".hdr .home .logo").outerHTML}</span><svg class="ar" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;e.onclick=()=>{unpickQuiet();go(apView(),1000)};document.body.appendChild(e)}
  const vw=map.clientWidth,vh=map.clientHeight,m={l:0,r:0,t:60,b:0};const out=h[0]<m.l||h[0]>vw-m.r||h[1]<m.t||h[1]>vh-m.b;{const hc=D.homeEl.querySelector(".hc"),cw=hc.offsetWidth||200,_fl=D.homeEl.classList.toggle("flip",h[1]-(hc.offsetHeight||70)-30<(mob()?120:96)),l0=h[0]-cw/2,l1=(()=>{let lo=12,hi=vw-12-cw;const mr=map.getBoundingClientRect(),hcH=hc.offsetHeight||70,top=h[1]-hcH-30;[".lctrl","#lcmp","#lpanel"].forEach(q=>{const c=document.querySelector(q);if(!c)return;const r=c.getBoundingClientRect();if(!r.width)return;const cy0=r.top-mr.top,cy1=r.bottom-mr.top;if(cy1>top&&cy0<h[1]){const cl=r.left-mr.left,cr=r.right-mr.left;if(cl>vw/2)hi=Math.min(hi,cl-8-cw);else lo=Math.max(lo,cr+8)}});return Math.max(lo,Math.min(hi,l0))})();const sh=Math.max(-cw/2+18,Math.min(cw/2-18,l1-l0));hc.style.setProperty("--sh",sh.toFixed(1)+"px");/* when sliding is not enough to clear a panel, the card rests and the pin stays */D.homeEl.classList.toggle("tuck",Math.abs(l1-l0)>cw/2-17)}
  if(!edgeHint._p&&!rT0&&sel<0&&getComputedStyle(D.homeEl.querySelector(".hc")).opacity>.5){const R=D.homeEl.querySelector(".hc").getBoundingClientRect();for(const q of [".lctrl","#lcmp"]){const c=document.querySelector(q);if(!c)continue;const r=c.getBoundingClientRect();if(r.width&&R.right>r.left-6&&R.left<r.right&&R.bottom>r.top&&R.top<r.bottom){const dx=r.left>innerWidth/2?-(R.right-r.left+14):(r.right-R.left+14);edgeHint._p=1;go({s:v.s,x:v.x+dx,y:v.y},450);setTimeout(()=>edgeHint._p=0,900);break}}}
  e.classList.toggle("on",out);D.homeEl.style.opacity=out?0:1;D.homeEl.style.pointerEvents=out?"none":"";if(!out)return;
  const cx=vw/2,cy=vh/2,dx=h[0]-cx,dy=h[1]-cy;const k=Math.min(Math.abs((dx>0?vw-m.r-cx-62:cx-m.l-62)/(dx||1e-6)),Math.abs((dy>0?vh-m.b-cy-26:cy-m.t-26)/(dy||1e-6)));
  const X=cx+dx*k,Y=cy+dy*k,ang=Math.atan2(dy,dx)*180/Math.PI;e.style.transform=`translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%)`;e.querySelector(".ar").style.transform=`rotate(${ang.toFixed(0)}deg)`;e.style.flexDirection=dx<0?"row-reverse":"row"}
function unpickQuiet(){if(sel>=0)unpick(1)}
function firstBox(){const S=D.site.p,P_=D.places.map(q=>q.p).concat([S]);const xs=P_.map(q=>q[0]),ys=P_.map(q=>q[1]);return[Math.min(...xs)-250,Math.min(...ys)-250,Math.max(...xs,S[0]+900)+250,Math.max(...ys)+250]}
function firstView(){if(mob()){const vw=map.clientWidth,vh=map.clientHeight,s=Math.max(vw/W,vh/H),xs=D.places.map(q=>q.p[0]),ys=D.places.map(q=>q.p[1]);let x=Math.min(28-Math.min(...xs)*s,vw-44-D.site.p[0]*s);const y=vh*.5-((Math.min(...ys)+Math.max(...ys))/2)*s;return{s,x,y}}return fitT(firstBox(),ins(),.96)}
function ovView(){const t=fitT(ov_(),ins(),.92);if(mob()){const vw=map.clientWidth,vh=map.clientHeight,s0=t.s;t.s=Math.max(t.s,vw/W,vh/H);const I=ins();t.x=vw/2-D.site.p[0]*t.s;t.y=I.t+(I.b>0?(vh-I.t-I.b):vh)*.45-D.site.p[1]*t.s}return t}
function apView(){const t=fitT(D.ap,ins(120),.9);if(mob())t.x=map.clientWidth/2-D.site.p[0]*t.s;return t}
/* make sure Anara and the destination both end up on screen, clear of the header, list and edges; zoom out step by step if the map edge clamp pushes one off */
function fitBoth(T,p,b){if(mob())return T;const vw=map.clientWidth,vh=map.clientHeight,pr=$("#lpanel").getBoundingClientRect(),pm=$("#lpanel").classList.contains("min"),o={...v};const S=D.site.p;
 const ok=()=>[S,p.p].every(q=>{const X=q[0]*v.s+v.x,Y=q[1]*v.s+v.y;if(X<80||X>vw-80||Y<(q===S?90:110)||Y>vh-(q===S?110:70))return false;if(!pm&&X>pr.left-60&&Y<pr.bottom+40)return false;return true});
 Object.assign(v,T);clamp();let i=0;while(!ok()&&i++<14&&v.s>minS*1.001){const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,ax=pm?vw/2:(pr.left)/2,ay=(110+vh-70)/2;v.s*=.9;v.x=ax-cx*v.s;v.y=ay-cy*v.s;clamp()}
 if(!ok()){/* long routes: centre the whole route, ignoring the soft insets; on short screens allow a little zoom-out past the image edge */
  const fit=()=>{const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;v.x=(pm?vw/2:pr.left/2)-cx*v.s;v.y=(70+vh-24)/2-cy*v.s;clamp()};
  const ok2=()=>[S,p.p].every(q=>{const Y=q[1]*v.s+v.y,X=q[0]*v.s+v.x;return Y>(q===S?70:48)&&Y<vh-(q===S?90:24)&&X>40&&X<vw-40});
  fit();if(!ok2()){/* screen too short for both: keep the destination, Anara goes to the edge with its arrow badge */const Sy=S[1]*v.s+v.y,Py=p.p[1]*v.s+v.y;if(Py>Sy)v.y+=(vh-90)-Py;else v.y+=120-Py;clamp()}}
 const R={s:v.s,x:v.x,y:v.y};Object.assign(v,o);return R}
function keepDest(t,p){const I=ins(mob()?0:210),vh=map.clientHeight,vw=map.clientWidth,dx=p.p[0]*t.s+t.x,dy=p.p[1]*t.s+t.y;if(dy>vh-I.b-30)t.y-=dy-(vh-I.b-30);if(dy<I.t-150)t.y+=I.t-150-dy;if(dx<40)t.x+=40-dx;if(dx>vw-40)t.x-=dx-(vw-40);return t}
function fitT(b,I,pad=.92){const vw=map.clientWidth,vh=map.clientHeight,aw=vw-I.l-I.r,ah=vh-I.t-I.b;const s=Math.max(vw/W,vh/H,Math.min(aw/(b[2]-b[0]),ah/(b[3]-b[1]))*pad);return{s,x:I.l+aw/2-(b[0]+b[2])/2*s,y:I.t+ah/2-(b[1]+b[3])/2*s}}
function go(to,ms,done){cancelAnimationFrame(anim);const sv={...v};Object.assign(v,to);clamp();const T2={...v};Object.assign(v,sv);const fr={...v},t0=performance.now(),e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  // zoom out a little in the middle of long moves (fly-over), like a camera
  const far=Math.hypot((T2.x/T2.s)-(fr.x/fr.s),(T2.y/T2.s)-(fr.y/fr.s))*Math.min(fr.s,T2.s)/Math.max(map.clientWidth,1);
  const st=n=>{const k=ms?Math.min(1,(n-t0)/ms):1,q=e(k);let ls=Math.log(fr.s)+(Math.log(T2.s)-Math.log(fr.s))*q;if(far>.8)ls-=Math.sin(Math.PI*q)*Math.min(.6,far*.2);
    v.s=Math.exp(ls);const cxw=(map.clientWidth/2-fr.x)/fr.s+((map.clientWidth/2-T2.x)/T2.s-(map.clientWidth/2-fr.x)/fr.s)*q,cyw=(map.clientHeight/2-fr.y)/fr.s+((map.clientHeight/2-T2.y)/T2.s-(map.clientHeight/2-fr.y)/fr.s)*q;
    v.x=map.clientWidth/2-cxw*v.s;v.y=map.clientHeight/2-cyw*v.s;dirty=1;if(k<1)anim=requestAnimationFrame(st);else{Object.assign(v,T2);dirty=1;done&&done()}};anim=requestAnimationFrame(st)}
function zoomAt(f,x,y,ms){const s=Math.max(minS,Math.min(maxS,v.s*f)),wx=(x-v.x)/v.s,wy=(y-v.y)/v.s;go({s,x:x-wx*s,y:y-wy*s},ms||0)}
const TL={};
function tiles(){const s=v.s*(Math.min(devicePixelRatio||1,2));const L=s>.55?3:s>.26?2:s>.16?1:0;if(!L)return;const f=L===3?1:L===2?2:4,T=512*f,vw=map.clientWidth,vh=map.clientHeight;
  const x0=Math.max(0,Math.floor(-v.x/v.s/T)),y0=Math.max(0,Math.floor(-v.y/v.s/T)),x1=Math.min(Math.ceil(W/T)-1,Math.floor((vw-v.x)/v.s/T)),y1=Math.min(Math.ceil(H/T)-1,Math.floor((vh-v.y)/v.s/T));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const id=L+"_"+x+"_"+y;if(TL[id])continue;const el=new Image();el.decoding="async";el.style.cssText=`left:${x*T}px;top:${y*T}px;width:${Math.min(T,W-x*T)}px;height:${Math.min(T,H-y*T)}px;z-index:${L};visibility:hidden`;el.onload=()=>el.style.visibility="";el.src=`loc/${L}/${x}_${y}.webp`;$("#ltiles").appendChild(el);TL[id]=el}lprune()}
const LCAP=matchMedia("(pointer:coarse)").matches?36:110;
function lprune(){const ks=Object.keys(TL);if(ks.length<=LCAP)return;const vw=map.clientWidth,vh=map.clientHeight;ks.forEach(id=>{const [L,x,y]=id.split("_").map(Number),T=512*(L===3?1:L===2?2:4),m=T*v.s;const X=x*T*v.s+v.x,Y=y*T*v.s+v.y;if(X>vw+m||Y>vh+m||X+2*m<0||Y+2*m<0){TL[id].remove();delete TL[id]}})}
const P=p=>[p[0]*v.s+v.x,p[1]*v.s+v.y];
const pd=a=>"M"+a.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L");
let DM=[],DMat=0,rname,rtD,rtR;
function build(){svg.setAttribute("width",W);svg.setAttribute("height",H);svg.setAttribute("viewBox",`0 0 ${W} ${H}`);let s="";
  D.roads[1].r.forEach(p=>s+=`<path d="${pd(p)}" fill="none" stroke="#e4dfd0" stroke-opacity=".35" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`);
  D.roads[0].r.forEach(p=>s+=`<path d="${pd(p)}" fill="none" stroke="#f0d68e" stroke-opacity=".22" stroke-width="12" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="${pd(p)}" fill="none" stroke="#f6dd95" stroke-width="3.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`);
  s+=`<defs><filter id="sg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="40"/></filter></defs>`;D.site.o.forEach(p=>s+=`<path d="${pd(p)}Z" fill="#f0d68e" fill-opacity=".35" filter="url(#sg)"/>`);
  s+=`<g id="route"><path id="rc" d="" fill="none" stroke="#0f1208" stroke-opacity=".65" stroke-linecap="round" stroke-linejoin="round"/><path id="rl" d="" fill="none" stroke="#f1ece0" stroke-opacity=".92" stroke-linecap="round" stroke-linejoin="round"/><path id="rf" d="" fill="none" stroke="#fff8e1" stroke-linecap="round" opacity="0"></path><circle id="rdot" r="0" fill="#fff8e1" stroke="#d9cfb6"/></g>`;
  DM=D.roads[0].r.reduce((a,b)=>a.length>b.length?a:b);
  {let a=DM.slice();if(a[0][0]>a[a.length-1][0])a.reverse();for(let it=0;it<3;it++){const o=[a[0]];for(let i=0;i<a.length-1;i++){const p0=a[i],p1=a[i+1];o.push([p0[0]*.75+p1[0]*.25,p0[1]*.75+p1[1]*.25],[p0[0]*.25+p1[0]*.75,p0[1]*.25+p1[1]*.75])}o.push(a[a.length-1]);a=o}
   let L=0,best=1e18,at=0;for(let i=1;i<a.length;i++){L+=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);const d=(a[i][0]-D.site.p[0])**2+(a[i][1]-D.site.p[1])**2;if(d<best){best=d;at=L}}DMat=at;
   s+=`<path id="dmp" d="${pd(a)}" fill="none" stroke="none"/><text id="dmt" dy=".35em" style="font-family:var(--f);font-weight:600;letter-spacing:.06em" fill="#f6e3a6" stroke="#14180b" stroke-opacity=".85" stroke-linejoin="round" paint-order="stroke"><textPath href="#dmp" text-anchor="middle"></textPath></text>`}
  svg.innerHTML=s;
  ov.innerHTML="";D.places.forEach((p,i)=>{const d=document.createElement("div");d.className="poi";d.dataset.i=i;d.innerHTML=`<div class="dot"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${ICO[p.k]||ICO.landmark}</svg></div><div class="hv glass card"><span class="ic"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></span><span><b></b><small></small></span></div>`;d.onclick=e=>{e.stopPropagation();pick(i)};ov.appendChild(d);p.el=d});
  const h=document.createElement("div");h.className="ahome";h.innerHTML=`<span class="pulse"></span><span class="beam"></span><a class="hc glass card">${$(".hdr .home .logo").outerHTML}<img src="img/by_sumou_white.png" alt=""><small><span data-x="openPlan"></span><svg class="i" viewBox="0 0 24 24" style="width:12px;height:12px"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small><span class="tl"></span></a>`;ov.appendChild(h);D.homeEl=h;
  rname=document.createElement("div");rname.className="rname";rname.innerHTML='<div class="in"></div>';ov.appendChild(rname);
  rtD=document.createElement("div");rtD.className="rtag";rtD.innerHTML='<div class="in"></div>';ov.appendChild(rtD);
  rtR=document.createElement("div");rtR.className="rtag";rtR.innerHTML='<div class="in"></div>';ov.appendChild(rtR)}
function render(){const L=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.title=L.locPT;
  $$("[data-t]").forEach(e=>{const x=L[e.dataset.t];if(typeof x==="string")e.textContent=x});$$("[data-href]").forEach(a=>a.href=hrefL(a.dataset.href));$$(".lang .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  if(!D)return;D.places.forEach(p=>{p.el.querySelector(".hv b").textContent=p.n[lang];p.el.querySelector(".hv small").innerHTML=`<span class="num">${p.t}</span> ${L.min} ${L.hoverDrive} · <span class="num">${p.m}</span> ${lang==="ar"?"كم":"km"}`});
  ov.querySelectorAll("[data-x]").forEach(e=>e.textContent=L[e.dataset.x]);D.homeEl.querySelector(".hc").href=href("mp");
  $("#lcats").innerHTML=`<button class="chip all" data-c="all" aria-pressed="${cat==="all"}">${CAT[lang].all}</button>`+[...new Set(D.places.map(p=>p.k))].map(k=>`<button class="chip" data-c="${k}" aria-pressed="${cat===k}" title="${CAT[lang][k]}" aria-label="${CAT[lang][k]}"><svg viewBox="0 0 24 24">${ICO[k]}</svg></button>`).join("");
  {const n=cat==="all"?D.places.length:D.places.filter(q=>q.k===cat).length,hb=$("#lpH b");hb.innerHTML=T[lang].nearby+` <span class="hcnt">(${cat==="all"?"":CAT[lang][cat]+" · "}<span class="num">${n}</span>)</span>`}
  $("#places").innerHTML=D.places.map((p,i)=>`<li data-i="${i}" class="${i===sel?"on":""}" ${cat!=="all"&&p.k!==cat?"hidden":""}><span class="ic"><svg viewBox="0 0 24 24">${ICO[p.k]||ICO.landmark}</svg></span><span class="nm">${p.n[lang]}</span><span class="tm"><span class="num">${p.t}</span> ${L.min}</span></li>`).join("");
  rname.firstChild.textContent=L.dmm;if(sel>=0)cardFill();C&&C.redraw();dirty=1}
/* points along Dammam Road, measured from the point nearest Anara; +d heads to Dammam (north-east) */
let near=-1;
function along(d){const a=DM;if(near<0){let bd=1e18;a.forEach((p,i)=>{const q=(p[0]-D.site.p[0])**2+(p[1]-D.site.p[1])**2;if(q<bd){bd=q;near=i}})}
  let i=near,rem=Math.abs(d);const dir=d>0?-1:1;
  while(true){const j=i+dir;if(j<0||j>=a.length)return{p:a[i],ang:Math.atan2(a[i][1]-a[i-dir][1],a[i][0]-a[i-dir][0]),end:1};const L=Math.hypot(a[j][0]-a[i][0],a[j][1]-a[i][1]);
    if(L>=rem){const f=rem/L;return{p:[a[i][0]+(a[j][0]-a[i][0])*f,a[i][1]+(a[j][1]-a[i][1])*f],ang:Math.atan2(a[j][1]-a[i][1],a[j][0]-a[i][0])}}rem-=L;i=j}}
function roadTags(){const vw=map.clientWidth,vh=map.clientHeight,I=ins(),inV=q=>q[0]>I.l+90&&q[0]<vw-I.r-90&&q[1]>I.t+30&&q[1]<vh-I.b-30;
  const pick=dir=>{const want=Math.min(vw,vh)*.3/v.s;let d=want,a=along(dir*d);for(let k=0;k<14&&!inV(P(a.p));k++){d*=.82;a=along(dir*d)}return inV(P(a.p))?a:null};
  const put=(el,a,txt)=>{if(!a){el.style.opacity=0;return}el.style.opacity=1;let g=a.ang*180/Math.PI,fwd=true;if(g>90||g<-90){g+=180;fwd=false}
    const q=P(a.p),dg=a.ang*180/Math.PI;el.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`;
    const ar=`<svg viewBox="0 0 24 24" style="transform:rotate(${dg.toFixed(1)}deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;el.firstChild.style.transform=`translate(-50%,-50%)`;const east=Math.cos(a.ang)>0;el.firstChild.innerHTML=east?`<span>${txt}</span>${ar}`:`${ar}<span>${txt}</span>`};
  const z=v.s>.06;rtD.style.display=rtR.style.display=rname.style.display=z?"":"none";if(!z)return;
  const aD=pick(1),aR=pick(-1);
  // the arrow points along the road toward its destination: toward Dammam = increasing distance (+), toward Riyadh = (-)
  rtD.style.display=rtR.style.display="none";
  {const hc=D.homeEl&&D.homeEl.querySelector('.hc');if(hc){const a0=hc.getBoundingClientRect(),pu=D.homeEl.querySelector('.pulse').getBoundingClientRect(),a={left:Math.min(a0.left,pu.left-24),right:Math.max(a0.right,pu.right+24),top:a0.top,bottom:pu.bottom+24};[rtD,rtR].forEach(el=>{const b=el.firstChild.getBoundingClientRect();if(b.right>a.left-6&&b.left<a.right+6&&b.bottom>a.top-6&&b.top<a.bottom+6)el.style.opacity=0})}}
  const n=along(-Math.min(380,110/v.s));let g=n.ang*180/Math.PI;if(g>90||g<-90)g+=180;const q=P(n.p);
  rname.style.display="none";{const t=$("#dmt");if(t){t.style.opacity=sel>=0?0:1;t.style.transition="opacity .4s";const fs=(mob()?12:13.5)/v.s;t.setAttribute("font-size",fs.toFixed(1));t.setAttribute("stroke-width",(3.2/v.s).toFixed(1));roadLabel(t,$("#dmp"),(DMat-(mob()?105:150)/v.s).toFixed(0),T[lang].dmm,lang==="ar")}}}
let rT0=0,rDur=1800,RL=0;
function frame(){requestAnimationFrame(frame);if(!D||(!dirty&&!rT0))return;dirty=0;clamp();w.style.transform=`translate${T3?'3d':''}(${v.x}px,${v.y}px${T3?',0':''}) scale(${v.s})`;{let bk=$('#lback');if(!bk){bk=document.createElement('div');bk.id='lback';map.insertBefore(bk,map.firstChild)}const sh=W*v.s<map.clientWidth-1||H*v.s<map.clientHeight-1;bk.style.opacity=sh?1:0;if(sh){const k=1.7,ww=W*v.s*k,hh=H*v.s*k;bk.style.width=ww+'px';bk.style.height=hh+'px';bk.style.transform=`translate(${v.x-(ww-W*v.s)/2}px,${v.y-(hh-H*v.s)/2}px)`}}tiles();
  D.places.forEach(p=>{const q=P(p.p);p.el.style.transform=`translate(${q[0]}px,${q[1]}px)`});const h=P(D.site.p);D.homeEl.style.transform=`translate(${h[0]}px,${h[1]}px)`;edgeHint(h);
  roadTags();if(sel>=0)cardPos();
  const sw=1/v.s;$("#rc").style.strokeWidth=11*sw;$("#rl").style.strokeWidth=4.5*sw;$("#rf").style.strokeWidth=2*sw;$("#rf").style.strokeDasharray=`${2*sw} ${14*sw}`;
  const rd=$("#rdot");if(sel>=0&&RL){rd.setAttribute("r",6*sw);rd.style.strokeWidth=2*sw}else rd.setAttribute("r",0);
  if(rT0&&RL&&sel>=0){const k=Math.min(1,(performance.now()-rT0)/rDur),q=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;$("#rl").style.strokeDashoffset=RL*(1-q);$("#rc").style.strokeDashoffset=RL*(1-q);const pt=$("#rl").getPointAtLength(RL*q);rd.setAttribute("cx",pt.x);rd.setAttribute("cy",pt.y);if(k>=1){rT0=0;$("#rf").style.opacity=.9;$("#pcard").classList.add("on");dirty=1}}
  if(RL&&!rT0){$("#rf").style.strokeDashoffset=-((performance.now()/1000*40)%16)*sw;dirty=1}
  guides()}
function guides(){const dpr=Math.min(devicePixelRatio||1,2),Wc=cv.clientWidth,Hc=cv.clientHeight;if(cv.width!==Wc*dpr||cv.height!==Hc*dpr){cv.width=Wc*dpr;cv.height=Hc*dpr}
  cx2.setTransform(1,0,0,1,0,0);cx2.clearRect(0,0,cv.width,cv.height);if(!C||!C.mode)return;cx2.setTransform(dpr,0,0,dpr,0,0);const h=P(D.site.p);{const I=ins(),k=$('.lctrl').getBoundingClientRect(),sf={l:I.l,r:I.r,t:I.t,b:I.b};if(k.left<Wc/2)sf.l=Math.max(sf.l,k.right+8);else sf.r=Math.max(sf.r,Wc-k.left+8);drawGuides(cx2,C,h[0],h[1],0,Wc,Hc,getComputedStyle(document.body).fontFamily,sf);if(C.mode>=2)dirty=1}}
function pick(i){if(i===sel)return;sel=i;lowS=1;window.hap&&hap("ok");try{const q=D.places[i];window.track&&track("place_view",{place:(q.n&&q.n.en)||q.c||String(i),category:q.k||"",drive_min:+q.t||0})}catch(e){}const p=D.places[i];D.places.forEach((q,j)=>q.el.classList.toggle("on",j===i));$$("#places li").forEach(l=>l.classList.toggle("on",+l.dataset.i===i));
  $("#pcard").classList.remove("on");cardFill();const d=pd(p.r);["rc","rl","rf"].forEach(k=>$("#"+k).setAttribute("d",d));RL=$("#rl").getTotalLength();["rl","rc"].forEach(k=>{$("#"+k).style.strokeDasharray=RL+" "+RL;$("#"+k).style.strokeDashoffset=RL});$("#rf").style.opacity=0;
  const xs=p.r.map(q=>q[0]),ys=p.r.map(q=>q[1]);const b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)],pad=180;
  if(mob()){$("#lpanel").classList.add("min");document.body.classList.add("pmin","pcon")}
  setTimeout(()=>{const len=p.r.reduce((a,q,k)=>k?a+Math.hypot(q[0]-p.r[k-1][0],q[1]-p.r[k-1][1]):0,0);rDur=Math.max(800,Math.min(1500,len*.26));
    const bx=[b[0]-pad,b[1]-pad,b[2]+pad,b[3]+pad];let T=keepDest(fitT(bx,ins(mob()?0:210),.9),p);if(!mob()&&!$("#lpanel").classList.contains("min")){const pr=$("#lpanel").getBoundingClientRect(),o={...v};Object.assign(v,T);clamp();const X=p.p[0]*v.s+v.x,Y=p.p[1]*v.s+v.y,HX=D.site.p[0]*v.s+v.x,HY=D.site.p[1]*v.s+v.y;Object.assign(v,o);/* the list steps aside when it would cover the destination or the Anara card */if((X>pr.left-140&&X<pr.right+140&&Y>pr.top-80&&Y<pr.bottom+80)||(HX>pr.left-104&&HX<pr.right+104&&HY>pr.top-10&&HY<pr.bottom+150)){$("#lpanel").classList.add("min");document.body.classList.add("pmin");pick._auto=1;T=keepDest(fitT(bx,ins(210),.9),p)}}T=fitBoth(T,p,b);const me0=sel;go(T,850,()=>{if(sel!==me0||!RL)return;rT0=performance.now();dirty=1;const me=sel;setTimeout(()=>{if(sel===me&&!rT0&&!$("#pcard").classList.contains("on")&&cardPos._sel!==me){$("#pcard").classList.add("on");dirty=1}},2200)})},mob()?350:0)}
function cardFill(){const p=D.places[sel];$("#pcI").innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${ICO[p.k]||ICO.landmark}</svg>`;$("#pcC").textContent=CAT[lang][p.k];$("#pcN").textContent=p.n[lang];$("#pcT").textContent=p.t;$("#pcK").textContent=p.m;$("#pcG").href=p.u}
function cardPos(){const p=D.places[sel],c=$("#pcard"),q=P(p.p),cw=c.offsetWidth||300,ch=Math.max(c.offsetHeight,c.firstChild.offsetHeight)||200,vw=Math.min(map.clientWidth,innerWidth),vh=Math.min(map.clientHeight,innerHeight),I=mob()?{l:4,r:4,t:76,b:16}:ins();
  const R=p.r.map(P);const G=30;
  const cand=[["up",q[0]-cw/2,q[1]-G-ch],["down",q[0]-cw/2,q[1]+G],["side-l",q[0]-G-cw,q[1]-ch/2],["side-r",q[0]+G,q[1]-ch/2]];
  let best=null;cand.forEach(([k,x,y])=>{const X=Math.max(I.l+8,Math.min(vw-I.r-cw-8,x)),Y=Math.max(76,Math.min(vh-I.b-ch-8,y));let hit=0;
    for(let n=1;n<R.length;n++){const a=R[n-1],b=R[n];for(let t=0;t<=1;t+=.2){const px=a[0]+(b[0]-a[0])*t,py=a[1]+(b[1]-a[1])*t;if(px>X-8&&px<X+cw+8&&py>Y-8&&py<Y+ch+8)hit++}}
    const drift=Math.abs(X-x)+Math.abs(Y-y);{const pr=$("#lpanel").getBoundingClientRect();if(X<pr.right+8&&X+cw>pr.left-8&&Y<pr.bottom+8&&Y+ch>pr.top-8)hit+=600}document.querySelectorAll(".lctrl,#lcmp,.cmp").forEach(e=>{if(!e.offsetParent&&getComputedStyle(e).position!=="fixed")return;const r=e.getBoundingClientRect();if(r.width<2)return;if(X<r.right+10&&X+cw>r.left-10&&Y<r.bottom+10&&Y+ch>r.top-10)hit+=600});if(q[0]>X-34&&q[0]<X+cw+34&&q[1]>Y-34&&q[1]<Y+ch+34)hit+=1000;const pr=mob()&&sel>=0?(()=>{const pl=D.places[sel],ys=pl.r.map(q=>q[1]);return pl.p[1]>=(Math.min(...ys)+Math.max(...ys))/2?"down":"up"})():"up";const sc=hit*50+drift+(k===pr?0:k[0]==="s"?40:15);if(!best||sc<best.sc)best={k,x,y,X,Y,sc}});
  /* the card must never sit under the places panel or a map control: slide the map just enough to clear it (not while dragging, max 3 tries per place) */
  if(best.sc>=30000&&best.sc<50000&&c.classList.contains("on")&&!rT0&&!map.classList.contains("drag")&&!cardPos._pp&&(cardPos._ppS!==sel||cardPos._ppN<3)){
    const mr=map.getBoundingClientRect(),bl=[$("#lpanel"),...document.querySelectorAll(".lctrl,#lcmp,.cmp")].filter(e=>e&&(e.offsetParent||getComputedStyle(e).position==="fixed")&&+getComputedStyle(e).opacity>.05).map(e=>e.getBoundingClientRect()).filter(r=>r.width>2).map(r=>({l:r.left-mr.left,t:r.top-mr.top,r:r.right-mr.left,b:r.bottom-mr.top}));
    const X=best.X,Y=best.Y,hitR=bl.find(r=>X<r.r+10&&X+cw>r.l-10&&Y<r.b+10&&Y+ch>r.t-10);
    if(hitR){const opts=[[0,hitR.b+14-Y],[0,hitR.t-14-(Y+ch)],[hitR.r+14-X,0],[hitR.l-14-(X+cw),0]].filter(([dx,dy])=>X+dx>=4&&X+cw+dx<=vw-4&&Y+dy>=60&&Y+ch+dy<=vh-8&&!bl.some(r=>X+dx<r.r+10&&X+cw+dx>r.l-10&&Y+dy<r.b+10&&Y+ch+dy>r.t-10)).sort((p,q)=>Math.hypot(...p)-Math.hypot(...q));
      if(opts.length){if(cardPos._ppS!==sel){cardPos._ppS=sel;cardPos._ppN=0}cardPos._ppN++;cardPos._pp=1;setTimeout(()=>cardPos._pp=0,700);go({s:v.s,x:v.x+opts[0][0],y:v.y+opts[0][1]},450)}}}
  if(best.sc>=50000&&cardPos._sel!==sel&&c.classList.contains("on")&&!rT0){cardPos._sel=sel;const me=sel;c.classList.remove("on");setTimeout(()=>{if(sel===me){c.classList.add("on");dirty=1}},620);let dx=0,dy=0;if(mob()){dx=Math.max(0,60-q[0])+Math.min(0,vw-60-q[0]);const ty=Math.max(ch+G+96,vh*.62);dy=ty-q[1]}else{dx=best.k==="side-l"?(best.X+cw+40-q[0]):best.k==="side-r"?(best.X-40-q[0]):0}if(dx||dy)go({s:v.s,x:v.x+dx,y:v.y+dy},600)}
  c.classList.remove("below","side-l","side-r");if(best.k==="down")c.classList.add("below");if(best.k[0]==="s")c.classList.add(best.k);
  let ax,ay;if(best.k==="up"){ax=best.X+cw/2;ay=best.Y+ch+G}else if(best.k==="down"){ax=best.X+cw/2;ay=best.Y-G}else if(best.k==="side-l"){ax=best.X+cw+G;ay=best.Y+ch/2}else{ax=best.X-G;ay=best.Y+ch/2}
  c.style.transform=`translate(${ax}px,${ay}px)`;if(best.k==="up"||best.k==="down")c.querySelector(".tp").style.left=`calc(50% + ${Math.max(-cw/2+22,Math.min(cw/2-22,q[0]-ax))}px)`}
function unpick(nogo){lowS=1;sel=-1;if(pick._auto){pick._auto=0;$("#lpanel").classList.remove("min");document.body.classList.remove("pmin")}document.body.classList.remove("pcon");$("#pcard").classList.remove("on");D.places.forEach(q=>q.el.classList.remove("on"));$$("#places li").forEach(l=>l.classList.remove("on"));["rc","rl","rf"].forEach(k=>$("#"+k).setAttribute("d",""));RL=0;rT0=0;dirty=1;if(nogo!==1)go(firstView(),900)}
$("#pcX").onclick=()=>unpick();
$("#places").addEventListener("click",e=>{const l=e.target.closest("li");if(l)pick(+l.dataset.i)});
$("#lcats").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;cat=b.dataset.c;render();D.places.forEach(q=>q.el.classList.toggle("dim",cat!=="all"&&q.k!==cat));setTimeout(clearPanel,60)});
/* opening the places list must not hide places: refit the map into the free area beside the list */
function clearPanel(){const pe=$("#lpanel");if(mob()||sel>=0||pe.classList.contains("min")){if(mob()||pe.classList.contains("min"))pe.style.removeProperty("--pt");return}const r0=pe.getBoundingClientRect(),pr={left:r0.left,right:r0.right,top:84,bottom:innerHeight-56},mr=map.getBoundingClientRect();
  const hid=D.places.some(q=>{if(q.el.classList.contains("dim"))return false;const c=P(q.p),x=c[0]+mr.left,y=c[1]+mr.top;return (x>pr.left-30&&x<pr.right+30&&y>pr.top-30&&y<pr.bottom+30)||x<30||y<70||x>innerWidth-30||y>innerHeight-30});
  const hs=P(D.site.p),hx=hs[0]+mr.left,hy=hs[1]+mr.top,hidH=hx>pr.left-104&&hx<pr.right+104&&hy>pr.top-10&&hy<pr.bottom+150;/* the Anara card stands above the site pin, about 90 px each side */
  if(!hid&&!hidH){if(!(hx>pr.left-104&&hx<pr.right+104))pe.style.removeProperty("--pt");return}const vis=D.places.filter(q=>!q.el.classList.contains("dim")),xs=vis.map(q=>q.p[0]).concat([D.site.p[0]]),ys=vis.map(q=>q.p[1]).concat([D.site.p[1]]);
  const I=ins(40),b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];let t=fitT(b,I,.86);
  const vw=map.clientWidth,vh=map.clientHeight,ax0=I.l,ax1=vw-I.r;const sx0=b[0]*t.s+t.x,sx1=b[2]*t.s+t.x;if(sx0<ax0)t.x+=ax0-sx0+24;else if(sx1>ax1)t.x-=sx1-ax1+24;{const o={...v};Object.assign(v,t);clamp();const hx2=D.site.p[0]*v.s+v.x+mr.left;const lim=pr.left>vw/2?pr.left-104:null;if(lim!=null&&hx2>lim)t.x=v.x-(hx2-lim);Object.assign(v,t);clamp();const hx3=D.site.p[0]*v.s+v.x+mr.left,hy3=D.site.p[1]*v.s+v.y+mr.top;Object.assign(v,o);if(lim!=null&&hx3>lim+2){/* the map cannot move far enough (Anara sits at its east edge): the list starts below the Anara pin instead of covering it */const pt=Math.round(hy3+22);if(innerHeight-pt-56>=230)pe.style.setProperty("--pt",pt+"px");else{pe.classList.add("min");document.body.classList.add("pmin");return}}else pe.style.removeProperty("--pt")}go(t,700)}
$("#lpH").onclick=()=>{pick._auto=0;$("#lpanel").classList.toggle("min");document.body.classList.toggle("pmin",$("#lpanel").classList.contains("min"));setTimeout(()=>{dirty=1;clearPanel()},520)};
const ctr=()=>[map.clientWidth/2,map.clientHeight/2];
$("#lzI").onclick=()=>zoomAt(1.7,...ctr(),450);$("#lzO").onclick=()=>zoomAt(1/1.7,...ctr(),450);
$("#lzA").onclick=()=>{unpick();go(apView(),1100)};$("#lzF").onclick=()=>{unpick()};
const ov_=()=>[Math.min(D.ov[0],D.site.p[0]-600),D.ov[1],Math.max(D.ov[2],D.site.p[0]+1400),D.ov[3]];
const pts=new Map();let dg=null,pn=null,mv=0;
map.addEventListener("pointerdown",e=>{if(e.target.closest(".poi,.ahome"))return;map.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cancelAnimationFrame(anim);mv=0;if(pts.size===1)dg={x:e.clientX,y:e.clientY,vx:v.x,vy:v.y};else{const [a,b]=[...pts.values()];pn={d:Math.hypot(a.x-b.x,a.y-b.y),s:v.s,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,vx:v.x,vy:v.y};dg=null}});
map.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pn&&pts.size>=2){const [a,b]=[...pts.values()];const s=Math.max(minS,Math.min(maxS,pn.s*Math.hypot(a.x-b.x,a.y-b.y)/pn.d)),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;const wx=(pn.cx-pn.vx)/pn.s,wy=(pn.cy-pn.vy)/pn.s;v.s=s;v.x=cx-wx*s;v.y=cy-wy*s;dirty=1;return}
  if(dg){const dx=e.clientX-dg.x,dy=e.clientY-dg.y;if(!mv&&Math.hypot(dx,dy)>5){mv=1;map.classList.add("drag")}if(mv){v.x=dg.vx+dx;v.y=dg.vy+dy;dirty=1}}});
const up=e=>{if(e.type==="pointerup"&&dg&&!mv&&!pn&&pts.size===1&&sel>=0&&!e.target.closest("#pcard,#lpanel,.lctrl,.hdr"))unpick();pts.delete(e.pointerId);map.classList.remove("drag");if(pts.size<2)pn=null;dg=null};map.addEventListener("pointerup",up);map.addEventListener("pointercancel",up);
map.addEventListener("wheel",e=>{e.preventDefault();cancelAnimationFrame(anim);zoomAt(Math.exp(-(e.ctrlKey?e.deltaY*3:e.deltaY)*.0018),e.clientX,e.clientY)},{passive:false});
addEventListener("resize",()=>dirty=1);
const fsT=()=>{if(document.fullscreenElement)document.exitFullscreen();else (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||(()=>{})).call(document.documentElement)};$("#fsB").onclick=fsT;document.addEventListener("fullscreenchange",()=>{$("#fsB").setAttribute("aria-pressed",!!document.fullscreenElement);setTimeout(()=>dirty=1,100)});
$$(".lang .chip").forEach(b=>b.onclick=()=>{if(lang===b.dataset.l)return;lang=b.dataset.l;try{localStorage.setItem("anara-lang",lang)}catch(e){}render();setTimeout(()=>dirty=1,50)});
addEventListener("keydown",e=>{if(e.key==="Escape")unpick()});
(async()=>{render();const bi=$("#boot .bar i");bi.style.width="40%";D=await (await fetch("loc/loc.json")).json();W=D.w;H=D.h;w.style.width=W+"px";w.style.height=H+"px";
  const b=$("#lb0");b.style.cssText=`left:0;top:0;width:${W}px;height:${H}px`;await new Promise(r=>{b.onload=r;b.onerror=r;b.src="loc/b.webp"});bi.style.width="100%";
  build();render();C=Compass($("#lcmp"),{lang:()=>lang,onMode:c=>{dirty=1;c._was=c._prev>0;c._prev=c.mode;document.body.classList.toggle("cmpon",c.mode>0);if(c.mode>0&&!c._was){if(sel>=0)unpick(1);const vw=map.clientWidth,vh=map.clientHeight;go({s:v.s,x:vw*.46-D.site.p[0]*v.s,y:vh*.44-D.site.p[1]*v.s},800)}}});
  {const f=firstView(),k=1.15,S=D.site.p,sx=S[0]*f.s+f.x,sy=S[1]*f.s+f.y;Object.assign(v,{s:f.s*k,x:sx-S[0]*f.s*k,y:sy-S[1]*f.s*k})}clamp();dirty=1;frame();
  setTimeout(()=>{$("#boot").classList.add("out");setTimeout(()=>go(firstView(),1400),700)},250);
  const q=new URLSearchParams(location.search).get("place");if(q){const i=D.places.findIndex(p=>p.c===q);if(i>=0)setTimeout(()=>pick(i),3600)}})();

$("#pcS").onclick=()=>{const p=D.places[sel];if(!p)return;const ar=lang==="ar";const url=`${location.origin}${location.pathname}?place=${p.c}&lang=${lang}`;
 const title=ar?`${p.n.ar} · ${p.t} دقيقة من أنارا`:`${p.n.en} · ${p.t} min from Anara`;AnaraShare({url,title,text:title+(ar?` (${p.m} كم)`:` (${p.m} km)`),img:"img/loc_teaser.webp"})};

document.addEventListener("pointerdown",e=>{const p=$("#lpanel");if(!p||p.classList.contains("min"))return;if(e.target.closest("#lpanel,#pcard,.lctrl,#lcmp,.hdr,#ahint"))return;p.classList.add("min");document.body.classList.add("pmin");pick._auto=0},true);
