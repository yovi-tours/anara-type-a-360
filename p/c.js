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
  return{rise:a,set:360-a,riseT:f(noon-ha*4),setT:f(noon+ha*4)}}
const L={ar:{n:"ش",e:"ق",s:"ج",w:"غ",N:"الشمال",E:"الشرق",S:"الجنوب",W:"الغرب",m:["البوصلة","الاتجاهات","القبلة","الشمس اليوم"],next:["اضغط لإظهار الاتجاهات","اضغط لإظهار القبلة","اضغط لإظهار الشروق والغروب","اضغط للإخفاء"],rise:"الشروق",set:"الغروب",q:"القبلة",am:"ص",pm:"م"},
         en:{n:"N",e:"E",s:"S",w:"W",N:"North",E:"East",S:"South",W:"West",m:["Compass","Directions","Qibla","Today's sun"],next:["Tap to show directions","Tap to show the qibla","Tap for sunrise and sunset","Tap to hide"],rise:"Sunrise",set:"Sunset",q:"Qibla",am:"am",pm:"pm"}};
window.Compass=function(el,opt){
  let mode=0,north=0;const S=sun();
  el.classList.add("cmp");el.innerHTML=`<svg viewBox="-30 -30 60 60"><circle r="27" fill="#12150acc" stroke="#ffffff38"/><g class="rose"></g><g class="lt" style="font-family:var(--f)"></g><circle r="2.4" fill="#f3f1e7"/></svg><span class="tag glass dark"><b class="t1"></b><small class="t2"></small></span>`;
  el.setAttribute("role","button");el.tabIndex=0;
  function draw(){const lg=L[opt.lang()],g=el.querySelector(".rose");let s="",t="";
    for(let i=0;i<72;i++){const l=i%18===0?5:i%2?1.5:3;s+=`<line x1="0" y1="-25" x2="0" y2="${-25+l}" stroke="#ffffff${i%18?"40":"99"}" stroke-width="${i%18?.6:1}" transform="rotate(${i*5})"/>`}
    [["n",0],["e",90],["s",180],["w",270]].forEach(([k,a])=>{const r=(a+north)*R;t+=`<text x="${(Math.sin(r)*14.5).toFixed(2)}" y="${(-Math.cos(r)*14.5).toFixed(2)}" font-size="${k==="n"?8:6.4}" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${k==="n"?"#e4dfd0":"#f3f1e7b0"}">${lg[k]}</text>`});
    s+=`<path d="M0-21 3.4 0 0 2.5-3.4 0z" fill="${mode===1?"#e4dfd0":"#e4dfd0"}"/><path d="M0 21 3.4 0 0-2.5-3.4 0z" fill="#ffffff40"/>`;
    if(mode===2)s+=`<g transform="rotate(${QIBLA})"><path d="M0-23 0-6" stroke="#9fd08a" stroke-width="2"/><rect x="-3.2" y="-27.5" width="6.4" height="6.4" rx="1" fill="#12150a" stroke="#9fd08a" stroke-width=".9"/></g>`;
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
/* shared renderer: guide rays from a centre point on a 2D canvas (screen space) */
window.drawGuides=function(ctx,C,cx,cy,north,W,H,font){const G=C.guides();if(!G.length)return;const L=Math.hypot(W,H);ctx.save();
  G.forEach(g=>{const a=(g.az+north)*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a);
    ctx.strokeStyle=g.col;ctx.globalAlpha=.9;ctx.lineWidth=2;ctx.setLineDash(g.dash?[6,8]:[]);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+dx*L,cy+dy*L);ctx.stroke();ctx.setLineDash([]);
    // label where the ray meets a safe inner frame of the screen
    const m=90;let tt=1e9;[[(m-cx)/dx],[(W-m-cx)/dx],[(m+40-cy)/dy],[(H-m-cy)/dy]].forEach(([q])=>{if(q>0&&isFinite(q))tt=Math.min(tt,q)});tt=Math.min(tt,Math.min(W,H)*.42);
    const lx=cx+dx*tt,ly=cy+dy*tt;ctx.font=`600 13px ${font}`;const w1=ctx.measureText(g.label).width;ctx.font=`400 11.5px ${font}`;const w2=g.sub?ctx.measureText(g.sub).width:0;const bw=Math.max(w1,w2)+26,bh=g.sub?44:30;
    ctx.globalAlpha=1;ctx.fillStyle="#12150ae0";ctx.beginPath();ctx.roundRect(lx-bw/2,ly-bh/2,bw,bh,15);ctx.fill();ctx.strokeStyle=g.col+"99";ctx.lineWidth=1;ctx.stroke();
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=g.col;ctx.font=`600 13px ${font}`;ctx.fillText(g.label,lx,g.sub?ly-8:ly);if(g.sub){ctx.fillStyle="#f3f1e7b0";ctx.font=`400 11.5px ${font}`;ctx.fillText(g.sub,lx,ly+10)}});
  ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fillStyle="#f3f1e7";ctx.fill();ctx.restore()};
})();
