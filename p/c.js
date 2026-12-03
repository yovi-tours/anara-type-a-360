/* Compass: directions → qibla → sun → off. Shared by the location map and the masterplan. */
(function(){
const R=Math.PI/180,LAT=24.893,LON=46.884;
const brg=(a,b,c,d)=>{const y=Math.sin((d-b)*R)*Math.cos(c*R),x=Math.cos(a*R)*Math.sin(c*R)-Math.sin(a*R)*Math.cos(c*R)*Math.cos((d-b)*R);return(Math.atan2(y,x)/R+360)%360};
const QIBLA=brg(LAT,LON,21.4225,39.8262);
function sun(){const n=new Date(),d=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5),dec=23.44*Math.sin(R*360/365*(d-81));const a=Math.acos(Math.sin(dec*R)/Math.cos(LAT*R))/R;return{rise:a,set:360-a}}
const L={ar:{n:"ش",e:"ق",s:"ج",w:"غ",m:["الاتجاهات","القبلة","شروق الشمس وغروبها اليوم","الأدلة مخفية"],next:["اضغط للقبلة","اضغط للشمس","اضغط للإخفاء","اضغط للاتجاهات"],rise:"الشروق",set:"الغروب",q:"القبلة"},
         en:{n:"N",e:"E",s:"S",w:"W",m:["Directions","Qibla","Today's sunrise and sunset","Guides hidden"],next:["Tap for qibla","Tap for the sun","Tap to hide","Tap for directions"],rise:"Sunrise",set:"Sunset",q:"Qibla"}};
window.Compass=function(el,opt){
  let mode=0,north=0;const S=sun();
  el.classList.add("cmp");el.innerHTML=`<svg viewBox="-30 -30 60 60"><circle r="27" fill="#12150acc" stroke="#ffffff38"/><g class="rose"></g><g class="lt" style="font-family:var(--f)"></g><circle r="2.4" fill="#f3f1e7"/></svg><span class="tag glass dark"><b class="t1"></b><small class="t2"></small></span>`;
  el.setAttribute("role","button");el.tabIndex=0;
  function draw(){const lg=L[opt.lang()],g=el.querySelector(".rose");let s="";
    for(let i=0;i<72;i++){const a=i*5,l=i%18===0?5:i%2?1.5:3;s+=`<line x1="0" y1="${-25}" x2="0" y2="${-25+l}" stroke="#ffffff${i%18?"40":"99"}" stroke-width="${i%18?.6:1}" transform="rotate(${a})"/>`}
    let t="";[["n",0],["e",90],["s",180],["w",270]].forEach(([k,a])=>{const r=(a+north)*R;t+=`<text x="${(Math.sin(r)*14.5).toFixed(2)}" y="${(-Math.cos(r)*14.5).toFixed(2)}" font-size="${k==="n"?8:6.4}" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${k==="n"?"#e4dfd0":"#f3f1e7b0"}">${lg[k]}</text>`});
    if(mode===0)s+=`<path d="M0-21 3.4 0 0 2.5-3.4 0z" fill="#e4dfd0"/><path d="M0 21 3.4 0 0-2.5-3.4 0z" fill="#ffffff40"/>`;
    if(mode===1)s+=`<g transform="rotate(${QIBLA})"><path d="M0-22 3 -2 0 0 -3 -2z" fill="#9fd08a"/><rect x="-3.2" y="-27" width="6.4" height="6.4" rx="1" fill="#12150a" stroke="#d3ccb3" stroke-width=".8"/></g>`;
    if(mode===2)s+=`<path d="M0 0 L${Math.sin(S.rise*R)*21} ${-Math.cos(S.rise*R)*21}" stroke="#f0c46a" stroke-width="2.2" stroke-linecap="round"/><circle cx="${Math.sin(S.rise*R)*21}" cy="${-Math.cos(S.rise*R)*21}" r="3" fill="#f0c46a"/><path d="M0 0 L${Math.sin(S.set*R)*21} ${-Math.cos(S.set*R)*21}" stroke="#e0784a" stroke-width="2.2" stroke-linecap="round"/><circle cx="${Math.sin(S.set*R)*21}" cy="${-Math.cos(S.set*R)*21}" r="3" fill="#e0784a"/>`;
    g.innerHTML=s;g.setAttribute("transform",`rotate(${north})`);el.querySelector(".lt").innerHTML=t;
    el.querySelector(".t1").textContent=lg.m[mode];el.querySelector(".t2").textContent=lg.next[mode];el.setAttribute("aria-label",lg.m[mode]+". "+lg.next[mode])}
  const flash=()=>{el.classList.add("flash");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("flash"),1800)};
  const step=()=>{mode=(mode+1)%4;draw();flash();opt.onMode&&opt.onMode(api)};
  el.addEventListener("click",step);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();step()}});
  const api={get mode(){return mode},QIBLA,SUN:S,setNorth(n){north=n;draw()},redraw:draw,labels:()=>L[opt.lang()]};
  draw();return api};
})();
