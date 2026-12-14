/* Anara share sheet: native share on phones, branded sheet elsewhere (WhatsApp, X, LinkedIn, email, copy link) */
(function(){
const BASE=(()=>{try{return new URL(".",document.currentScript.src).href}catch(e){return ""}})();
const L={en:{t:"Share",copy:"Copy link",copied:"Link copied",wa:"WhatsApp",x:"X",li:"LinkedIn",mail:"Email",more:"More options",pdf:"Save PDF",saved:"Saved"},
         ar:{t:"مشاركة",copy:"نسخ الرابط",copied:"تم نسخ الرابط",wa:"واتساب",x:"إكس",li:"لينكدإن",mail:"البريد",more:"خيارات أخرى",pdf:"حفظ PDF",saved:"تم الحفظ"}};
const I={wa:'<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M8.6 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.3 0 .5.5.9 1.2 1.6 2.1 2.1.2.1.3.1.5 0l.7-.6c.2-.1.4-.2.6 0l1.5.8c.3.1.3.3.3.5 0 .7-.6 1.5-1.4 1.6-.9.1-2.6-.3-4.4-2-1.8-1.6-2.5-3.4-2.4-4.3 0-.6.3-1.1.6-1.5z" fill="currentColor" stroke="none"/>',
 x:'<path d="M4 4l16 16M20 4 4 20" />',li:'<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 pdf:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
 more:'<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>'};
const css=`#shs{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:#0a0c06b8;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .3s}
#shs.on{opacity:1;pointer-events:auto}
#shs,#shs *{box-sizing:border-box}
#shs .bx{width:min(420px,calc(100vw - 24px));flex:none;margin-bottom:max(12px,env(safe-area-inset-bottom));border-radius:24px;padding:18px;background:linear-gradient(160deg,#262b16,#151a0c 60%);box-shadow:0 30px 80px -20px #000,inset 0 0 0 1px #d3ccb33a,inset 0 1px 0 #e4dfd04d;transform:translateY(24px) scale(.98);transition:transform .45s cubic-bezier(.2,.9,.2,1);color:#f3f1e7;font-family:var(--f)}
@media (min-width:700px){#shs{align-items:center}}
#shs.on .bx{transform:none}
#shs .hd{display:flex;align-items:center;gap:10px;margin-bottom:14px}
#shs .hd b{flex:1;font-size:13px;font-weight:500;color:#f3f1e7a0;text-align:end;padding-inline-end:6px}
#shs .lk{display:flex;align-items:center;gap:10px;direction:ltr}#shs .lk .logo{width:46px;height:32px;--logo-star:#fff;--logo-word:#fff}#shs .lk i{width:1px;height:22px;background:#ffffff38}#shs .lk img{height:8px;width:auto}
#shs .hd .x{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:#ffffff12;border:0;color:inherit;cursor:pointer}
#shs .pv{display:flex;gap:12px;align-items:center;padding:10px;border-radius:16px;background:#d3ccb30f;box-shadow:inset 0 0 0 1px #d3ccb31f;margin-bottom:14px}
#shs .pv img{width:64px;height:48px;border-radius:10px;object-fit:cover;flex:none;background:#1a1f0e}
#shs .pv .tx{min-width:0}#shs .pv .tx b{display:block;font-size:13.5px;font-weight:500;line-height:1.3}#shs .pv .tx small{display:block;font-size:11.5px;color:#f3f1e780;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:start}
#shs .gr{display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:4px}
#shs .pv .fi{width:64px;height:48px;border-radius:10px;flex:none;display:grid;place-items:center;background:#d3ccb314;box-shadow:inset 0 0 0 1px #d3ccb32a}#shs .pv .fi svg{width:22px;height:22px;stroke:#e6dcb6;fill:none;stroke-width:1.6;stroke-linejoin:round}#shs .pv .fi em{font:600 9px var(--f,inherit);letter-spacing:.08em;color:#e6dcb6;font-style:normal;margin-top:-6px}
#shs .gr .pdf i{background:linear-gradient(180deg,#d9cfa633,#b3a67422);box-shadow:inset 0 0 0 1px #d9cfa666}
#shs .gr a,#shs .gr button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0;border-radius:14px;font-size:11.5px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:inherit;text-decoration:none;background:none;border:0;cursor:pointer;transition:background .2s;font-family:inherit}
#shs .gr a:hover,#shs .gr button:hover{background:#ffffff0f}
#shs .gr i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:#ffffff10;box-shadow:inset 0 0 0 1px #d3ccb32a}
#shs .gr .wa i{background:#1f3d2a;box-shadow:inset 0 0 0 1px #4fbf7a55}
#shs .gr svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#shs .cp{margin-top:14px;display:flex;align-items:center;gap:8px;height:46px;padding:0 6px 0 14px;border-radius:14px;background:#0f1208aa;box-shadow:inset 0 0 0 1px #d3ccb32a}
#shs .cp span{flex:1;font-size:12.5px;color:#f3f1e7b0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:left}
#shs .cp button{height:36px;padding:0 14px;border-radius:10px;border:0;cursor:pointer;font:600 12.5px var(--f);color:#12150a;background:linear-gradient(180deg,#d9cfa6,#b3a674);white-space:nowrap}
[dir=rtl] #shs .cp{padding:0 14px 0 6px}
@media (max-width:420px){#shs .bx{padding:16px 14px}#shs .gr i{width:40px;height:40px;border-radius:12px}#shs .gr a,#shs .gr button{font-size:10.5px}}`;
let el=null;
function lang(){return (document.documentElement.lang||"").slice(0,2)==="ar"?"ar":"en"}
function build(){const s=document.createElement("style");s.textContent=css;document.head.appendChild(s);el=document.createElement("div");el.id="shs";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");document.body.appendChild(el);
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest(".x"))close()});addEventListener("keydown",e=>{if(e.key==="Escape")close()})}
function close(){el&&el.classList.remove("on")}
async function copy(u,btn){const l=L[lang()];try{await navigator.clipboard.writeText(u)}catch(e){const t=document.createElement("textarea");t.value=u;document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(_){}t.remove()}if(btn){const o=btn.textContent;btn.textContent=l.copied;setTimeout(()=>btn.textContent=o,1600)}}
window.AnaraShare=function(o){const F=o.file||null,kb=F?(F.size>1048576?(F.size/1048576).toFixed(1)+" MB":Math.max(1,Math.round(F.size/1024))+" KB"):"";const fShare=!!(F&&navigator.canShare&&(()=>{try{return navigator.canShare({files:[F]})}catch(e){return false}})());
 const l=L[lang()],ar=lang()==="ar",url=o.url||location.href,brand=ar?"أنارا من شركة سمو العقارية":"Anara by Sumou",title=(o.title||document.title).replace(/\s*·\s*(Anara|أنارا)$/,"")+" · "+brand,text=(o.text||title)+"\n— "+brand;
 if(!el)build();const msg=encodeURIComponent(text+"\n"+url),u=encodeURIComponent(url),tt=encodeURIComponent(text);
 const it=[["wa",l.wa,`https://wa.me/?text=${msg}`],["x",l.x,`https://twitter.com/intent/tweet?text=${tt}&url=${u}`],["li",l.li,`https://www.linkedin.com/sharing/share-offsite/?url=${u}`],["mail",l.mail,`mailto:?subject=${encodeURIComponent(title)}&body=${msg}`]];
 if(F)it.splice(1,2);
 const nat=!!navigator.share;
 const lg=document.querySelector(".hdr .home .logo, svg.logo");const lock=`<span class="lk">${lg?lg.outerHTML:""}<i></i><img src="${BASE}img/by_sumou_white.png" alt="by SUMOU"></span>`;
 el.innerHTML=`<div class="bx"><div class="hd">${lock}<b>${l.t}</b><button class="x" aria-label="Close"><svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
 <div class="pv">${F?`<span class="fi"><svg viewBox="0 0 24 24">${I.file}</svg><em>PDF</em></span>`:`<img src="${BASE}img/sq_brand.jpg" alt="">`}<div class="tx"><b>${F?(o.title||F.name.replace(/\.pdf$/i,"")):title}</b><small>${F?"PDF · "+kb:url.replace(/^https?:\/\//,"")}</small></div></div>
 <div class="gr" style="--n:${it.length+(F?2:1)}">${F?`<button class="pdf"><i><svg viewBox="0 0 24 24">${I.pdf}</svg></i>${l.pdf}</button>`:""}${it.map(([k,n,h])=>`<a class="${k}" href="${h}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24">${I[k]}</svg></i>${n}</a>`).join("")}${(F?fShare:nat)?`<button class="mo"><i><svg viewBox="0 0 24 24">${I.more}</svg></i>${l.more}</button>`:`<button class="cpb"><i><svg viewBox="0 0 24 24">${I.copy}</svg></i>${l.copy}</button>`}</div>
 <div class="cp"><span>${url}</span><button>${l.copy}</button></div></div>`;
 el.querySelector(".cp button").onclick=e=>copy(url,e.currentTarget);const cb=el.querySelector(".cpb");if(cb)cb.onclick=()=>copy(url,el.querySelector(".cp button"));
 const mo=el.querySelector(".mo");if(mo)mo.onclick=async()=>{try{await navigator.share(F?{files:[F],title:F.name}:{title,text,url})}catch(e){}};
 const pb=el.querySelector(".pdf");if(pb&&F)pb.onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(F);a.download=F.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);const sp=pb.lastChild;const o0=sp.textContent;sp.textContent=l.saved;setTimeout(()=>sp.textContent=o0,1600)};
 requestAnimationFrame(()=>el.classList.add("on"))};
})();
