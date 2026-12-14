/* Prices: false shows every villa as "Price on request" across the platform, copilot and AI. Set true when final prices are approved. */
window.ANARA_PRICES=false;
/* ANALYTICS — paste the IDs here when the accounts exist; empty = off.
   ga4: Google Analytics 4 measurement ID (G-XXXXXXXXXX) · clarity: Microsoft Clarity project ID (heatmaps + session replays)
   Add ?debug=1 to any page URL to see every event in the browser console. */
const ANALYTICS={ga4:"G-2HT9KJSP9V",clarity:"znshyx1qd0"};
(function(){const A=ANALYTICS,dbg=/[?&]debug=1/.test(location.search);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}if(!window.gtag)window.gtag=gtag;
 const page=((location.pathname.split("/").pop()||"index.html").replace(".html","")||"index");
 if(A.ga4){const s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id="+A.ga4;document.head.appendChild(s);gtag("js",new Date());gtag("config",A.ga4,{page_title:document.title})}
 if(A.clarity){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",A.clarity)}
 const seen={};
 window.track=function(n,p,once){if(once){const k=n+JSON.stringify(p||{});if(seen[k])return;seen[k]=1}p=Object.assign({page_name:page,ui_lang:document.documentElement.lang||"",input:matchMedia("(pointer:coarse)").matches?"touch":"mouse"},p||{});
  if(dbg)console.log("[track]",n,p);try{if(A.ga4)gtag("event",n,p)}catch(e){}try{if(A.clarity&&window.clarity){clarity("event",n);if(p.plot)clarity("set","plot",String(p.plot))}}catch(e){}};
 document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href],[data-ev]");if(!a)return;
  if(a.dataset.ev){track(a.dataset.ev,{label:(a.textContent||"").trim().slice(0,40)});return}
  const h=a.getAttribute("href")||"";if(/^tel:/.test(h))track("call_click",{number:h.slice(4)});else if(/maps\.app\.goo|google\.[a-z.]+\/maps/.test(h))track("directions_click",{label:(a.closest("#pcard")&&a.closest("#pcard").querySelector("h3,b")||{}).textContent||""});else if(/wa\.me|whatsapp/.test(h))track("whatsapp_click");
  else if(/(location|masterplan)\.html/.test(h))track("nav_click",{to:h.match(/(location|masterplan)/)[1],label:(a.textContent||"").trim().slice(0,40)})},true);
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".lang .chip[data-l]");if(b&&b.getAttribute("aria-pressed")!=="true")track("language_change",{to:b.dataset.l})},true);
})();
/* first-party visit summary for the YOVI analytics report: one small record per page view, no personal data */
(function(){try{if(window.__anaraStat||navigator.webdriver||/^(localhost|127\.)/.test(location.hostname)&&!window.__statTest)return;window.__anaraStat=1;
 const rid=()=>Math.random().toString(36).slice(2,9),ss=(k,mk)=>{try{let v=sessionStorage.getItem(k);if(!v){v=mk();sessionStorage.setItem(k,v)}return v}catch(e){return mk()}};
 let first=0;const u=(()=>{try{let v=localStorage.getItem("anara-uid");if(!v){v=rid()+rid().slice(0,3);localStorage.setItem("anara-uid",v);first=1}return v}catch(e){return rid()}})();
 const pg=window.__statPage||({index:"home","":"home",masterplan:"mp",location:"loc"})[(location.pathname.split("/").pop()||"").replace(".html","")]||"other";
 const w=Math.min(screen.width,innerWidth||screen.width),d=w<700?"m":w<1100&&matchMedia("(pointer:coarse)").matches?"t":"d";
 let ref="";try{const h=document.referrer?new URL(document.referrer).hostname:"";if(h&&h!==location.hostname)ref=h.replace(/^www\./,"").slice(0,28)}catch(e){}
 const R={v:rid()+rid().slice(0,3),s:ss("anara-sid",()=>"z"+rid().slice(0,5)),u,f:first,p:pg,l:"",d,r:ref,w:0,e:{},pl:[],rm:[],c:[],x:{}};
 let vis=document.visibilityState==="visible"?Date.now():0,acc=0,dirty=1,sent=0,last="";
 const secs=()=>Math.round((acc+(vis?Date.now()-vis:0))/1000);
 const push=(a,v,max)=>{v=String(v);if(v&&!a.includes(v)&&a.length<max)a.push(v)};
 const T=window.track;window.track=function(n,p){try{p=p||{};if(Object.keys(R.e).length<24||R.e[n])R.e[n]=(R.e[n]||0)+1;dirty=1;
   if(n==="villa_view"&&p.plot)push(R.pl,p.plot,12);if(n==="room_view"&&p.room)push(R.rm,p.room,14);if(n==="tour_view"&&p.plot)R.x.plot=String(p.plot).slice(0,6);
   if(n==="place_view"&&p.place){R.x.places=R.x.places||[];push(R.x.places,String(p.place).slice(0,22),6)}if(n==="search"&&p.search_term)R.x.search=String(p.search_term).slice(0,8);
   if(n==="generate_lead"){R.x.lead=(R.x.lead||0)+1;if(p.plot)R.x.leadPlot=String(p.plot).slice(0,6)}if(n==="view_change"&&p.view)R.x.view=String(p.view).slice(0,4);if(n==="filter_apply"){R.x.ft=[p.types||"",p.status||"",p.zone||""].join("|").slice(0,16);if(p.price_max)R.x.pmax=+p.price_max||0}if(n==="compare_open"&&p.plots)R.x.cmp=String(p.plots).slice(0,20);if(n==="tour_start")R.x.guided=1;if(n==="zone_select"&&p.zone)R.x.zone=String(p.zone).slice(0,4)}catch(e){}
  return T&&T.apply(this,arguments)};
 const flush=()=>{try{R.w=secs();R.l=document.documentElement.lang||"";let b=JSON.stringify(R);while(b.length>950&&R.c.length){R.c.length=Math.floor(R.c.length*.6);b=JSON.stringify(R)}if(sent>=4||(!dirty&&b===last)||R.w<1)return;last=b;dirty=0;sent++;
   const U="https://anara-guide.yovitech.workers.dev/ev";if(!(navigator.sendBeacon&&navigator.sendBeacon(U,b)))fetch(U,{method:"POST",body:b,keepalive:true}).catch(()=>{})}catch(e){}};
 /* where people tap, as a share of the page (for the heatmaps) */
 addEventListener("pointerdown",e=>{try{if(R.c.length>=40)return;const D=document.documentElement,W=Math.max(D.scrollWidth,innerWidth),H=Math.max(D.scrollHeight,innerHeight);R.c.push([Math.max(0,Math.min(99,Math.round(e.pageX/W*100))),Math.max(0,Math.min(99,Math.round(e.pageY/H*100)))]);dirty=1}catch(_){}},true);
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){if(vis){acc+=Date.now()-vis;vis=0}flush()}else if(!vis)vis=Date.now()});
 addEventListener("pagehide",()=>{if(vis){acc+=Date.now()-vis;vis=0}flush()});
 window.__statFlush=flush}catch(e){}})();
/* kiosk: big touch screens (or ?kiosk=1) get larger controls */
(function(){try{const q=new URLSearchParams(location.search).get("kiosk");if(q==="1")sessionStorage.setItem("anaraKiosk","1");if(q==="0")sessionStorage.removeItem("anaraKiosk")}catch(e){}
 function k(){let on=false;try{on=sessionStorage.getItem("anaraKiosk")==="1"}catch(e){}on=on||(innerWidth>=1700&&matchMedia("(pointer:coarse)").matches);
  const r=document.documentElement;r.classList.toggle("kiosk",on);if(on)r.style.setProperty("--kz",Math.max(1.15,Math.min(2.2,Math.min(innerWidth/1420,innerHeight/800))).toFixed(3))}
 k();addEventListener("resize",k)})();
/* Compass: off → directions → qibla → sun. Shared by the location map and the masterplan.
   The compass itself only shows north; the guides are drawn on the map by the page (onMode). */
(function(){
const R=Math.PI/180,LAT=24.893,LON=46.884;
const brg=(a,b,c,d)=>{const y=Math.sin((d-b)*R)*Math.cos(c*R),x=Math.cos(a*R)*Math.sin(c*R)-Math.sin(a*R)*Math.cos(c*R)*Math.cos((d-b)*R);return(Math.atan2(y,x)/R+360)%360};
const QIBLA=brg(LAT,LON,21.4225,39.8262);
function sun(){const n=new Date(),d=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5),dec=23.44*Math.sin(R*360/365*(d-81));
  const a=Math.acos(Math.sin(dec*R)/Math.cos(LAT*R))/R;const ha=Math.acos(-Math.tan(LAT*R)*Math.tan(dec*R))/R;
  const B=R*360/365*(d-81),eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B);const noon=12*60-4*(LON-45)-eot;
  const f=m=>{m=Math.round(m);const h=Math.floor(m/60),mm=m%60;return(h%12||12)+":"+String(mm).padStart(2,"0")};
  return{rise:a,set:360-a,peak:90-LAT+dec,riseT:f(noon-ha*4),setT:f(noon+ha*4)}}
const L={ar:{n:"ش",e:"ق",s:"ج",w:"غ",N:"الشمال",E:"الشرق",S:"الجنوب",W:"الغرب",m:["البوصلة","الاتجاهات","القبلة","الشمس اليوم"],next:["اضغط لإظهار الاتجاهات","اضغط لإظهار القبلة","اضغط لإظهار الشروق والغروب","اضغط للإخفاء"],rise:"الشروق",set:"الغروب",q:"القبلة",mk:"مكة المكرمة",am:"ص",pm:"م"},
         en:{n:"N",e:"E",s:"S",w:"W",N:"North",E:"East",S:"South",W:"West",m:["Compass","Directions","Qibla","Today's sun"],next:["Tap to show directions","Tap to show the qibla","Tap for sunrise and sunset","Tap to hide"],rise:"Sunrise",set:"Sunset",q:"Qibla",mk:"Makkah",am:"am",pm:"pm"}};
window.Compass=function(el,opt){
  let mode=0,north=0,open=0;const S=sun();
  const IC={1:'<path d="M12 3l3 9-3 9-3-9z" fill="currentColor" stroke="none" opacity=".95"/><circle cx="12" cy="12" r="9.2"/>',
    2:'<path d="M5 8.5 12 5l7 3.5v7L12 19l-7-3.5z"/><path d="M5 11l7 3.5 7-3.5"/>',
    3:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>'};
  el.classList.add("cmp");el.innerHTML=`<svg class="dial" viewBox="-30 -30 60 60"><circle r="25" fill="none" stroke="#e9d9a6" stroke-opacity=".55" stroke-width=".9"/><circle r="21.5" fill="none" stroke="#e9d9a6" stroke-opacity=".18" stroke-width=".7"/><g class="rose"></g></svg><span class="mi"></span><div class="cmenu glass dark" role="menu"></div>`;
  el.setAttribute("role","button");el.tabIndex=0;
  function draw(){const lg=L[opt.lang()],g=el.querySelector(".rose");let s="";
    [0,90,180,270].forEach(a=>s+=`<line x1="0" y1="-25" x2="0" y2="-21.5" stroke="#e9d9a6" stroke-opacity="${a?.45:.95}" stroke-width="${a?.8:1.2}" transform="rotate(${a})"/>`);
    s+=`<text x="0" y="-15.2" font-size="6.6" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="#e9d9a6" style="font-family:var(--f)">${lg.n}</text>`;
    s+=`<path d="M0-10 2.6 0 0 1.6-2.6 0z" fill="#e9d9a6"/><path d="M0 12 2.6 0 0-1.6-2.6 0z" fill="#f3f1e7" fill-opacity=".28"/><circle r="1.5" fill="#151a0c" stroke="#e9d9a6" stroke-width=".6"/>`;
    if(mode===2)s+=`<g transform="rotate(${QIBLA})"><path d="M0-3 0-19" stroke="#e9d9a6" stroke-width="1" stroke-dasharray="1.2 1.6"/><circle cx="0" cy="-22" r="2" fill="#e9d9a6"/></g>`;
    if(mode===3)[[S.rise,"#f2c86a"],[S.set,"#e8875a"]].forEach(([a,c])=>s+=`<circle cx="${(Math.sin(a*R)*23).toFixed(2)}" cy="${(-Math.cos(a*R)*23).toFixed(2)}" r="2.2" fill="${c}"/>`);
    g.innerHTML=s;g.setAttribute("transform",`rotate(${north})`);
    el.querySelector(".mi").innerHTML=mode?`<svg viewBox="0 0 24 24">${IC[mode]}</svg>`:"";el.classList.toggle("act",mode>0);
    el.querySelector(".cmenu").innerHTML=[1,2,3].map(k=>`<button class="ci" role="menuitemradio" aria-checked="${mode===k}" data-m="${k}"><svg viewBox="0 0 24 24">${IC[k]}</svg><span>${lg.m[k]}</span></button>`).join("");
    el.setAttribute("role","img");el.setAttribute("aria-label",lg.N)}
  const set=m=>{mode=m;draw();opt.onMode&&opt.onMode(api)};
  const tog=v=>{open=v;el.classList.toggle("open",!!v)};
  el.removeAttribute("role");el.removeAttribute("tabindex");el.classList.add("still");
  const api={get mode(){return mode},QIBLA,SUN:S,setNorth(n){north=n;draw()},redraw:draw,labels:()=>L[opt.lang()],setMode:set,guides(){return[]}};
  draw();return api};
/* shared renderer: guides drawn on a 2D canvas around a centre point. safe = {l,r,t,b} keeps labels clear of panels */
function pill(ctx,x,y,lab,sub,col,font,icon){ctx.font=`600 15px ${font}`;const w1=ctx.measureText(lab).width;ctx.font=`400 12px ${font}`;const w2=sub?ctx.measureText(sub).width:0;const iw=icon?32:0;const bw=Math.max(w1,w2)+32+iw,bh=sub?52:38;
  ctx.save();ctx.shadowColor="#0009";ctx.shadowBlur=14;ctx.fillStyle="#12150af2";ctx.beginPath();ctx.roundRect(x-bw/2,y-bh/2,bw,bh,15);ctx.fill();ctx.restore();ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(x-bw/2,y-bh/2,bw,bh,15);ctx.stroke();
  const tx=x+iw/2;if(icon)icon(x-bw/2+22,y);ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=col;ctx.font=`600 15px ${font}`;ctx.fillText(lab,tx,sub?y-9:y);if(sub){ctx.fillStyle="#f3f1e7cc";ctx.font=`400 12px ${font}`;ctx.fillText(sub,tx,y+11)}}
/* a line with a dark casing so it reads on bright renders */
function cased(ctx,x0,y0,x1,y1,col,w,dash){ctx.setLineDash(dash||[]);ctx.lineCap="round";ctx.strokeStyle="#0b0d06b3";ctx.lineWidth=w+4;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash([])}
function kaaba(ctx,x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle="#0b0b0b";ctx.strokeStyle="#d9b862";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-7,-4);ctx.lineTo(0,-8);ctx.lineTo(7,-4);ctx.lineTo(7,5);ctx.lineTo(0,9);ctx.lineTo(-7,5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle="#d9b862";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-7,-1.5);ctx.lineTo(0,2.5);ctx.lineTo(7,-1.5);ctx.stroke();ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,9);ctx.moveTo(-7,-4);ctx.lineTo(0,0);ctx.lineTo(7,-4);ctx.strokeStyle="#d9b86266";ctx.stroke();ctx.restore()}
function rayEnd(cx,cy,dx,dy,W,H,sf){const m=sf;let tt=1e9;const c=[[(m.l+70-cx)/dx],[(W-m.r-70-cx)/dx],[(m.t+40-cy)/dy],[(H-m.b-40-cy)/dy]];c.forEach(([q])=>{if(q>0&&isFinite(q))tt=Math.min(tt,q)});return Math.max(60,tt)}
window.drawGuides=function(ctx,C,cx,cy,north,W,H,font,safe){const md=C.mode;if(!md)return;
  const sf=Object.assign({l:0,r:0,t:80,b:80},safe||{}),R0=Math.PI/180,lg=C.labels(),ar=/[؀-ۿ]/.test(lg.N);
  const GOLD="#e9d9a6",GOLD2="#c9b77c",INK="#f6f1e2";
  // keep the dial inside the free area
  const aw=W-sf.l-sf.r,ah=H-sf.t-sf.b,fl=.58;let r=Math.max(70,Math.min(aw*.30,ah*.42,260));r=Math.max(62,Math.min(r,cx-sf.l-34,W-sf.r-cx-34,(cy-sf.t-60)/fl,(H-sf.b-cy-50)/fl));
  cx=Math.max(sf.l+r+30,Math.min(W-sf.r-r-30,cx));cy=Math.max(sf.t+r*fl+60,Math.min(H-sf.b-r*fl-50,cy));
  const gp=(az,k=1)=>{const a=(az+north)*R0;return[cx+Math.sin(a)*r*k,cy-Math.cos(a)*r*k*fl]};
  ctx.save();
  // soft scrim so the guide reads on the bright render
  const sc=ctx.createRadialGradient(cx,cy,r*.2,cx,cy,Math.max(W,H)*.75);sc.addColorStop(0,"#0d100840");sc.addColorStop(.45,"#0d100866");sc.addColorStop(1,"#0d1008a6");ctx.fillStyle=sc;ctx.fillRect(0,0,W,H);
  // ground dial
  ctx.save();ctx.translate(cx,cy);ctx.scale(1,fl);
  const dg=ctx.createRadialGradient(0,0,0,0,0,r);dg.addColorStop(0,"#12150a10");dg.addColorStop(.85,"#12150a30");dg.addColorStop(1,"#12150a55");ctx.fillStyle=dg;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  ctx.lineWidth=1.2/1;ctx.strokeStyle=GOLD+"cc";ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();
  ctx.strokeStyle=GOLD+"55";ctx.beginPath();ctx.arc(0,0,r*.86,0,7);ctx.stroke();
  ctx.rotate(north*R0);
  for(let d=0;d<360;d+=5){const big=d%90===0,mid=d%45===0;const a=d*R0,r1=r*(big?.80:mid?.83:.84),r2=r*.86;ctx.strokeStyle=GOLD+(big?"ee":mid?"aa":"55");ctx.lineWidth=big?1.6:1;ctx.beginPath();ctx.moveTo(Math.sin(a)*r1,-Math.cos(a)*r1);ctx.lineTo(Math.sin(a)*r2,-Math.cos(a)*r2);ctx.stroke()}
  ctx.restore();
  const txt=(t,x,y,sz,col,w=500,al="center")=>{ctx.font=`${w} ${sz}px ${font}`;ctx.textAlign=al;ctx.textBaseline="middle";ctx.lineJoin="round";ctx.strokeStyle="#0b0d06d0";ctx.lineWidth=4;ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y)};
  const medal=(x,y,rad,draw)=>{ctx.save();ctx.shadowColor="#000a";ctx.shadowBlur=14;ctx.fillStyle="#151a0cf0";ctx.beginPath();ctx.arc(x,y,rad,0,7);ctx.fill();ctx.restore();ctx.strokeStyle=GOLD;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,rad,0,7);ctx.stroke();ctx.strokeStyle=GOLD+"44";ctx.beginPath();ctx.arc(x,y,rad+4,0,7);ctx.stroke();draw&&draw(x,y)};
  // cardinal letters on the dial
  const card=[[0,ar?"ش":"N"],[90,ar?"ق":"E"],[180,ar?"ج":"S"],[270,ar?"غ":"W"]];
  if(md===1){
    // north needle laid on the ground
    const n=gp(0,.74),s=gp(180,.74),e=gp(90,.07),w=gp(270,.07);
    ctx.fillStyle=GOLD;ctx.beginPath();ctx.moveTo(n[0],n[1]);ctx.lineTo(e[0],e[1]);ctx.lineTo(cx,cy);ctx.closePath();ctx.fill();ctx.fillStyle=GOLD2;ctx.beginPath();ctx.moveTo(n[0],n[1]);ctx.lineTo(w[0],w[1]);ctx.lineTo(cx,cy);ctx.closePath();ctx.fill();
    ctx.fillStyle="#f6f1e255";ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(e[0],e[1]);ctx.lineTo(w[0],w[1]);ctx.closePath();ctx.fill();
    card.forEach(([az,l])=>{const q=gp(az,1.16);const big=az===0;if(big)medal(q[0],q[1],17,()=>txt(l,q[0],q[1]+.5,15,GOLD,600));else txt(l,q[0],q[1],15,INK+"ee",600)});
    const nn=gp(0,1.16);txt(lg.N,nn[0],nn[1]+30,11.5,GOLD+"cc",500)}
  else card.forEach(([az,l])=>{const q=gp(az,1.12);txt(l,q[0],q[1],13,INK+"bb",600)});
  if(md===2){const a=C.QIBLA,e=gp(a,1),f=gp(a,1.32);
    // beam from the centre through the dial toward Makkah
    const g=ctx.createLinearGradient(cx,cy,f[0],f[1]);g.addColorStop(0,GOLD+"00");g.addColorStop(.35,GOLD+"cc");g.addColorStop(1,GOLD);
    ctx.strokeStyle=GOLD+"30";ctx.lineWidth=10;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(e[0],e[1]);ctx.stroke();
    ctx.strokeStyle=g;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(f[0],f[1]);ctx.stroke();
    // angle from north, on the ground
    ctx.save();ctx.translate(cx,cy);ctx.scale(1,fl);ctx.strokeStyle=GOLD+"bb";ctx.lineWidth=1.4;ctx.setLineDash([2,4]);ctx.beginPath();const a0=(north-90)*R0;ctx.arc(0,0,r*.38,a0,a0+a*R0);ctx.stroke();ctx.setLineDash([]);ctx.restore();
    const n0=gp(0,.5);ctx.strokeStyle=INK+"66";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(n0[0],n0[1]);ctx.stroke();
    // travelling light
    const ph=(performance.now()/2200)%1,q=[cx+(f[0]-cx)*ph,cy+(f[1]-cy)*ph];const lg2=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],10);lg2.addColorStop(0,"#fff6d6");lg2.addColorStop(1,"#fff6d600");ctx.fillStyle=lg2;ctx.beginPath();ctx.arc(q[0],q[1],10,0,7);ctx.fill();
    medal(f[0],f[1],22,(x,y)=>kaaba(ctx,x,y,1.05));
    const lab=[f[0],f[1]+40];txt(lg.q,lab[0],lab[1],14,GOLD,600);txt(Math.round(a)+"° · "+lg.mk,lab[0],lab[1]+18,11.5,INK+"bb",400)}
  if(md===3){const S=C.SUN,span=S.set-S.rise,peak=S.peak||55,ys=gp(180,1)[1],hmax=Math.max(60,ys-sf.t-24);
    const pts=[];for(let k=0;k<=72;k++){const u=k/72,g=gp(S.rise+span*u,1);pts.push([g[0],g[1]-Math.pow(Math.sin(Math.PI*u),.85)*hmax*Math.min(1,Math.sin(Math.max(30,peak)*R0)*1.25)])}
    // the arc of the day
    ctx.fillStyle="#f2c86a10";ctx.beginPath();ctx.moveTo(cx,cy);pts.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.closePath();ctx.fill();
    const gr=ctx.createLinearGradient(pts[0][0],0,pts[72][0],0);gr.addColorStop(0,"#f2c86a");gr.addColorStop(.5,"#fff2c4");gr.addColorStop(1,"#e8875a");
    ctx.strokeStyle="#0b0d0699";ctx.lineWidth=4;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.strokeStyle=gr;ctx.lineWidth=2;ctx.setLineDash([]);ctx.lineCap="round";ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.setLineDash([]);
    // the sun, east to west
    const u=(performance.now()/10000)%1,i=Math.round(u*72),p=pts[i],gq=gp(S.rise+span*u,1);
    ctx.strokeStyle="#fff2c455";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(gq[0],gq[1]);ctx.stroke();
    ctx.fillStyle="#fff2c4";ctx.beginPath();ctx.arc(gq[0],gq[1],2.5,0,7);ctx.fill();
    const sg=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],30);sg.addColorStop(0,"#fff8de");sg.addColorStop(.25,"#f6d27acc");sg.addColorStop(1,"#f6d27a00");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(p[0],p[1],30,0,7);ctx.fill();ctx.fillStyle="#fffaf0";ctx.beginPath();ctx.arc(p[0],p[1],6.5,0,7);ctx.fill();
    // rise and set markers on the dial
    [[S.rise,lg.rise,S.riseT+" "+lg.am,"#f2c86a"],[S.set,lg.set,S.setT+" "+lg.pm,"#e8875a"]].forEach(([az,l,t2,c])=>{const g=gp(az,1);ctx.fillStyle=c;ctx.beginPath();ctx.arc(g[0],g[1],4,0,7);ctx.fill();ctx.strokeStyle="#0b0d06";ctx.lineWidth=1.5;ctx.stroke();const o=gp(az,1.22);txt(l,o[0],o[1]+16,13,c,600);txt(t2,o[0],o[1]+33,11.5,INK+"bb",400)})}
  // centre jewel
  ctx.fillStyle="#151a0c";ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();ctx.strokeStyle=GOLD;ctx.lineWidth=1.4;ctx.stroke();
  ctx.restore()};
})();

/* haptics: Android vibrate API; iPhone (Safari 18+) via the native switch control tick. Touch devices only. */
(function(){const coarse=matchMedia("(pointer:coarse)").matches;let lab=null,last=0;
 function ios(){if(!lab){lab=document.createElement("label");lab.setAttribute("aria-hidden","true");lab.style.cssText="position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden";const i=document.createElement("input");i.type="checkbox";i.setAttribute("switch","");i.tabIndex=-1;lab.appendChild(i);lab.addEventListener("click",e=>e.stopPropagation());document.body.appendChild(lab)}lab.click()}
 const P={tick:6,tap:10,ok:[12,40,12],edge:18};
 window.hap=function(k){if(!coarse)return;const n=performance.now();if(n-last<(k==="tick"?32:60))return;last=n;try{if(navigator.vibrate){if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;navigator.vibrate(P[k]||P.tap);return}ios();if(k==="ok")setTimeout(ios,80)}catch(e){}};
 document.addEventListener("click",e=>{const t=e.target;if(t&&t.closest&&t.closest("button,.chip,[role=button],a.btn,a.cta,summary")&&!t.closest("[data-nohap]"))hap("tap")},true)})();
/* page description follows the chosen language (search engines + link previews) */
(function(){const P=((location.pathname.split("/").pop()||"index.html").replace(".html","")||"index");
 const D={index:{ar:"أنارا من شركة سمو العقارية: مجتمع متكامل في شرق الرياض على طريق الدمام. فلل شروق وضي وفجر، مخطط عام تفاعلي وجولات 360°.",en:"Anara by SUMOU: a complete community in east Riyadh on Dammam Road. Shurooq, Dhai and Fajr villas, an interactive masterplan and 360° tours."},
  location:{ar:"موقع أنارا من شركة سمو العقارية في شرق الرياض على طريق الدمام: المدارس والمستشفيات والمراكز التجارية والطرق القريبة، مع أوقات القيادة.",en:"Where Anara by SUMOU sits in east Riyadh on Dammam Road: nearby schools, hospitals, malls and main roads, with drive times."},
  masterplan:{ar:"المخطط العام التفاعلي لأنارا: اختر قطعتك، اطّلع على تفاصيلها وادخل الفيلا بجولة 360°.",en:"Anara's interactive masterplan: pick your plot, see its details and step inside the villa with a 360° tour."}}[P];if(!D)return;
 const set=()=>{const l=document.documentElement.lang==="en"?"en":"ar";let m=document.querySelector('meta[name="description"]');if(!m){m=document.createElement("meta");m.name="description";document.head.appendChild(m)}m.content=D[l];const o=document.querySelector('meta[property="og:description"]');if(o)o.content=D[l]};
 set();new MutationObserver(set).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})})();

/* keep full screen across pages: browsers always leave full screen when a page changes, so the next page
   asks for it again on the visitor's first tap or key (a browser only allows it after a tap) */
(function(){if(window.top!==window)return;const K="anaraFS",d=document,fe=()=>d.fullscreenElement||d.webkitFullscreenElement;let leaving=0;
 const ss=(v)=>{try{v==null?sessionStorage.removeItem(K):sessionStorage.setItem(K,v)}catch(e){}},gs=()=>{try{return sessionStorage.getItem(K)}catch(e){return null}};
 const bye=()=>{if(leaving)return;leaving=1;if(gs()==="1"||fe())ss("1:"+Date.now());else ss(null)};addEventListener("pagehide",bye);addEventListener("beforeunload",bye);
 const ch=()=>{if(leaving)return;ss(fe()?"1":null)};d.addEventListener("fullscreenchange",ch);d.addEventListener("webkitfullscreenchange",ch);
 const v=gs(),m=/^1:(\d+)$/.exec(v||"");if(v!=="1")ss(null);
 if(m&&Date.now()-(+m[1])<30000&&!fe()){const go=e=>{if(e&&e.target&&e.target.closest&&e.target.closest("a[href]"))return;off();const el=d.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq)try{const p=rq.call(el);p&&p.catch&&p.catch(()=>{})}catch(x){}},
  off=()=>{removeEventListener("pointerup",go,true);removeEventListener("keydown",go,true)};addEventListener("pointerup",go,true);addEventListener("keydown",go,true);setTimeout(off,30000)}})();
