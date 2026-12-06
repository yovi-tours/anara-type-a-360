/* First-visit guide: a short set of on-screen hints. Shown once per page per browser; replay with the "?" button or ?guide=1 */
(function(){
const PAGE=/masterplan/.test(location.pathname)?"mp":/location/.test(location.pathname)?"loc":"";
if(!PAGE)return;
const KEY="anara-guide-"+PAGE,Q=new URLSearchParams(location.search),FORCE=Q.get("guide")==="1";
const G={
 hand:'<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path class="gA" d="M10 20h44M10 20l6-5M10 20l6 5M54 20l-6-5M54 20l-6 5"/><circle class="gD" cx="32" cy="20" r="5" fill="currentColor" stroke="none"/></svg>',
 filt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
 srch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 tour:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="9" ry="4.5"/><path d="M12 3a9 9 0 0 1 0 18M12 3a9 9 0 0 0 0 18"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
};
const T={
 mp:[
  {g:"hand",en:["Move around the plan","Drag to move, pinch or scroll to zoom. Tap any plot to see its price, area and status."],ar:["تجوّل في المخطط","اسحب للتنقل، وقرّب بإصبعين أو بعجلة الفأرة. اضغط على أي قطعة لمعرفة سعرها ومساحتها وحالتها."]},
  {q:"#bar",g:"filt",en:["Narrow it down","Choose a district, availability or villa model. Filters adds price, area and facing."],ar:["اختصر البحث","اختر الحي أو الحالة أو نموذج الفيلا. ومن «الفلاتر» حدّد السعر والمساحة والواجهة."]},
  {q:"#sForm",g:"srch",en:["Know the plot number?","Type it here to go straight to that plot."],ar:["تعرف رقم القطعة؟","اكتبه هنا للانتقال إليها مباشرة."]},
  {q:"#flyB",g:"tour",en:["See it from the air","Open the 360° flyover to look around the whole community."],ar:["شاهده من الجو","افتح الجولة الجوية 360° لمشاهدة المجتمع كاملًا."]},
  {q:"#copB",g:"mic",en:["Ask the assistant","Tap and ask by voice or text, in Arabic or English: prices, the nearest mosque, the best plot for your family."],ar:["اسأل المساعد","اضغط واسأل بصوتك أو بالكتابة، بالعربية أو الإنجليزية: الأسعار، أقرب مسجد، أنسب قطعة لعائلتك."]}
 ],
 loc:[
  {g:"hand",en:["Explore the surroundings","Drag to move and zoom in. Tap any place to see how far it is from Anara."],ar:["استكشف المحيط","اسحب للتنقل وقرّب. اضغط على أي مكان لمعرفة بُعده عن أنارا."]},
  {q:"#lcats",g:"pin",en:["Pick what matters to you","Show schools, hospitals, shopping or leisure, one category at a time."],ar:["اختر ما يهمّك","اعرض المدارس أو المستشفيات أو التسوق أو الترفيه، كل فئة على حدة."]},
  {q:'.steps a[data-href="mp"]',g:"tour",en:["Next: the masterplan","Continue to choose your plot and see live prices and availability."],ar:["التالي: المخطط العام","انتقل لاختيار قطعتك ومعرفة الأسعار والتوفر."]}
 ]
};
const UI={en:{next:"Next",done:"Start exploring",skip:"Skip",help:"How to use"},ar:{next:"التالي",done:"ابدأ الاستكشاف",skip:"تخطٍّ",help:"طريقة الاستخدام"}};
const css=document.createElement("style");css.textContent=`
#gd{position:fixed;inset:0;z-index:300;opacity:0;transition:opacity .35s;touch-action:none}
#gd.on{opacity:1}
#gdH{position:fixed;border-radius:18px;box-shadow:0 0 0 200vmax #0f1208a8,0 0 0 1.5px #d3ccb3,0 0 0 7px #d3ccb32e;transition:left .55s var(--pop,ease),top .55s var(--pop,ease),width .55s var(--pop,ease),height .55s var(--pop,ease),border-radius .4s;pointer-events:none}
#gdH.none{box-shadow:0 0 0 200vmax #0f120894}
#gdH:not(.none):after{content:"";position:absolute;inset:-7px;border-radius:inherit;border:1.5px solid #d3ccb3;opacity:0;animation:gdP 1.9s ease-out infinite}
@keyframes gdP{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}
#gdC{position:fixed;width:min(340px,calc(100vw - 24px));padding:18px 18px 14px;border-radius:20px;color:var(--ink,#f3f1e7);background:linear-gradient(180deg,#262b16f2,#151a0cf5);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:inset 0 0 0 1px #f3f1e71f,0 30px 60px -24px #000;font-family:var(--f,system-ui);transition:left .55s var(--pop,ease),top .55s var(--pop,ease);text-align:start}
#gdC .in{transition:opacity .22s,transform .3s}#gdC.sw .in{opacity:0;transform:translateY(6px)}
#gdC .tp{display:flex;align-items:center;gap:12px;margin-bottom:10px}
#gdC .gi{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:#12150a;background:linear-gradient(180deg,#e2d8ae,#b3a674);box-shadow:inset 0 1px 0 #ffffff80}
#gdC .gi svg{width:24px;height:24px}#gdC .gi svg[viewBox="0 0 64 40"]{width:36px;height:24px}
#gdC .n{font-size:11px;letter-spacing:.14em;color:var(--gold-300,#d3ccb3);font-variant-numeric:tabular-nums;direction:ltr}
#gdC h4{margin:2px 0 0;font-size:17px;font-weight:600;line-height:1.3}
#gdC p{margin:0 0 14px;font-size:14px;line-height:1.6;color:var(--ink-2,#f3f1e7b8)}
#gdC .bt{display:flex;align-items:center;gap:10px}
#gdC .ds{display:flex;gap:5px;flex:1}#gdC .ds i{width:6px;height:6px;border-radius:50%;background:#f3f1e740;transition:width .35s,background .35s}#gdC .ds i.a{width:18px;border-radius:3px;background:#d3ccb3}
#gdC button{font:inherit;cursor:pointer;border:0;border-radius:12px;height:40px;padding:0 14px}
#gdS{background:none;color:var(--ink-3,#f3f1e780);font-size:13px}
#gdN{background:linear-gradient(180deg,#d9cfa6,#b3a674);color:#12150a;font-weight:600;font-size:14px;box-shadow:inset 0 1px 0 #ffffff80}
.gA{animation:gdA 2.2s ease-in-out infinite}.gD{animation:gdD 2.2s ease-in-out infinite;transform-origin:32px 20px}
@keyframes gdA{0%,100%{opacity:.35}50%{opacity:1}}@keyframes gdD{0%,100%{transform:translateX(-10px)}50%{transform:translateX(10px)}}
[dir=rtl] #gdC{letter-spacing:0}
#gdQ svg{width:16px;height:16px}
@media (prefers-reduced-motion:reduce){#gdH,#gdC{transition:none}#gdH:after,.gA,.gD{animation:none}}
@media print{#gd{display:none}}`;
document.head.appendChild(css);
let el,hole,card,i=0,steps=[],open=false;
const lang=()=>document.documentElement.lang==="en"?"en":"ar";
const vis=q=>{if(!q)return null;for(const e of document.querySelectorAll(q)){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.width>8&&r.height>8&&s.visibility!=="hidden"&&+s.opacity>.2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)return e}return null};
function place(){if(!open)return;const s=steps[i],t=s.q&&vis(s.q),W=innerWidth,H=innerHeight,cw=card.offsetWidth,ch=card.offsetHeight;
 if(!t){hole.className="none";Object.assign(hole.style,{left:W/2+"px",top:H/2+"px",width:"0px",height:"0px"});card.style.left=(W-cw)/2+"px";card.style.top=Math.max(12,(H-ch)/2)+"px";return}
 const r=t.getBoundingClientRect(),p=6,x=Math.max(4,r.left-p),y=Math.max(4,r.top-p),w=Math.min(W-4,r.right+p)-x,h=Math.min(H-4,r.bottom+p)-y;
 hole.className="";Object.assign(hole.style,{left:x+"px",top:y+"px",width:w+"px",height:h+"px",borderRadius:Math.min(parseFloat(getComputedStyle(t).borderRadius)||14,h/2)+p+"px"});
 let cy=y+h+16;if(cy+ch>H-12)cy=y-ch-16;if(cy<12)cy=Math.max(12,(H-ch)/2);
 card.style.left=Math.max(12,Math.min(W-cw-12,x+w/2-cw/2))+"px";card.style.top=cy+"px"}
function fill(){const s=steps[i],L=lang(),u=UI[L],last=i===steps.length-1;
 card.querySelector(".in").innerHTML=`<div class="tp"><span class="gi">${G[s.g]}</span><div><div class="n">${String(i+1).padStart(2,"0")} / ${String(steps.length).padStart(2,"0")}</div><h4>${s[L][0]}</h4></div></div><p>${s[L][1]}</p>`;
 card.querySelector(".ds").innerHTML=steps.map((_,k)=>`<i class="${k===i?"a":""}"></i>`).join("");
 const S=card.querySelector("#gdS"),N=card.querySelector("#gdN");S.textContent=u.skip;S.style.visibility=last?"hidden":"";N.textContent=last?u.done:u.next;card.dir=L==="ar"?"rtl":"ltr";place()}
function go(n){if(n>=steps.length)return end("done");i=n;card.classList.add("sw");setTimeout(()=>{fill();card.classList.remove("sw")},180);try{window.track&&track("guide_step",{page_name:PAGE,point:String(i+1)})}catch(e){}}
function end(how){if(!open)return;open=false;try{localStorage.setItem(KEY,"1")}catch(e){}el.classList.remove("on");setTimeout(()=>el.remove(),380);removeEventListener("resize",place);removeEventListener("keydown",key,true);try{window.track&&track("guide_"+how,{page_name:PAGE,point:String(i+1)})}catch(e){}}
function key(e){if(e.key==="Escape"){e.stopPropagation();end("skip")}else if(e.key==="Enter"||e.key==="ArrowRight"||e.key==="ArrowLeft"||e.key===" "){e.preventDefault();e.stopPropagation();go(i+1)}}
function start(){if(open)return;steps=T[PAGE].filter(s=>!s.q||vis(s.q)||s.q==="#flyB"&&document.querySelector(s.q)&&getComputedStyle(document.querySelector(s.q)).display!=="none");if(!steps.length)return;open=true;i=0;
 el=document.createElement("div");el.id="gd";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.innerHTML=`<div id="gdH" class="none"></div><div id="gdC"><div class="in"></div><div class="bt"><span class="ds"></span><button id="gdS" type="button"></button><button id="gdN" type="button"></button></div></div>`;
 document.body.appendChild(el);hole=el.querySelector("#gdH");card=el.querySelector("#gdC");
 el.addEventListener("click",e=>{e.stopPropagation();if(e.target.closest("#gdS"))end("skip");else if(e.target.closest("#gdN")||!e.target.closest("#gdC"))go(i+1)});
 ["pointerdown","wheel","touchmove"].forEach(v=>el.addEventListener(v,e=>e.stopPropagation(),{passive:true}));
 fill();requestAnimationFrame(()=>{place();el.classList.add("on")});addEventListener("resize",place);addEventListener("keydown",key,true);
 new MutationObserver(()=>open&&fill()).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 try{window.track&&track("guide_start",{page_name:PAGE})}catch(e){}}
window.__guide=start;
/* replay button beside the zoom controls */
function help(){const z=document.querySelector("#ctrl .zb")||document.querySelector(".zb");if(!z||document.getElementById("gdQ"))return;const b=document.createElement("button");b.className="ib";b.id="gdQ";b.type="button";const lab=()=>{b.setAttribute("aria-label",UI[lang()].help);b.title=UI[lang()].help};lab();
 b.innerHTML='<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.8.400-1.200 1-1.200 1.900M12 17h.01"/></svg>';b.addEventListener("click",e=>{e.stopPropagation();start()});z.appendChild(b);
 new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})}
function ready(){const b=document.getElementById("boot");if(!b)return true;const s=getComputedStyle(b);return s.display==="none"||s.visibility==="hidden"||+s.opacity<.05}
function boot(){help();let seen=0;try{seen=localStorage.getItem(KEY)}catch(e){}
 const deep=Q.has("plot")||Q.has("p")||Q.has("u")||Q.has("cmp")||Q.has("kiosk");
 if(!FORCE&&(seen||deep||navigator.webdriver))return;
 let n=0;const iv=setInterval(()=>{if(ready()||++n>80){clearInterval(iv);let k=0;const w=setInterval(()=>{if(PAGE!=="mp"||document.getElementById("flyB")&&document.getElementById("copB")||++k>12){clearInterval(w);setTimeout(()=>{if(!document.querySelector("#card.on,#modal.on,#cop.on"))start()},700)}},300)}},250)}
if(document.readyState==="complete")boot();else addEventListener("load",boot);
})();
