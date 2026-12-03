/* Anara exterior 360 viewer: rectilinear sphere view (no flat-pano stretching), gentle auto-rotate,
   amenity tags in the scene, strip to jump between points, branded, shareable. */
(function(){
const LINKS={"02": [["04", 0.5889, 0.585, 270], ["06", 0.4863, 0.5589, 747], ["07", 0.5117, 0.58, 550], ["09", 0.5822, 0.5663, 664]], "04": [["02", 0.8389, 0.585, 270], ["06", 0.189, 0.5793, 555], ["07", 0.2002, 0.585, 335], ["09", 0.3276, 0.585, 393]], "06": [["02", 0.8863, 0.5589, 747], ["04", 0.839, 0.5793, 555], ["07", 0.8221, 0.585, 222], ["09", 0.7142, 0.585, 426]], "07": [["02", 0.5922, 0.58, 550], ["04", 0.5308, 0.585, 335], ["06", 0.0027, 0.585, 222], ["09", 0.3148, 0.585, 289]], "09": [["02", 0.2211, 0.5663, 664], ["04", 0.2165, 0.585, 393], ["06", 0.4531, 0.585, 426], ["07", 0.3732, 0.585, 289]]},OFF={"02": -140, "04": 130, "06": -176, "07": 69, "09": -90};
const MINI={"02": [0.172, 0.8377], "04": [0.4399, 0.7882], "06": [0.7009, 0.1438], "07": [0.618, 0.4144], "09": [0.8247, 0.6801]};
const PTS=[
 {id:"02",en:"Retail promenade",ar:"الممشى التجاري",sub:{en:"Retail · residences · landscape",ar:"تجاري · سكني · مساحات خضراء"},yaw:.14,
  tags:[[.14,.53,"retail"],[.45,.52,"park"],[.77,.49,"mosque"],[.86,.55,"homes"]]},
 {id:"04",en:"Wadi Walk",ar:"ممشى الوادي",sub:{en:"Landscape · residences",ar:"مساحات خضراء · سكني"},yaw:.45,
  tags:[[.45,.57,"wadi"],[.07,.49,"mosque"],[.33,.52,"homes"],[.88,.54,"park"]]},
 {id:"06",en:"Fajr neighbourhood",ar:"حي فجر",sub:{en:"Fajr villas · park · play area",ar:"فلل فجر · حديقة · ألعاب أطفال"},yaw:.44,
  tags:[[.08,.58,"kids"],[.44,.55,"fajr"],[.665,.48,"mosque"],[.94,.56,"park"]]},
 {id:"07",en:"Green spine",ar:"الممر الأخضر",sub:{en:"Linear park · residences",ar:"حديقة طولية · سكني"},yaw:.42,
  tags:[[.42,.56,"spine"],[.145,.5,"mosque"],[.81,.53,"homes"],[.05,.54,"homes"]]},
 {id:"09",en:"School & courts",ar:"المدرسة والملاعب",sub:{en:"School · activity · residences",ar:"مدرسة · أنشطة · سكني"},yaw:.5,
  tags:[[.52,.52,"school"],[.485,.59,"court"],[.33,.48,"mosque"],[.08,.54,"homes"]]}];
const TG={retail:{en:"Retail centre",ar:"الوجهة التجارية"},park:{en:"Landscaped park",ar:"حديقة"},mosque:{en:"Mosque",ar:"المسجد"},homes:{en:"Villas",ar:"الفلل"},
 wadi:{en:"Wadi Walk",ar:"ممشى الوادي"},kids:{en:"Kids' play area",ar:"منطقة ألعاب الأطفال"},fajr:{en:"Fajr villas",ar:"فلل فجر"},spine:{en:"Green spine",ar:"الممر الأخضر"},
 school:{en:"School",ar:"المدرسة"},court:{en:"Sports courts",ar:"الملاعب"}};
const TI={retail:'<path d="M4 9h16l-1-4H5zM5 9v10h14V9M9 19v-5h6v5"/>',park:'<path d="M12 21v-6M7 15h10l-5-11z"/>',mosque:'<path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18M12 4V2M10 21v-4a2 2 0 0 1 4 0v4"/>',homes:'<path d="M3 11 12 4l9 7v9H3zM9 20v-6h6v6"/>',
 wadi:'<path d="M3 17c3-3 6 3 9 0s6 3 9 0M3 12c3-3 6 3 9 0s6 3 9 0"/>',kids:'<circle cx="12" cy="5" r="2"/><path d="M12 7v7M8 10h8M9 21l3-7 3 7"/>',fajr:'<path d="M3 11 12 4l9 7v9H3zM9 20v-6h6v6"/>',spine:'<path d="M12 21v-6M7 15h10l-5-11z"/>',
 school:'<path d="m3 9 9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5"/>',court:'<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M12 5v14M4 12h16"/>'};
const L={en:{t:"360° views",hint:"Drag to look around",close:"Close",share:"Share",of:"of"},ar:{t:"مشاهد ٣٦٠°",hint:"اسحب للتجول",close:"إغلاق",share:"مشاركة",of:"من"}};
const css=`#pano{position:fixed;inset:0;z-index:300;background:#0f1208;opacity:0;pointer-events:none;transition:opacity .45s}
#pano.on{opacity:1;pointer-events:auto}
#pano canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#pano.drag canvas{cursor:grabbing}
#pano .fade{position:absolute;inset:0;background:#0f1208;opacity:0;pointer-events:none;transition:opacity .35s}
#pano .fade.on{opacity:1}
#pano .top{position:absolute;top:14px;inset-inline:16px;display:flex;align-items:center;gap:10px;z-index:3}
#pano .top .lock{height:46px;display:flex;align-items:center;gap:12px;padding:0 16px;direction:ltr}
#pano .top .lock .logo{width:51px;height:36px}
#pano .top .lock img{height:9px;padding-inline-start:12px;border-inline-start:1px solid #ffffff38}
#pano .top .ttl{height:46px;display:flex;flex-direction:column;justify-content:center;padding:0 16px;line-height:1.25}
#pano .top .ttl b{font-weight:500;font-size:14px}#pano .top .ttl small{font-size:11.5px;color:var(--ink-3)}
#pano .top .sp{flex:1}
#pano .top .ib{width:46px;height:46px;border-radius:14px}
#pano .tags{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}
#pano .tg{position:absolute;left:0;top:0;display:flex;align-items:center;gap:8px;height:34px;padding:0 12px 0 5px;border-radius:999px;background:#12150ad6;box-shadow:0 0 0 1px #d3ccb355,0 10px 24px -10px #000;
 font-size:12.5px;color:#f3f1e7;white-space:nowrap;transform:translate(-50%,-100%);transition:opacity .3s;pointer-events:auto;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
[dir=rtl] #pano .tg{padding:0 5px 0 12px}
#pano .tg i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#d9cfa6,#b3a674);flex:none}
#pano .tg i svg{width:14px;height:14px;stroke:#12150a;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#pano .tg::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:18px;background:linear-gradient(#d3ccb3aa,#d3ccb300)}
#pano .tg::before{content:"";position:absolute;left:50%;top:calc(100% + 18px);width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:#f3f1e7;box-shadow:0 0 0 3px #f3f1e755}
#pano .hs{position:absolute;left:0;top:0;display:flex;align-items:center;gap:7px;transition:opacity .35s;cursor:pointer;background:none;border:0;padding:0;color:#fff;font:inherit}
#pano .hs .dot{width:14px;height:14px;border-radius:50%;background:#f3f1e7;box-shadow:0 0 0 3px #12150a99,0 0 0 4px #e9d9a6;flex:none;animation:hsb 2.4s ease-out infinite}
#pano .hs .lb{order:2;font-size:11.5px;font-weight:500;padding:3px 9px;border-radius:8px;background:#12150ab8;white-space:nowrap;opacity:.9;transition:opacity .2s,background .2s}
#pano .hs:hover .lb{opacity:1;background:#12150af0}
#pano .hs{transform-origin:7px 50%}
#pano .hs::before{content:"";position:absolute;left:6.5px;top:50%;width:1px;height:var(--lift,0px);background:linear-gradient(#e9d9a6cc,#e9d9a633);pointer-events:none}
#pano .hs::after{content:"";position:absolute;left:4.5px;top:calc(50% + var(--lift,0px) - 2.5px);width:5px;height:5px;border-radius:50%;background:#e9d9a6;opacity:calc(var(--lift,0px) / 1px)}
@keyframes hsb{0%{box-shadow:0 0 0 3px #12150a99,0 0 0 4px #e9d9a6,0 0 0 4px #e9d9a688}100%{box-shadow:0 0 0 3px #12150a99,0 0 0 4px #e9d9a6,0 0 0 16px #e9d9a600}}
#pano .mm{position:absolute;left:16px;bottom:14px;width:236px;aspect-ratio:600/456;border-radius:16px;overflow:hidden;z-index:3;box-shadow:0 0 0 1px #d3ccb340,0 18px 40px -16px #000c}
#pano .mm img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.85) brightness(.82)}
#pano .mm svg{position:absolute;inset:0;width:100%;height:100%}
#pano .mm .pt{cursor:pointer}
#pano .mm .pt circle{transition:r .2s}
#pano .mm .pt:hover .o{r:9}
@media (max-width:760px){#pano .mm{left:auto;right:10px;bottom:auto;top:62px;width:132px;border-radius:12px}#pano .strip{display:none}}
#pano .strip{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:20px;z-index:3;max-width:calc(100% - 24px);overflow-x:auto;scrollbar-width:none}
#pano .strip button{flex:none;width:118px;border-radius:14px;overflow:hidden;position:relative;text-align:start;opacity:.72;transition:opacity .2s,box-shadow .2s}
#pano .strip button:hover{opacity:1}
#pano .strip button[aria-current=true]{opacity:1;box-shadow:0 0 0 2px #d9cfa6}
#pano .strip img{width:100%;height:58px;object-fit:cover;display:block}
#pano .strip span{position:absolute;inset:auto 0 0 0;padding:14px 8px 5px;font-size:11px;line-height:1.2;color:#fff;background:linear-gradient(#0000,#000c)}
#pano .hint{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);padding:8px 14px;border-radius:12px;font-size:12.5px;color:#f3f1e7cc;z-index:3;transition:opacity .6s;pointer-events:none}
@media (max-width:760px){#pano .top{top:10px;inset-inline:10px;gap:6px}#pano .top .lock{height:42px;padding:0 10px;gap:8px}#pano .top .lock .logo{width:40px;height:28px}#pano .top .lock img{height:7px;padding-inline-start:8px}
 #pano .top .ttl{position:absolute;top:52px;inset-inline-start:0;height:auto;padding:8px 12px;border-radius:12px}#pano .top .ib{width:42px;height:42px}
 #pano .strip button{width:92px}#pano .strip img{height:50px}#pano .tg{height:30px;font-size:11.5px}#pano .tg i{width:22px;height:22px}#pano .hint{bottom:96px}}`;
let el,T3,R,S,C,M,M2,rs=0,cur=-1,lon=0,lat=-2,fov=72,auto=1,idle=0,last=0,tags=[],tex={};
function lang(){return document.documentElement.lang==="ar"?"ar":"en"}
function load(src){return new Promise(r=>{if(window.THREE)return r();const s=document.createElement("script");s.src=src;s.onload=r;document.head.appendChild(s)})}
function build(){const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 el=document.createElement("div");el.id="pano";el.setAttribute("role","dialog");const lg=document.querySelector(".hdr .home .logo");
 el.innerHTML=`<canvas></canvas><div class="tags"></div><div class="fade"></div>
 <div class="top"><span class="lock glass dark">${lg?lg.outerHTML:""}<img src="img/by_sumou_white.png" alt="by SUMOU"></span><span class="ttl glass dark"><b></b><small></small></span><span class="sp"></span>
 <button class="ib glass dark sh" aria-label="Share"><svg class="i" viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg></button>
 <button class="ib glass dark x" aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
 <div class="mm"><img src="pano/mini.webp" alt=""><svg viewBox="0 0 600 456"><defs><radialGradient id="cg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f1d98a" stop-opacity=".85"/><stop offset="1" stop-color="#f1d98a" stop-opacity="0"/></radialGradient></defs><path class="cone" fill="url(#cg)"/><g class="pts"></g></svg></div><div class="hint glass dark"></div><div class="strip glass dark"></div>`;document.body.appendChild(el);
 const cv=el.querySelector("canvas");R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));
 S=new THREE.Scene();C=new THREE.PerspectiveCamera(fov,1,.1,1100);const g=new THREE.SphereGeometry(500,96,64);g.scale(-1,1,1);
 M=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:1,depthWrite:false}));S.add(M);M2=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));M2.renderOrder=1;M2.visible=false;S.add(M2);
 // drag + pinch + wheel
 let dn=null,pz=null;const P=new Map();
 cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)dn={x:e.clientX,y:e.clientY,lon,lat};else{const [a,b]=[...P.values()];pz={d:Math.hypot(a[0]-b[0],a[1]-b[1]),f:fov};dn=null}auto=0;rs=0;idle=performance.now();el.classList.add("drag");el.querySelector(".hint").style.opacity=0});
 cv.addEventListener("pointermove",e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(pz&&P.size>=2){const [a,b]=[...P.values()];fov=Math.max(35,Math.min(85,pz.f*pz.d/Math.hypot(a[0]-b[0],a[1]-b[1])));return}
  if(dn){const k=fov/innerHeight;lon=dn.lon-(e.clientX-dn.x)*k;lat=Math.max(-60,Math.min(45,dn.lat+(e.clientY-dn.y)*k))}idle=performance.now()});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)pz=null;if(!P.size){dn=null;el.classList.remove("drag")}};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 cv.addEventListener("wheel",e=>{e.preventDefault();fov=Math.max(35,Math.min(85,fov+e.deltaY*.04));idle=performance.now();auto=0},{passive:false});
 el.querySelector(".x").onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape"&&el.classList.contains("on"))close()});
 el.querySelector(".sh").onclick=()=>{const p=PTS[cur],l=lang();const u=new URL(location.href);u.search="";u.searchParams.set("p360",p.id);u.searchParams.set("lang",l);
  window.AnaraShare&&AnaraShare({url:u+"",title:(l==="ar"?"مشهد ٣٦٠° · ":"360° view · ")+p[l],text:(l==="ar"?"تجوّل في ":"Look around ")+p[l],img:`pano/x${p.id}_s.webp`})};
 el.querySelector(".mm").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;const i=+b.dataset.i,L=(LINKS[PTS[cur].id]||[]).find(x=>x[0]===PTS[i].id);if(L)fly(i,L[1],L[2])});
 el.querySelector(".strip").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;const i=+b.dataset.i,L=(LINKS[PTS[cur].id]||[]).find(x=>x[0]===PTS[i].id);if(L)fly(i,L[1],L[2]);else go(i,lon-OFF[PTS[cur].id]+OFF[PTS[i].id])});
 addEventListener("resize",size);size();requestAnimationFrame(loop)}
function size(){if(!R)return;const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;
 // keep the horizontal view natural on portrait screens instead of a tall, stretched view
 fov=Math.max(35,Math.min(85,fov));C.updateProjectionMatrix()}
function vfov(){const a=innerWidth/innerHeight;// fov is the horizontal-ish comfort angle; convert for portrait
 return a<1?Math.min(95,2*Math.atan(Math.tan(fov*Math.PI/360)/a*.62)*180/Math.PI):fov}
function texFor(i){const id=PTS[i].id;if(tex[id])return Promise.resolve(tex[id]);const ld=new THREE.TextureLoader();
 return new Promise(r=>ld.load(`pano/x${id}_s.webp`,t=>{t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;tex[id]=t;r(t);
  ld.load(`pano/x${id}.webp`,h=>{h.anisotropy=R.capabilities.getMaxAnisotropy();tex[id]=h;if(PTS[cur]&&PTS[cur].id===id){M.material.map=h;M.material.needsUpdate=true}})}))}
function bearing(a,b){const P=window.__PPOS||{};return 0}
let flying=0;
const tw=(ms,fn)=>new Promise(r=>{const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms);fn(k);if(k<1)requestAnimationFrame(st);else r()};requestAnimationFrame(st)});
const nrm=a=>((a%360)+540)%360-180;
async function fly(i,u,v){if(flying||i===cur)return;flying=1;auto=0;rs=0;const from=PTS[cur].id,to=PTS[i].id;const pre=texFor(i);
 // 1. turn smoothly toward the destination
 const l0=lon,dl=nrm(u*360-lon),a0=lat,ms=Math.min(1100,250+Math.abs(dl)*7);await tw(ms,k=>{const e=.5-.5*Math.cos(Math.PI*k);lon=l0+dl*e;lat=a0+(-3-a0)*e});
 const t=await pre;const d=OFF[to]-OFF[from];
 // 2. glide forward while the next point dissolves in (same as the interior tours)
 M2.material.map=t;M2.material.needsUpdate=true;M2.rotation.y=d*Math.PI/180;M2.visible=true;M2.material.opacity=0;
 const ph=lon*Math.PI/180,dir=new THREE.Vector3(Math.cos(ph),0,Math.sin(ph)),push=210,f0=fov;tags.forEach(o=>o.d.style.opacity=0);
 await tw(1200,k=>{const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;M.position.copy(dir).multiplyScalar(-push*e);M2.position.copy(dir).multiplyScalar(push*(1-e));
  M2.material.opacity=Math.min(1,Math.pow(e,.8)*1.25);M.material.opacity=1-Math.max(0,(e-.25)/.75);fov=f0-10*Math.sin(Math.PI*e)});
 // 3. swap: the new point now fills the view, facing the same direction
 fov=f0;M.position.set(0,0,0);M2.position.set(0,0,0);M.material.map=t;M.material.opacity=1;M.material.needsUpdate=true;M2.visible=false;M2.rotation.y=0;
 await go(i,lon+d,1);flying=0;idle=performance.now()}
async function go(i,head,quiet){if(i===cur)return;const f=el.querySelector(".fade");if(!quiet)f.classList.add("on");const t=await texFor(i);if(!quiet)await new Promise(r=>setTimeout(r,cur<0?0:300));
 cur=i;const p=PTS[i],l=lang();M.material.map=t;M.material.needsUpdate=true;lon=head!=null?head:p.yaw*360;lat=-3;auto=0;rs=0;idle=performance.now();if(head==null){fov=innerWidth<760?78:70}
 el.querySelector(".ttl b").textContent=p[l];el.querySelector(".ttl small").textContent=p.sub[l];
 const tg=el.querySelector(".tags");tg.innerHTML="";const ls=(LINKS[p.id]||[]).map(x=>x.slice()).sort((a,b)=>a[1]-b[1]);
 
 tags=ls.map(([o,u,v,dist])=>{const q=PTS.find(x=>x.id===o);const d=document.createElement("button");d.className="hs";d.innerHTML=`<span class="dot"></span><span class="lb">${q[l]}</span>`;
  d.onclick=e=>{e.stopPropagation();fly(PTS.indexOf(q),u,v)};tg.appendChild(d);const ph=u*2*Math.PI,th=.5*Math.PI;return{d,dist,v:new THREE.Vector3(Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th)).multiplyScalar(400)}});
 {const g=el.querySelector('.mm .pts');g.innerHTML=PTS.map((q,k)=>{const m=MINI[q.id];const on=k===i;return `<g class="pt" data-i="${k}" transform="translate(${m[0]*600} ${m[1]*456})"><circle class="o" r="${on?10:7}" fill="${on?'#f1d98a':'#12150a'}" stroke="#f1d98a" stroke-width="2.5"/>${on?'':'<circle r="2.5" fill="#f1d98a"/>'}<title>${q[l]}</title></g>`}).join('')}
 el.querySelector(".strip").innerHTML=PTS.map((q,k)=>`<button data-i="${k}" aria-current="${k===i}"><img src="pano/x${q.id}_s.webp" alt=""><span>${q[l]}</span></button>`).join("");
 try{const u=new URL(location.href);u.searchParams.set("p360",p.id);history.replaceState(null,"",u)}catch(e){}
 setTimeout(()=>f.classList.remove("on"),60);for(let k=1;k<=2;k++)texFor((i+k)%PTS.length)}
function loop(t){requestAnimationFrame(loop);if(!el||!el.classList.contains("on"))return;const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(!auto&&!flying&&performance.now()-idle>3500)auto=1;if(auto&&!flying){rs=Math.min(1,rs+dt/3);const r=rs*rs*(3-2*rs);lon-=dt*1.2*r;lat+=(-3-lat)*.015}else rs=0;
 const ph=(lon)*Math.PI/180,th=lat*Math.PI/180;C.fov=vfov();C.updateProjectionMatrix();const tt=Math.PI/2-th;C.lookAt(Math.cos(ph)*Math.sin(tt),Math.cos(tt),Math.sin(ph)*Math.sin(tt));R.render(S,C);
 {const id=PTS[cur]&&PTS[cur].id;if(id){const m=MINI[id],cx=m[0]*600,cy=m[1]*456,b=(lon-OFF[id])*Math.PI/180,hf=Math.min(1.2,vfov()*Math.max(1,innerWidth/innerHeight)*Math.PI/360),r=120;const p=a=>`${(cx+Math.cos(a)*r).toFixed(1)} ${(cy+Math.sin(a)*r).toFixed(1)}`;el.querySelector('.mm .cone').setAttribute('d',`M${cx} ${cy} L${p(b-hf)} A${r} ${r} 0 0 1 ${p(b+hf)} Z`)}}
 const w=innerWidth,h=innerHeight;const rows=[];tags.slice().sort((a,b)=>a.dist-b.dist).forEach(o=>{const q=o.v.clone().project(C);const vis=q.z<1&&q.x>-1.1&&q.x<1.1&&q.y>-1&&q.y<1;o.d.style.opacity=vis&&!flying?1:0;o.d.style.pointerEvents=vis&&!flying?'auto':'none';if(!vis)return;
  const x=(q.x+1)/2*w,y=(1-q.y)/2*h,bw=(o.d.offsetWidth||140)+10;let r=0;while(rows[r]&&rows[r].some(([a,b])=>x-10<b&&x-10+bw>a))r++;(rows[r]=rows[r]||[]).push([x-10,x-10+bw]);
  const lift=r*38;o.d.style.setProperty("--lift",lift+"px");o.d.style.transform=`translate(${x.toFixed(1)}px,${(y-lift).toFixed(1)}px) translate(-7px,-50%)`})}
async function open(id){await load("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js");if(!el)build();const l=L[lang()];el.querySelector(".hint").textContent=l.hint;el.querySelector(".hint").style.opacity=1;
 el.querySelector(".x").setAttribute("aria-label",l.close);el.classList.add("on");cur=-1;size();await go(Math.max(0,PTS.findIndex(p=>p.id===id)));setTimeout(()=>{const h=el.querySelector(".hint");h&&(h.style.opacity=0)},3500)}
function close(){el.classList.remove("on");try{const u=new URL(location.href);u.searchParams.delete("p360");history.replaceState(null,"",u)}catch(e){}}
window.Pano={open,close,PTS};
try{const q=new URLSearchParams(location.search).get("p360");if(q)addEventListener("load",()=>setTimeout(()=>open(q),1800))}catch(e){}
})();
