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
window.drawGuides=function(ctx,C,cx,cy,north,W,H,font,safe){const md=C.mode;if(!md)return;const sf=Object.assign({l:0,r:0,t:80,b:80},safe||{});const pill0=pill;const pill_=(c2,x,y,...a)=>{x=Math.max(sf.l+80,Math.min(W-sf.r-80,x));y=Math.max(sf.t+26,Math.min(H-sf.b-26,y));pill0(c2,x,y,...a)};const L=Math.hypot(W,H),R=Math.PI/180;ctx.save();
  const lg=C.labels();
  if(md===1){[[0,lg.N],[90,lg.E],[180,lg.S],[270,lg.W]].forEach(([az,l],k)=>{const a=(az+north)*R,dx=Math.sin(a),dy=-Math.cos(a);const t=rayEnd(cx,cy,dx,dy,W,H,sf);
      cased(ctx,cx,cy,cx+dx*(t-24),cy+dy*(t-24),k?"#f3f1e7":"#f1d98a",k?2:3.2,k?[10,8]:null);
      // arrow head before the label
      const hx=cx+dx*(t-26),hy=cy+dy*(t-26);ctx.save();ctx.translate(hx,hy);ctx.rotate(a);ctx.fillStyle=k?"#f3f1e7":"#f1d98a";ctx.strokeStyle="#0b0d06b3";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(7,5);ctx.lineTo(-7,5);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
      pill_(ctx,cx+dx*t,cy+dy*t,l,null,k?"#f3f1e7":"#f1d98a",font)});
    // rose at the centre
    ctx.save();ctx.translate(cx,cy);ctx.rotate(north*R);ctx.fillStyle="#12150ad9";ctx.strokeStyle="#f1d98a";ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.fill();ctx.stroke();
    for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.fillStyle=i===3?"#f1d98a":"#f3f1e7aa";ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(5,0);ctx.lineTo(0,4);ctx.lineTo(-5,0);ctx.closePath();ctx.fill()}ctx.restore()}
  if(md===2){const a=(C.QIBLA+north)*R,dx=Math.sin(a),dy=-Math.cos(a),t=rayEnd(cx,cy,dx,dy,W,H,sf),ex=cx+dx*(t-30),ey=cy+dy*(t-30);
    ctx.lineCap="round";ctx.strokeStyle="#0b0d0699";ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ex,ey);ctx.stroke();
    ctx.strokeStyle="#d9b86255";ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ex,ey);ctx.stroke();
    const g=ctx.createLinearGradient(cx,cy,ex,ey);g.addColorStop(0,"#d9b862");g.addColorStop(1,"#fff0b0");ctx.strokeStyle=g;ctx.lineWidth=4.5;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ex,ey);ctx.stroke();
    // chevrons travelling toward Makkah
    const ph=(performance.now()/1400)%1,n=Math.max(4,Math.floor(t/90));for(let k=0;k<n;k++){const u=((ph+k/n)%1),q=u*(t-40);ctx.save();ctx.translate(cx+dx*q,cy+dy*q);ctx.rotate(a);ctx.globalAlpha=Math.min(1,u*4)*(1-u*.6);ctx.strokeStyle="#fff6cf";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,4);ctx.lineTo(0,-3);ctx.lineTo(7,4);ctx.stroke();ctx.restore()}ctx.globalAlpha=1;
    // angle from north, drawn at the centre
    const na=north*R-Math.PI/2;ctx.strokeStyle="#f1d98a";ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,46,na,na+C.QIBLA*R);ctx.stroke();cased(ctx,cx,cy,cx+Math.sin(north*R)*62,cy-Math.cos(north*R)*62,"#f3f1e7",1.6,[4,4]);
    pill_(ctx,cx+dx*t,cy+dy*t,lg.q,Math.round(C.QIBLA)+"° · "+lg.mk,"#f1d98a",font,(x,y)=>kaaba(ctx,x,y,1.3))}
  if(md===3){const S=C.SUN,aw=W-sf.l-sf.r,r=aw*.44,fl=.2,ccx=sf.l+aw/2,ccy=Math.min(H-sf.b-r*fl-60,cy+70);
    // the sun's path over the whole masterplan: rises on the eastern horizon, peaks to the south, sets in the west
    const gp=az=>{const a=(az+north)*R;return[ccx+Math.sin(a)*r,ccy-Math.cos(a)*r*fl]};
    const hmax=Math.max(120,ccy-sf.t-30)*Math.max(.8,Math.sin((S.peak||55)*R));
    ctx.strokeStyle="#f3f1e766";ctx.lineWidth=1.4;ctx.setLineDash([5,7]);ctx.beginPath();ctx.ellipse(ccx,ccy,r,r*fl,0,0,7);ctx.stroke();ctx.setLineDash([]);
    const span=S.set-S.rise,peak=S.peak||55,pts=[];for(let k=0;k<=80;k++){const u=k/80,az=S.rise+span*u,el=Math.sin(Math.PI*u);const g=gp(az);pts.push([g[0],g[1]-el*hmax,u])}
    const gr=ctx.createLinearGradient(pts[0][0],0,pts[80][0],0);gr.addColorStop(0,"#f0c46a");gr.addColorStop(.5,"#fff0b8");gr.addColorStop(1,"#e0784a");
    ctx.fillStyle="#f0c46a12";ctx.beginPath();const a0=gp(S.rise);ctx.moveTo(a0[0],a0[1]);pts.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.closePath();ctx.fill();
    ctx.lineCap="round";ctx.strokeStyle="#0b0d0699";ctx.lineWidth=8;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
    ctx.strokeStyle=gr;ctx.lineWidth=4;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
    // east and west on the ground
    [[S.rise,"#f0c46a"],[S.set,"#e0784a"]].forEach(([az,c])=>{const g=gp(az);ctx.fillStyle=c;ctx.beginPath();ctx.arc(g[0],g[1],6,0,7);ctx.fill();ctx.strokeStyle="#0b0d06b3";ctx.lineWidth=2;ctx.stroke()});
    // the sun travelling east to west (one day every 9 s) with its shadow line to the ground
    const u=(performance.now()/9000)%1,i=Math.round(u*80),p=pts[i];const gq=gp(S.rise+span*u);
    ctx.strokeStyle="#fff8de88";ctx.lineWidth=1.4;ctx.setLineDash([3,5]);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(gq[0],gq[1]);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle="#0b0d0666";ctx.beginPath();ctx.ellipse(gq[0],gq[1],10,4,0,0,7);ctx.fill();
    const sg=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],34);sg.addColorStop(0,"#fff6d0");sg.addColorStop(.3,"#f6cf6add");sg.addColorStop(1,"#f6cf6a00");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(p[0],p[1],34,0,7);ctx.fill();ctx.fillStyle="#fff8de";ctx.beginPath();ctx.arc(p[0],p[1],9,0,7);ctx.fill();
    const a=gp(S.rise),b=gp(S.set);pill_(ctx,a[0],a[1]+40,lg.rise+" · "+lg.E,S.riseT+" "+lg.am,"#f0c46a",font);pill_(ctx,b[0],b[1]+40,lg.set+" · "+lg.W,S.setT+" "+lg.pm,"#e0784a",font)}
  ctx.fillStyle="#f3f1e7";ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();ctx.strokeStyle="#12150a";ctx.lineWidth=2;ctx.stroke();ctx.restore()};
})();
