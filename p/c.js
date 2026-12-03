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
  let mode=0,north=0;const S=sun();
  el.classList.add("cmp");el.innerHTML=`<svg viewBox="-30 -30 60 60"><circle r="27" fill="#12150acc" stroke="#ffffff38"/><g class="rose"></g><g class="lt" style="font-family:var(--f)"></g><circle r="2.4" fill="#f3f1e7"/></svg><span class="tag glass dark"><b class="t1"></b><small class="t2"></small></span>`;
  el.setAttribute("role","button");el.tabIndex=0;
  function draw(){const lg=L[opt.lang()],g=el.querySelector(".rose");let s="",t="";
    for(let i=0;i<72;i++){const l=i%18===0?5:i%2?1.5:3;s+=`<line x1="0" y1="-25" x2="0" y2="${-25+l}" stroke="#ffffff${i%18?"40":"99"}" stroke-width="${i%18?.6:1}" transform="rotate(${i*5})"/>`}
    [["n",0],["e",90],["s",180],["w",270]].forEach(([k,a])=>{const r=(a+north)*R;t+=`<text x="${(Math.sin(r)*14.5).toFixed(2)}" y="${(-Math.cos(r)*14.5).toFixed(2)}" font-size="${k==="n"?8:6.4}" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${k==="n"?"#e4dfd0":"#f3f1e7b0"}">${lg[k]}</text>`});
    s+=`<path d="M0-21 3.4 0 0 2.5-3.4 0z" fill="${mode===1?"#e4dfd0":"#e4dfd0"}"/><path d="M0 21 3.4 0 0-2.5-3.4 0z" fill="#ffffff40"/>`;
    if(mode===2)s+=`<g transform="rotate(${QIBLA})"><path d="M0-21 0-6" stroke="#d9b862" stroke-width="2"/><rect x="-3.4" y="-28" width="6.8" height="6.8" rx=".8" fill="#0b0b0b" stroke="#d9b862" stroke-width=".9"/><path d="M-3.4-25.6h6.8" stroke="#d9b862" stroke-width="1"/></g>`;
    if(mode===3)[[S.rise,"#f0c46a"],[S.set,"#e0784a"]].forEach(([a,c])=>s+=`<circle cx="${(Math.sin(a*R)*22).toFixed(2)}" cy="${(-Math.cos(a*R)*22).toFixed(2)}" r="3.2" fill="${c}"/>`);
    g.innerHTML=s;g.setAttribute("transform",`rotate(${north})`);el.querySelector(".lt").innerHTML=t;
    el.querySelector(".t1").textContent=lg.m[mode];el.querySelector(".t2").textContent=lg.next[mode];el.setAttribute("aria-label",lg.m[mode]+". "+lg.next[mode])}
  const flash=()=>{el.classList.add("flash");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("flash"),1800)};
  const step=()=>{mode=(mode+1)%4;draw();flash();opt.onMode&&opt.onMode(api)};
  el.addEventListener("click",step);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();step()}});
  const api={get mode(){return mode},QIBLA,SUN:S,setNorth(n){north=n;draw()},redraw:draw,labels:()=>L[opt.lang()],
    /* guides for the page to draw: [{az,col,label,sub}] */
    guides(){const lg=L[opt.lang()];if(mode===1)return[[0,lg.N],[90,lg.E],[180,lg.S],[270,lg.W]].map(([az,l])=>({az,col:az?"#f3f1e7":"#e4dfd0",label:l,dash:!!az}));
      if(mode===2)return[{az:QIBLA,col:"#9fd08a",label:lg.q,sub:Math.round(QIBLA)+"°"}];
      if(mode===3)return[{az:S.rise,col:"#f0c46a",label:lg.rise,sub:S.riseT+" "+lg.am},{az:S.set,col:"#e0784a",label:lg.set,sub:S.setT+" "+lg.pm}];return[]}};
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
