/* Anara exterior 360 viewer: rectilinear sphere view (no flat-pano stretching), gentle auto-rotate,
   amenity tags in the scene, strip to jump between points, branded, shareable. */
(function(){
const LINKS={"01": [["02", 0.9841, 0.585, 210], ["03", 0.1789, 0.585, 250], ["04", 0.1168, 0.585, 360], ["05", 0.0428, 0.585, 560], ["06", 0.0866, 0.585, 910], ["07", 0.0982, 0.585, 690], ["08", 0.1508, 0.585, 480], ["09", 0.1629, 0.585, 730], ["10", 0.2566, 0.585, 480]], "02": [["01", 0.9841, 0.585, 210], ["03", 0.8136, 0.585, 270], ["04", 0.7167, 0.585, 270], ["05", 0.5761, 0.585, 370], ["06", 0.6141, 0.585, 750], ["07", 0.6394, 0.585, 550], ["08", 0.7239, 0.585, 420], ["09", 0.71, 0.585, 660], ["10", 0.8191, 0.585, 550]], "03": [["01", 0.7206, 0.585, 250], ["02", 0.8552, 0.585, 270], ["04", 0.0579, 0.585, 160], ["05", 0.014, 0.585, 440], ["06", 0.0972, 0.585, 710], ["07", 0.0997, 0.585, 490], ["08", 0.1629, 0.585, 240], ["09", 0.1962, 0.585, 480], ["10", 0.3659, 0.585, 290]], "04": [["01", 0.1279, 0.585, 360], ["02", 0.2278, 0.585, 270], ["03", 0.0273, 0.585, 160], ["05", 0.4591, 0.585, 290], ["06", 0.5779, 0.585, 550], ["07", 0.5891, 0.585, 330], ["08", 0.7482, 0.585, 150], ["09", 0.7165, 0.585, 390], ["10", 0.9014, 0.585, 370]], "05": [["01", 0.5539, 0.585, 560], ["02", 0.5872, 0.585, 370], ["03", 0.4834, 0.585, 440], ["04", 0.4591, 0.585, 290], ["06", 0.1611, 0.585, 390], ["07", 0.2477, 0.585, 250], ["08", 0.3927, 0.585, 360], ["09", 0.315, 0.585, 500], ["10", 0.4265, 0.585, 650]], "06": [["01", 0.8171, 0.585, 910], ["02", 0.8447, 0.585, 750], ["03", 0.786, 0.585, 710], ["04", 0.7974, 0.585, 550], ["05", 0.8805, 0.585, 390], ["07", 0.7804, 0.585, 220], ["08", 0.7553, 0.585, 500], ["09", 0.6725, 0.585, 430], ["10", 0.7281, 0.585, 790]], "07": [["01", 0.4093, 0.585, 690], ["02", 0.4505, 0.585, 550], ["03", 0.3691, 0.585, 490], ["04", 0.3891, 0.585, 330], ["05", 0.5477, 0.585, 250], ["06", 0.861, 0.585, 220], ["08", 0.3163, 0.585, 280], ["09", 0.1732, 0.585, 290], ["10", 0.2893, 0.585, 590]], "08": [["01", 0.648, 0.585, 480], ["02", 0.7212, 0.585, 420], ["03", 0.6185, 0.585, 240], ["04", 0.7343, 0.585, 150], ["05", 0.8788, 0.585, 360], ["06", 0.022, 0.585, 500], ["07", 0.0024, 0.585, 280], ["09", 0.1837, 0.585, 250], ["10", 0.451, 0.585, 310]], "09": [["01", 0.1629, 0.585, 730], ["02", 0.21, 0.585, 660], ["03", 0.1546, 0.585, 480], ["04", 0.2054, 0.585, 390], ["05", 0.3039, 0.585, 500], ["06", 0.442, 0.585, 430], ["07", 0.362, 0.585, 290], ["08", 0.1865, 0.585, 250], ["10", 0.0536, 0.585, 420]], "10": [["01", 0.0677, 0.585, 480], ["02", 0.1302, 0.585, 550], ["03", 0.1354, 0.585, 290], ["04", 0.2014, 0.585, 370], ["05", 0.2265, 0.585, 650], ["06", 0.3086, 0.585, 790], ["07", 0.2893, 0.585, 590], ["08", 0.2649, 0.585, 310], ["09", 0.3647, 0.585, 420]]},OFF={"01": 86, "02": -94, "03": 101, "04": -90, "05": 90, "06": 169, "07": 18, "08": 85, "09": -94, "10": -162};
let mmT=null,tS=1;const MINI={"01": [0.4155, 0.9095], "02": [0.2833, 0.7332], "03": [0.5755, 0.6927], "04": [0.504, 0.5637], "05": [0.2945, 0.4179], "06": [0.4543, 0.1777], "07": [0.4933, 0.3126], "08": [0.625, 0.4916], "09": [0.7548, 0.3425], "10": [0.8774, 0.6688]};const TOPP={"02": [2448.2, 2706.6], "04": [3519.6, 2556.2], "06": [4563.8, 597.0], "07": [4232.1, 1419.7], "09": [5058.7, 2227.4], "01": [2473.9, 3563.9], "03": [3409.0, 3193.8], "05": [3224.8, 1434.2], "08": [4115.8, 2549.5], "10": [4391.1, 3777.7]};const AH=[0.29200076, 0.13041189, -747.16785223, -0.06647259, 0.09469251, 401.58784633, 5.696e-05, -7.254e-05, 1.0];
const PTS=[
 {id:"01",en:"Commercial strip",ar:"الشريط التجاري",sub:{en:"Shops · cafés · services",ar:"محلات · مقاهٍ · خدمات"},yaw:0.62,tags:[]},
 {id:"02",en:"Retail promenade",ar:"الممشى التجاري",sub:{en:"Retail · residences · landscape",ar:"تجاري · سكني · مساحات خضراء"},yaw:0.14,
  tags:[[.14,.53,"retail"],[.45,.52,"park"],[.77,.49,"mosque"],[.86,.55,"homes"]]},
 {id:"03",en:"Mosque plaza",ar:"ساحة المسجد",sub:{en:"Mosque · residences",ar:"مسجد · سكني"},yaw:0.87,tags:[]},
 {id:"04",en:"Wadi Walk",ar:"ممشى الوادي",sub:{en:"Landscape · residences",ar:"مساحات خضراء · سكني"},yaw:0.825,
  tags:[[.45,.57,"wadi"],[.07,.49,"mosque"],[.33,.52,"homes"],[.88,.54,"park"]]},
 {id:"05",en:"Park & mosque",ar:"الحديقة والمسجد",sub:{en:"Residences · mosque · park",ar:"سكني · مسجد · حديقة"},yaw:0.1,tags:[]},
 {id:"06",en:"Neighbourhood park",ar:"حديقة الحي",sub:{en:"Villas · park · play area",ar:"فلل · حديقة · ألعاب أطفال"},yaw:0.885,
  tags:[[.08,.58,"kids"],[.44,.55,"fajr"],[.665,.48,"mosque"],[.94,.56,"park"]]},
 {id:"07",en:"Green spine",ar:"الممر الأخضر",sub:{en:"Linear park · residences",ar:"حديقة طولية · سكني"},yaw:0.75,
  tags:[[.42,.56,"spine"],[.145,.5,"mosque"],[.81,.53,"homes"],[.05,.54,"homes"]]},
 {id:"08",en:"Central landscape",ar:"المنتزه المركزي",sub:{en:"Residences · central landscape",ar:"سكني · المنتزه المركزي"},yaw:.62,tags:[]},
 {id:"09",en:"School & courts",ar:"المدرسة والملاعب",sub:{en:"School · activity · residences",ar:"مدرسة · أنشطة · سكني"},yaw:0.512,
  tags:[[.52,.52,"school"],[.485,.59,"court"],[.33,.48,"mosque"],[.08,.54,"homes"]]},
 {id:"10",en:"Business hub & wadi",ar:"مركز الأعمال والوادي",sub:{en:"Landscape · business hub",ar:"مساحات خضراء · مركز الأعمال"},yaw:.42,tags:[]}];
const TG={retail:{en:"Retail centre",ar:"الوجهة التجارية"},park:{en:"Landscaped park",ar:"حديقة"},mosque:{en:"Mosque",ar:"المسجد"},homes:{en:"Villas",ar:"الفلل"},
 wadi:{en:"Wadi Walk",ar:"ممشى الوادي"},kids:{en:"Kids' play area",ar:"منطقة ألعاب الأطفال"},fajr:{en:"Fajr villas",ar:"فلل فجر"},spine:{en:"Green spine",ar:"الممر الأخضر"},
 school:{en:"School",ar:"المدرسة"},court:{en:"Sports courts",ar:"الملاعب"}};
const TI={retail:'<path d="M4 9h16l-1-4H5zM5 9v10h14V9M9 19v-5h6v5"/>',park:'<path d="M12 21v-6M7 15h10l-5-11z"/>',mosque:'<path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18M12 4V2M10 21v-4a2 2 0 0 1 4 0v4"/>',homes:'<path d="M3 11 12 4l9 7v9H3zM9 20v-6h6v6"/>',
 wadi:'<path d="M3 17c3-3 6 3 9 0s6 3 9 0M3 12c3-3 6 3 9 0s6 3 9 0"/>',kids:'<circle cx="12" cy="5" r="2"/><path d="M12 7v7M8 10h8M9 21l3-7 3 7"/>',fajr:'<path d="M3 11 12 4l9 7v9H3zM9 20v-6h6v6"/>',spine:'<path d="M12 21v-6M7 15h10l-5-11z"/>',
 school:'<path d="m3 9 9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5"/>',court:'<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M12 5v14M4 12h16"/>'};
const L={en:{t:"360° views",hint:"Drag to look around",close:"Close",share:"Share",of:"of"},ar:{t:"مشاهد 360°",hint:"اسحب للتجول",close:"إغلاق",share:"مشاركة",of:"من"}};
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
#pano .hs{position:absolute;left:0;top:0;width:0;height:0;background:none;border:0;padding:0;color:#fff;font:inherit;cursor:pointer;transition:opacity .35s}
#pano .hs .mk{position:absolute;left:0;top:0;width:var(--sz,18px);height:var(--sz,18px);transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#f6e7b0 0 22%,#12150a8c 25% 100%);box-shadow:0 0 0 1.5px #f1d98ae6,0 4px 14px -4px #000c;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:transform .35s cubic-bezier(.2,.9,.25,1.4),box-shadow .25s}
#pano .hs .mk::after{content:"";position:absolute;inset:-1.5px;border-radius:50%;border:1.5px solid #f1d98a;opacity:0;animation:hsb 3s ease-out infinite}
#pano .hs .st{position:absolute;left:-.5px;top:calc(var(--sz,18px)/2);width:1px;height:var(--gd,20px);background:linear-gradient(#f1d98acc,#f1d98a22);pointer-events:none}
#pano .hs .gd{position:absolute;left:-3px;top:calc(var(--sz,18px)/2 + var(--gd,20px) - 3px);width:6px;height:6px;border-radius:50%;border:1px solid #f1d98a;background:#f1d98a55;transform:scaleY(.45);pointer-events:none}
#pano .hs .lb{position:absolute;left:0;bottom:calc(var(--sz,18px)/2 + 8px);transform:translate(-50%,4px);font-size:12px;font-weight:500;padding:5px 10px;border-radius:9px;background:#12150ae6;box-shadow:0 0 0 1px #f1d98a33;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .3s cubic-bezier(.2,.9,.25,1.2)}
#pano .hs .lb small{color:#f1d98a;font-weight:400;margin-inline-start:6px}
#pano .hs:hover .lb,#pano .hs.fc .lb,#pano .hs:focus-visible .lb{opacity:1;transform:translate(-50%,0)}
#pano .hs:hover{z-index:2}#pano .hs:hover .mk,#pano .hs.fc .mk{transform:translate(-50%,-50%) scale(1.25);box-shadow:0 0 0 2px #f1d98a,0 0 18px 2px #f1d98a55}
@keyframes hsb{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(2.2)}}
#pano .mm{position:absolute;left:16px;bottom:14px;width:var(--mw,236px);aspect-ratio:1;z-index:3;isolation:isolate;padding:3px;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M100.0 50.0 L99.9 69.7 L99.6 76.0 L99.1 80.5 L98.4 84.0 L97.5 87.0 L96.4 89.5 L95.1 91.7 L93.5 93.5 L91.7 95.1 L89.5 96.4 L87.0 97.5 L84.0 98.4 L80.5 99.1 L76.0 99.6 L69.7 99.9 L50.0 100.0 L30.3 99.9 L24.0 99.6 L19.5 99.1 L16.0 98.4 L13.0 97.5 L10.5 96.4 L8.3 95.1 L6.5 93.5 L4.9 91.7 L3.6 89.5 L2.5 87.0 L1.6 84.0 L0.9 80.5 L0.4 76.0 L0.1 69.7 L0.0 50.0 L0.1 30.3 L0.4 24.0 L0.9 19.5 L1.6 16.0 L2.5 13.0 L3.6 10.5 L4.9 8.3 L6.5 6.5 L8.3 4.9 L10.5 3.6 L13.0 2.5 L16.0 1.6 L19.5 0.9 L24.0 0.4 L30.3 0.1 L50.0 0.0 L69.7 0.1 L76.0 0.4 L80.5 0.9 L84.0 1.6 L87.0 2.5 L89.5 3.6 L91.7 4.9 L93.5 6.5 L95.1 8.3 L96.4 10.5 L97.5 13.0 L98.4 16.0 L99.1 19.5 L99.6 24.0 L99.9 30.3Z'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M100.0 50.0 L99.9 69.7 L99.6 76.0 L99.1 80.5 L98.4 84.0 L97.5 87.0 L96.4 89.5 L95.1 91.7 L93.5 93.5 L91.7 95.1 L89.5 96.4 L87.0 97.5 L84.0 98.4 L80.5 99.1 L76.0 99.6 L69.7 99.9 L50.0 100.0 L30.3 99.9 L24.0 99.6 L19.5 99.1 L16.0 98.4 L13.0 97.5 L10.5 96.4 L8.3 95.1 L6.5 93.5 L4.9 91.7 L3.6 89.5 L2.5 87.0 L1.6 84.0 L0.9 80.5 L0.4 76.0 L0.1 69.7 L0.0 50.0 L0.1 30.3 L0.4 24.0 L0.9 19.5 L1.6 16.0 L2.5 13.0 L3.6 10.5 L4.9 8.3 L6.5 6.5 L8.3 4.9 L10.5 3.6 L13.0 2.5 L16.0 1.6 L19.5 0.9 L24.0 0.4 L30.3 0.1 L50.0 0.0 L69.7 0.1 L76.0 0.4 L80.5 0.9 L84.0 1.6 L87.0 2.5 L89.5 3.6 L91.7 4.9 L93.5 6.5 L95.1 8.3 L96.4 10.5 L97.5 13.0 L98.4 16.0 L99.1 19.5 L99.6 24.0 L99.9 30.3Z'/%3E%3C/svg%3E") center/100% 100% no-repeat;transition:width .55s cubic-bezier(.2,.9,.25,1.15)}
#pano .mm.s1{--mw:150px}#pano .mm.s2{--mw:236px}#pano .mm.s3{--mw:min(380px,42vh)}
#pano .mm .mv{position:relative;width:100%;height:100%;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M100.0 50.0 L99.9 69.7 L99.6 76.0 L99.1 80.5 L98.4 84.0 L97.5 87.0 L96.4 89.5 L95.1 91.7 L93.5 93.5 L91.7 95.1 L89.5 96.4 L87.0 97.5 L84.0 98.4 L80.5 99.1 L76.0 99.6 L69.7 99.9 L50.0 100.0 L30.3 99.9 L24.0 99.6 L19.5 99.1 L16.0 98.4 L13.0 97.5 L10.5 96.4 L8.3 95.1 L6.5 93.5 L4.9 91.7 L3.6 89.5 L2.5 87.0 L1.6 84.0 L0.9 80.5 L0.4 76.0 L0.1 69.7 L0.0 50.0 L0.1 30.3 L0.4 24.0 L0.9 19.5 L1.6 16.0 L2.5 13.0 L3.6 10.5 L4.9 8.3 L6.5 6.5 L8.3 4.9 L10.5 3.6 L13.0 2.5 L16.0 1.6 L19.5 0.9 L24.0 0.4 L30.3 0.1 L50.0 0.0 L69.7 0.1 L76.0 0.4 L80.5 0.9 L84.0 1.6 L87.0 2.5 L89.5 3.6 L91.7 4.9 L93.5 6.5 L95.1 8.3 L96.4 10.5 L97.5 13.0 L98.4 16.0 L99.1 19.5 L99.6 24.0 L99.9 30.3Z'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M100.0 50.0 L99.9 69.7 L99.6 76.0 L99.1 80.5 L98.4 84.0 L97.5 87.0 L96.4 89.5 L95.1 91.7 L93.5 93.5 L91.7 95.1 L89.5 96.4 L87.0 97.5 L84.0 98.4 L80.5 99.1 L76.0 99.6 L69.7 99.9 L50.0 100.0 L30.3 99.9 L24.0 99.6 L19.5 99.1 L16.0 98.4 L13.0 97.5 L10.5 96.4 L8.3 95.1 L6.5 93.5 L4.9 91.7 L3.6 89.5 L2.5 87.0 L1.6 84.0 L0.9 80.5 L0.4 76.0 L0.1 69.7 L0.0 50.0 L0.1 30.3 L0.4 24.0 L0.9 19.5 L1.6 16.0 L2.5 13.0 L3.6 10.5 L4.9 8.3 L6.5 6.5 L8.3 4.9 L10.5 3.6 L13.0 2.5 L16.0 1.6 L19.5 0.9 L24.0 0.4 L30.3 0.1 L50.0 0.0 L69.7 0.1 L76.0 0.4 L80.5 0.9 L84.0 1.6 L87.0 2.5 L89.5 3.6 L91.7 4.9 L93.5 6.5 L95.1 8.3 L96.4 10.5 L97.5 13.0 L98.4 16.0 L99.1 19.5 L99.6 24.0 L99.9 30.3Z'/%3E%3C/svg%3E") center/100% 100% no-repeat;overflow:hidden}
#pano .mm img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.96) brightness(.97)}
#pano .mm svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#pano .mm .rim{position:absolute;inset:0;pointer-events:none;z-index:2}
#pano .mm .pt{cursor:pointer}#pano .mm .pt .o{transition:r .25s cubic-bezier(.2,.9,.25,1.3),fill .2s}
#pano .mm .pt .ring{opacity:0;transition:opacity .2s,r .35s}
#pano .mm .pt.hv .o{r:8}#pano .mm .pt.hv .ring{opacity:1;r:13}#pano .mm .pt.on .ring{opacity:.5;r:12}
#pano .mm .lnk{stroke:#f1d98a;stroke-width:2;stroke-dasharray:5 6;fill:none;opacity:0;transition:opacity .25s}#pano .mm .lnk.on{opacity:.9}
#pano .mm .sz{position:absolute;top:12px;inset-inline-end:12px;z-index:3;display:flex;gap:2px;padding:3px;border-radius:10px;background:#0d0f08b3;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .25s}
#pano .mm:hover .sz,#pano .mm:focus-within .sz{opacity:1}
#pano .mm .sz button{width:22px;height:22px;border-radius:7px;display:grid;place-items:center;color:#d3ccb3;opacity:.6;transition:background .2s,opacity .2s}
#pano .mm .sz button:hover{opacity:1;background:#ffffff1a}#pano .mm .sz button[aria-pressed=true]{opacity:1;background:#f1d98a26;color:#f1d98a}
#pano .mm .sz i{display:block;border:1.6px solid currentColor;border-radius:3px}
#pano .mtip{position:absolute;z-index:4;width:max-content;pointer-events:none;display:flex;align-items:center;gap:8px;padding:5px 10px 5px 5px;border-radius:12px;background:#12150ae6;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 0 0 1px #f1d98a33,0 10px 24px -10px #000;opacity:0;transform:translate(-50%,calc(-100% - 14px)) scale(.94);transform-origin:50% 100%;transition:opacity .18s,transform .3s cubic-bezier(.2,.9,.25,1.2);white-space:nowrap}
#pano .mtip.on{opacity:1;transform:translate(-50%,calc(-100% - 14px))}
#pano .mtip img{width:46px;height:32px;border-radius:7px;object-fit:cover}
#pano .mtip b{display:block;font-weight:500;font-size:12.5px;color:#f4efe0}#pano .mtip small{display:block;font-size:10.5px;color:#f1d98a;letter-spacing:.02em}
@media (hover:none){#pano .mm .sz{opacity:1}#pano .mtip{pointer-events:auto}}
@media (max-width:760px){#pano .mm{left:auto;right:10px;bottom:auto;top:116px;padding:4px}#pano .mm.s1{--mw:104px}#pano .mm.s2{--mw:142px}#pano .mm.s3{--mw:min(230px,60vw)}#pano .mm .sz{top:7px;inset-inline-end:7px}#pano .mm .sz button{width:18px;height:18px}#pano .strip{display:none}}
#pano .strip{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:20px;z-index:3;max-width:calc(100% - 24px);overflow-x:auto;scrollbar-width:none}
#pano .strip button{flex:none;width:118px;border-radius:14px;overflow:hidden;position:relative;text-align:start;opacity:.72;transition:opacity .2s,box-shadow .2s}
#pano .strip button:hover{opacity:1}
#pano .strip button[aria-current=true]{opacity:1;box-shadow:0 0 0 2px #d9cfa6}
#pano .strip img{width:100%;height:58px;object-fit:cover;display:block}
#pano .strip span{position:absolute;inset:auto 0 0 0;padding:14px 8px 5px;font-size:11px;line-height:1.2;color:#fff;background:linear-gradient(#0000,#000c)}
#pano .strip{display:none!important}
#pano .hs{opacity:0!important;pointer-events:none!important}#pano .hs.act{opacity:1!important;pointer-events:auto!important}
#pano .tape{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(680px,calc(100vw - 560px));min-width:420px;height:86px;border-radius:22px;z-index:3;isolation:isolate}
#pano .tape .tk{position:absolute;left:14px;right:14px;top:10px;height:12px;-webkit-mask:linear-gradient(90deg,#0000,#000 18%,#000 82%,#0000);mask:linear-gradient(90deg,#0000,#000 18%,#000 82%,#0000);background-image:repeating-linear-gradient(90deg,#f3f1e766 0 1px,#0000 1px var(--t5,10px)),repeating-linear-gradient(90deg,#f3f1e7cc 0 1.5px,#0000 1.5px var(--t15,30px));background-size:100% 6px,100% 12px;background-repeat:repeat-x;background-position:var(--tx,0) 6px,var(--tx,0) 0}
#pano .tape .nt{position:absolute;left:50%;top:4px;width:0;height:0;border:6px solid transparent;border-top:7px solid #f1d98a;transform:translateX(-50%);filter:drop-shadow(0 0 4px #f1d98a)}
#pano .tape .nt::after{content:"";position:absolute;left:-.75px;top:0;width:1.5px;height:68px;background:linear-gradient(#f1d98a88,#f1d98a00)}
#pano .tape .its{position:absolute;inset:0}
#pano .tape .ti{position:absolute;left:0;top:28px;display:flex;flex-direction:column;align-items:center;gap:3px;transform:translateX(-50%);background:none;border:0;padding:0;color:#f4efe0;font:inherit;cursor:pointer;transition:top .3s,opacity .3s}
#pano .tape .ti .th{width:40px;height:40px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1.5px #f1d98a88,0 6px 14px -6px #000;transition:transform .3s cubic-bezier(.2,.9,.25,1.4),box-shadow .2s}
#pano .tape .ti img{width:100%;height:100%;object-fit:cover;display:block}
#pano .tape .ti .nm{position:absolute;top:46px;font-size:11px;font-weight:500;white-space:nowrap;line-height:1.1;opacity:0;transition:opacity .2s;text-shadow:0 1px 3px #000}
#pano .tape .ti .nm small{display:block;text-align:center;color:#f1d98a;font-weight:400;font-size:9.5px;margin-top:1px}
#pano .tape .ti.ahead .th,#pano .tape .ti:hover .th{transform:scale(1.14);box-shadow:0 0 0 2px #f1d98a,0 0 16px #f1d98a66}
#pano .tape .ti.ahead .nm,#pano .tape .ti:hover .nm{opacity:1}
#pano .tape .ti.up{top:-28px}#pano .tape .ti.up .nm{display:none}#pano .tape .ti.up:hover .nm{display:block;position:absolute;bottom:46px}
#pano .tape .ti.edge .th{width:28px;height:28px;border-radius:9px;opacity:.75}#pano .tape .ti.edge .nm{display:none}
#pano .tape .ti.edge::before{content:"";position:absolute;top:10px;width:0;height:0;border:5px solid transparent}
#pano .tape .ti.edge.l::before{left:-12px;border-right:6px solid #f1d98a}#pano .tape .ti.edge.r::before{right:-12px;border-left:6px solid #f1d98a}
#pano .tape .lbl{position:absolute;right:16px;top:6px;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#f3f1e780}[dir=rtl] #pano .tape .lbl{right:auto;left:16px}
@media (max-width:1100px){#pano .tape{width:calc(100vw - 300px);min-width:0}}
@media (max-width:760px){#pano .tape{width:calc(100vw - 20px);bottom:10px;height:78px;border-radius:18px}#pano .tape .ti .th{width:34px;height:34px;border-radius:10px}#pano .hint{bottom:100px!important}}
#pano .hs.act .lb{opacity:1;transform:translate(-50%,0)}
#pano .tape,#pano .mm,#pano .mtip,#pano .hs{display:none!important}
#pano .vb{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:grid;grid-template-columns:44px minmax(0,auto) 44px auto;align-items:center;gap:2px;width:max-content;padding:6px;border-radius:22px;z-index:4;isolation:isolate;max-width:calc(100vw - 20px)}
#pano .vb button{background:none;border:0;color:#f4efe0;font:inherit;cursor:pointer;display:grid;place-items:center;border-radius:16px;transition:background .2s,transform .2s}
@media (hover:hover){#pano .vb button:hover,#pano .vb .cu:hover{background:#ffffff14}}#pano .vb button,#pano .vb .cu{-webkit-tap-highlight-color:transparent}#pano .vb button:active{transform:scale(.95)}
#pano .vb .ar{width:44px;height:52px}#pano .vb .ar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
[dir=rtl] #pano .vb .ar svg{transform:scaleX(-1)}
#pano .vb .cu{display:flex;align-items:center;gap:10px;padding:4px 10px 4px 4px;min-width:0;overflow:hidden;cursor:pointer;height:52px;border-radius:16px}[dir=rtl] #pano .vb .cu{padding:4px 4px 4px 14px}
#pano .vb .cu img{width:56px;height:44px;border-radius:12px;object-fit:cover;flex:none;box-shadow:0 0 0 1.5px #f1d98a88}
#pano .vb .cu span{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1;overflow:hidden;text-align:start}
#pano .vb .cu small{font-size:10.5px;letter-spacing:.1em;color:#f1d98a;white-space:nowrap}
#pano .vb .cu b{font-weight:500;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px;display:block}
#pano .vb .mp{height:52px;padding:0 16px;display:flex!important;gap:8px;font-size:13px;border-inline-start:1px solid #ffffff1f;border-radius:0 16px 16px 0}[dir=rtl] #pano .vb .mp{border-radius:16px 0 0 16px}
#pano .vb .mp svg{width:19px;height:19px;fill:none;stroke:#f1d98a;stroke-width:1.7;stroke-linejoin:round}
#pano .ms{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:#07080599;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .3s}
#pano .ms.on{opacity:1;pointer-events:auto}
#pano .ms .pn{position:relative;width:min(94vw,110vh,860px);padding:14px;border-radius:28px;transform:scale(.96);transition:transform .4s cubic-bezier(.2,.9,.25,1.2)}#pano .ms.on .pn{transform:none}
#pano .ms .hd{display:flex;align-items:center;justify-content:space-between;padding:2px 4px 12px}
#pano .ms .hd b{font-weight:500;font-size:15px}#pano .ms .hd small{display:block;font-size:11.5px;color:#f3f1e799;margin-top:2px}
#pano .ms .cl{width:38px;height:38px;border-radius:12px;background:#ffffff12;border:0;color:#fff;display:grid;place-items:center;cursor:pointer}#pano .ms .cl svg{width:16px;height:16px;stroke:currentColor;stroke-width:2;fill:none}
#pano .ms .mapw{position:relative;aspect-ratio:1200/716;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 1px #ffffff1a}
#pano .ms .mapw img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.9) brightness(.82)}#pano .ms .ol{fill:#f1d98a14;stroke:#f1d98a;stroke-width:2.2;stroke-linejoin:round;filter:drop-shadow(0 0 6px #f1d98a99)}#pano .ms .mapw::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 60px 10px #0b0d07b3,inset 0 0 0 1px #e9d9a62e}
#pano .ms .mapw svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#pano .ms .vp{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;background:none;border:0;padding:0;font:inherit;color:#f4efe0;cursor:pointer}
#pano .ms .vp i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:10.5px;font-weight:600;background:#12150ae6;box-shadow:0 0 0 2px #f1d98a,0 6px 14px -4px #000;color:#f1d98a;flex:none;transition:transform .25s cubic-bezier(.2,.9,.25,1.4)}
#pano .ms .vp span{font-size:11px;font-weight:500;padding:3px 8px;border-radius:7px;background:#12150ae6;white-space:nowrap;position:absolute;left:50%;top:26px;transform:translateX(-50%) translateY(-3px);opacity:0;pointer-events:none;transition:opacity .2s,transform .25s}#pano .ms .vp.on span,#pano .ms .vp.hl span{opacity:1;transform:translateX(-50%)}#pano .ms .vp.hl i{transform:scale(1.25)}
@media (hover:hover){#pano .ms .vp:hover i{transform:scale(1.15)}#pano .ms .vp:hover span{opacity:1;transform:translateX(-50%)}}#pano .ms .vp,#pano .ms .tc{-webkit-tap-highlight-color:transparent}
#pano .ms .vp.on i{background:#f1d98a;color:#12150a;box-shadow:0 0 0 4px #f1d98a55,0 6px 14px -4px #000}
#pano .ms .vp.on span{background:#f1d98a;color:#12150a}
#pano .ms .vp.on::before{content:"";position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;border:2px solid #f1d98a;animation:hsb 2.4s ease-out infinite}
@media (max-width:760px){#pano .vb{bottom:12px;gap:2px;padding:5px}#pano .vb .ar{width:40px}#pano .vb .cu img{width:46px;height:38px}#pano .vb{grid-template-columns:40px minmax(0,1fr) 40px auto;width:calc(100vw - 20px)}#pano .vb .cu b{font-size:13px;max-width:none}#pano .vb .mp span{display:none}#pano .vb .mp{padding:0 14px}#pano .ms .pn{padding:10px;border-radius:24px}}
#pano .ms .th{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:12px 2px 2px;scroll-snap-type:x mandatory}#pano .ms .th::-webkit-scrollbar{display:none}
#pano .ms .tc{flex:none;width:112px;scroll-snap-align:start;background:none;border:0;padding:0;color:#f4efe0;font:inherit;text-align:start;cursor:pointer;opacity:.75;transition:opacity .2s}
#pano .ms .tc:hover,#pano .ms .tc.on{opacity:1}
#pano .ms .ol{display:none!important}
#pano .ms .cone{stroke:#f1d98a;stroke-opacity:.55;stroke-width:1.6;stroke-linejoin:round}
#pano .ms .msz{display:none}
@media (min-width:761px){
 #pano .ms{inset:auto;left:16px;bottom:16px;display:block;place-items:initial;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;opacity:1;pointer-events:none;z-index:4}
 #pano .ms .pn{pointer-events:auto;transform:none!important;padding:8px;border-radius:22px;width:var(--msw)}
 #pano .ms[data-s="1"]{--msw:300px}#pano .ms[data-s="2"]{--msw:min(560px,42vw)}
 #pano .ms .hd{position:absolute;top:14px;inset-inline-end:14px;z-index:3;padding:0}#pano .ms .hd>div:first-child{display:none}
 #pano .ms .pn{padding:6px!important;border-radius:26px!important}#pano .ms .mapw{border-radius:21px!important}
 #pano .ms .msz{opacity:0;transition:opacity .25s;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}#pano .ms .pn:hover .msz,#pano .ms .msz:focus-within{opacity:1}
 @media (hover:none){#pano .ms .msz{opacity:1}}
 #pano .ms .mapw img{filter:saturate(.85) brightness(.8)!important}
 #pano .ms .cl{display:none}
 #pano .ms .msz{display:flex;gap:2px;padding:3px;border-radius:10px;background:#0d0f08b3}
 #pano .ms .msz button{width:24px;height:24px;border-radius:7px;display:grid;place-items:center;color:#d3ccb3;opacity:.6;background:none;border:0;cursor:pointer}
 #pano .ms .msz button[aria-pressed=true]{opacity:1;background:#f1d98a26;color:#f1d98a}#pano .ms .msz i{display:block;border:1.6px solid currentColor;border-radius:3px}
 #pano .ms .mapw{border-radius:15px}#pano .ms .th{display:none}
 #pano .ms[data-s="1"] .vp span{display:none}
 #pano .vb .mp{display:none!important}#pano .vb{grid-template-columns:44px minmax(0,auto) 44px}
 #pano .vb{left:calc(50% + var(--msw0,0px))}#pano[data-ms="1"]{--msw0:150px}#pano[data-ms="2"]{--msw0:min(280px,21vw)}
}

#pano .ms .tc .im{position:relative;display:block;height:66px;border-radius:12px;overflow:hidden;box-shadow:inset 0 0 0 1px #ffffff1f}
#pano .ms .tc.on .im{box-shadow:0 0 0 2px #f1d98a}
#pano .ms .tc img{width:100%;height:100%;object-fit:cover;display:block}
#pano .ms .tc .im i{position:absolute;top:5px;inset-inline-start:5px;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:600;background:#12150ae6;color:#f1d98a;box-shadow:0 0 0 1.5px #f1d98a}
#pano .ms .tc.on .im i{background:#f1d98a;color:#12150a}
#pano .ms .tc b{display:block;font-size:11.5px;font-weight:500;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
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
 <div class="mm glass dark s2"><div class="mv"><img src="pano/mini2.webp" alt=""><svg viewBox="0 0 600 600"><defs><radialGradient id="pcg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f1d98a" stop-opacity=".85"/><stop offset="1" stop-color="#f1d98a" stop-opacity="0"/></radialGradient></defs><path class="cone" fill="url(#pcg)"/><path class="lnk"/><g class="pts"></g></svg></div><svg class="rim" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M100.0 50.0 L99.9 69.7 L99.6 76.0 L99.1 80.5 L98.4 84.0 L97.5 87.0 L96.4 89.5 L95.1 91.7 L93.5 93.5 L91.7 95.1 L89.5 96.4 L87.0 97.5 L84.0 98.4 L80.5 99.1 L76.0 99.6 L69.7 99.9 L50.0 100.0 L30.3 99.9 L24.0 99.6 L19.5 99.1 L16.0 98.4 L13.0 97.5 L10.5 96.4 L8.3 95.1 L6.5 93.5 L4.9 91.7 L3.6 89.5 L2.5 87.0 L1.6 84.0 L0.9 80.5 L0.4 76.0 L0.1 69.7 L0.0 50.0 L0.1 30.3 L0.4 24.0 L0.9 19.5 L1.6 16.0 L2.5 13.0 L3.6 10.5 L4.9 8.3 L6.5 6.5 L8.3 4.9 L10.5 3.6 L13.0 2.5 L16.0 1.6 L19.5 0.9 L24.0 0.4 L30.3 0.1 L50.0 0.0 L69.7 0.1 L76.0 0.4 L80.5 0.9 L84.0 1.6 L87.0 2.5 L89.5 3.6 L91.7 4.9 L93.5 6.5 L95.1 8.3 L96.4 10.5 L97.5 13.0 L98.4 16.0 L99.1 19.5 L99.6 24.0 L99.9 30.3Z" fill="none" stroke="#f1d98a" stroke-opacity=".28" stroke-width="1" vector-effect="non-scaling-stroke" transform="translate(3.2 3.2) scale(.936)"/></svg><div class="sz"><button data-s="1" aria-label="Small map"><i style="width:7px;height:7px"></i></button><button data-s="2" aria-label="Medium map"><i style="width:10px;height:10px"></i></button><button data-s="3" aria-label="Large map"><i style="width:13px;height:13px"></i></button></div></div><div class="mtip"><img alt=""><span><b></b><small></small></span></div><div class="hint glass dark"></div><div class="strip glass dark"></div><div class="vb glass dark"><button class="ar pv" aria-label="Previous viewpoint"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="cu"><img alt=""><span><small></small><b></b></span></div><button class="ar nx" aria-label="Next viewpoint"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button class="mp" aria-label="Map"><svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg><span></span></button></div><div class="ms"><div class="pn glass dark"><div class="hd"><div><b></b><small></small></div><button class="cl" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="mapw"><img src="pano/mini_aer.webp" alt=""><svg viewBox="0 0 1200 716"><path class="ol" d="M57.4 256.3 L49.8 270.0 L50.2 274.1 L60.5 283.6 L64.3 285.2 L80.0 283.8 L84.3 285.6 L89.5 297.0 L215.0 402.8 L219.7 413.1 L254.7 438.2 L614.5 308.9 L618.1 304.6 L616.9 293.1 L624.0 283.6 L618.6 273.3 L608.5 266.7 L594.4 263.4 L580.5 250.0 L526.1 217.4 L423.2 157.0 L409.3 156.1 L400.1 144.8 L384.2 137.6 L254.4 183.9 L245.2 192.9 L235.8 191.4 L229.8 193.0 L60.7 253.8 L57.4 256.3Z M371.4 519.4 L373.9 525.0 L404.0 548.9 L414.8 552.7 L421.2 568.4 L514.5 637.7 L529.6 640.5 L532.5 644.1 L534.8 653.9 L571.2 680.2 L575.1 681.4 L583.5 680.6 L602.3 673.3 L766.7 599.1 L771.4 595.4 L865.2 554.5 L873.0 549.4 L874.4 540.5 L877.2 536.8 L900.9 527.3 L906.6 522.8 L925.8 516.4 L934.1 511.0 L936.0 506.2 L934.4 502.5 L923.1 492.3 L880.8 466.9 L855.1 456.2 L820.5 445.9 L788.3 439.9 L764.9 438.7 L758.6 436.8 L642.2 438.2 L632.4 442.5 L616.8 439.4 L581.4 440.4 L575.0 442.4 L560.0 441.8 L519.5 449.0 L503.5 455.8 L492.3 457.7 L403.5 493.7 L382.0 500.7 L371.6 507.7 L371.4 519.4Z M531.8 84.3 L521.9 96.1 L523.3 103.4 L539.9 112.7 L549.8 113.8 L554.5 119.3 L562.1 123.5 L564.3 128.4 L563.3 132.9 L559.9 136.1 L530.7 146.2 L529.0 158.0 L532.7 164.4 L540.7 169.2 L547.9 171.0 L552.9 176.9 L568.7 186.6 L573.0 193.4 L589.1 203.0 L606.0 211.9 L620.1 213.0 L636.4 224.8 L645.9 226.8 L650.6 232.6 L663.2 239.9 L668.5 252.7 L678.7 258.3 L687.1 260.4 L691.8 266.1 L706.0 274.5 L728.8 267.8 L820.6 234.5 L826.0 230.6 L841.1 227.0 L915.4 200.1 L929.2 193.7 L934.9 187.8 L960.8 180.0 L964.2 173.7 L963.4 169.0 L953.9 157.6 L867.3 113.3 L859.9 111.9 L835.7 97.1 L714.7 35.1 L693.4 40.8 L672.6 33.4 L597.9 60.9 L584.5 61.5 L575.8 69.2 L531.8 84.3Z M743.3 327.3 L738.7 334.1 L740.3 346.2 L788.6 372.9 L810.1 365.7 L815.8 368.0 L819.2 375.0 L823.2 377.3 L881.0 380.3 L884.7 378.4 L888.5 372.2 L893.7 370.3 L909.5 377.8 L1004.0 340.7 L1020.1 331.8 L1037.5 328.1 L1117.2 295.7 L1124.3 288.1 L1132.0 287.0 L1152.3 279.5 L1154.9 276.2 L1155.2 271.0 L1144.6 256.7 L1049.5 209.0 L1031.5 215.0 L1022.8 223.9 L1008.9 223.8 L918.9 257.5 L912.7 262.6 L898.9 265.2 L840.8 287.3 L834.8 292.9 L810.0 303.1 L803.7 308.6 L799.1 309.0 L793.2 306.6 L786.2 307.4 L769.6 315.4 L751.2 320.4 L743.3 327.3Z"/><defs><radialGradient id="mcg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f1d98a" stop-opacity=".9"/><stop offset=".55" stop-color="#f1d98a" stop-opacity=".45"/><stop offset="1" stop-color="#f1d98a" stop-opacity="0"/></radialGradient></defs><path class="cone" fill="url(#mcg)"/></svg><div class="vps"></div></div><div class="th"></div></div></div><div class="tape glass dark"><div class="tk"></div><div class="its"></div><div class="nt"></div><span class="lbl"></span></div>`;document.body.appendChild(el);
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
  window.AnaraShare&&AnaraShare({url:u+"",title:(l==="ar"?"مشهد 360° · ":"360° view · ")+p[l],text:(l==="ar"?"تجوّل في ":"Look around ")+p[l],img:`pano/x${p.id}_s.webp`})};
 const MM=el.querySelector(".mm"),TIP=el.querySelector(".mtip");let mmH=-1;mmT=i=>mmTip(i);
 const mmGo=i=>{if(i===cur)return;const L=(LINKS[PTS[cur].id]||[]).find(x=>x[0]===PTS[i].id);mmTip(-1);if(L)fly(i,L[1],L[2])};
 function mmTip(i){mmH=i;MM.querySelectorAll(".pt").forEach(g=>g.classList.toggle("hv",+g.dataset.i===i));const ln=MM.querySelector(".lnk");if(i<0){TIP.classList.remove("on");ln.classList.remove("on");return}
  const q=PTS[i],l=(document.documentElement.lang||"en").startsWith("ar")?"ar":"en",me=i===cur;TIP.querySelector("img").src=`pano/x${q.id}_s.webp`;TIP.querySelector("b").textContent=q[l];
  const a=MINI[PTS[cur].id],b=MINI[q.id],lk=(LINKS[PTS[cur].id]||[]).find(x=>x[0]===q.id),dm=lk?lk[3]:0;
  TIP.querySelector("small").textContent=me?(l==="ar"?"أنت هنا":"You are here"):(matchMedia("(hover:none)").matches?(l==="ar"?"اضغط مرة أخرى للانتقال":"Tap again to fly"):(l==="ar"?"انقر للانتقال":"Click to fly"))+(me||!dm?"":` · ${dm} ${l==="ar"?"م":"m"}`);
  if(!me){ln.setAttribute("d",`M${a[0]*600} ${a[1]*600}L${b[0]*600} ${b[1]*600}`);ln.classList.add("on")}else ln.classList.remove("on");
  const r=MM.querySelector(`.pt[data-i="${i}"] .o`).getBoundingClientRect(),R=el.getBoundingClientRect();let x=r.left+r.width/2-R.left;const w=TIP.offsetWidth||170;x=Math.max(w/2+8,Math.min(R.width-w/2-8,x));TIP.style.left=x+"px";TIP.style.top=(r.top-R.top)+"px";TIP.classList.add("on")}
 MM.addEventListener("pointerover",e=>{if(e.pointerType==="touch")return;const g=e.target.closest(".pt");if(g)mmTip(+g.dataset.i)});
 MM.addEventListener("pointerout",e=>{if(e.pointerType==="touch")return;const g=e.target.closest(".pt");if(g&&!(e.relatedTarget&&g.contains(e.relatedTarget)))mmTip(-1)});
 MM.addEventListener("click",e=>{const z=e.target.closest(".sz button");if(z){mmSize(+z.dataset.s);return}const g=e.target.closest(".pt");if(!g){mmTip(-1);return}const i=+g.dataset.i;
  if(matchMedia("(hover:none)").matches&&mmH!==i){mmTip(i);return}mmGo(i)});
 TIP.addEventListener("click",()=>{if(mmH>=0)mmGo(mmH)});
 function mmSize(n){MM.classList.remove("s1","s2","s3");MM.classList.add("s"+n);MM.querySelectorAll(".sz button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.s===n));try{localStorage.setItem("anaraMM",n)}catch(_){}mmTip(-1)}
 {let n=2;try{n=+localStorage.getItem("anaraMM")||2}catch(_){}mmSize(n)}
 const vgo=i=>{i=(i+PTS.length)%PTS.length;if(i===cur)return;const L=(LINKS[PTS[cur].id]||[]).find(x=>x[0]===PTS[i].id);if(L)fly(i,L[1],L[2]);else go(i,lon-OFF[PTS[cur].id]+OFF[PTS[i].id])};
 const MS=el.querySelector(".ms");const msOpen=o=>{MS.classList.toggle("on",o);idle=performance.now();auto=0};
 /* desktop/laptop: the viewpoint map docks in the bottom corner like the interior tour's mini map, in two sizes */
 const DK=()=>innerWidth>760;{const hd=MS.querySelector(".hd");const sz=document.createElement("div");sz.className="msz";sz.innerHTML='<button data-s="1" aria-label="Small map"><i style="width:9px;height:9px"></i></button><button data-s="2" aria-label="Large map"><i style="width:13px;height:13px"></i></button>';hd.insertBefore(sz,hd.querySelector(".cl"));
  const setS=n=>{MS.dataset.s=n;el.dataset.ms=n;sz.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s==n));try{localStorage.setItem("anara-flymap",n)}catch(e){}};
  let s0="1";try{s0=localStorage.getItem("anara-flymap")||"1"}catch(e){}setS(s0);sz.addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(b){e.stopPropagation();setS(b.dataset.s);window.hap&&hap("tick")}})}
 const msOpen0=msOpen;
 el.querySelector(".vb .pv").onclick=()=>vgo(cur-1);el.querySelector(".vb .nx").onclick=()=>vgo(cur+1);el.querySelector(".vb .mp").onclick=()=>msOpen(1);el.querySelector(".vb .cu").onclick=()=>msOpen(1);
 MS.querySelector(".cl").onclick=()=>msOpen(0);MS.addEventListener("click",e=>{if(DK()){const b=e.target.closest(".vp,.tc");if(b)vgo(+b.dataset.i);return}if(e.target===MS)msOpen(0);const b=e.target.closest(".vp,.tc");if(b){msOpen(0);setTimeout(()=>vgo(+b.dataset.i),250)}});
 MS.addEventListener("pointerdown",e=>e.stopPropagation());MS.addEventListener("pointerover",e=>{const c=e.target.closest(".tc");MS.querySelectorAll(".vp").forEach(v=>v.classList.toggle("hl",!!c&&v.dataset.i===c.dataset.i))});el.querySelector(".vb").addEventListener("pointerdown",e=>e.stopPropagation());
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
async function fly(i,u,v){if(flying||i===cur)return;flying=1;window.hap&&hap("ok");window.track&&track("flyover_point",{point:PTS[i].id});auto=0;rs=0;const from=PTS[cur].id,to=PTS[i].id;const pre=texFor(i);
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
 await go(i,lon+d,1);flying=0;
 {const a0=lon,tgt=PTS[i].yaw*360;let dd=((tgt-a0)%360+540)%360-180;const t0=performance.now(),D=1400;await new Promise(r=>{const st=()=>{const e=Math.min(1,(performance.now()-t0)/D),k=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;lon=a0+dd*k;e<1?requestAnimationFrame(st):r()};requestAnimationFrame(st)})}
 idle=performance.now()}
async function go(i,head,quiet){if(i===cur)return;const f=el.querySelector(".fade");if(!quiet)f.classList.add("on");const t=await texFor(i);if(!quiet)await new Promise(r=>setTimeout(r,cur<0?0:300));
 cur=i;const p=PTS[i],l=lang();M.material.map=t;M.material.needsUpdate=true;lon=head!=null?head:p.yaw*360;lat=-3;auto=0;rs=0;idle=performance.now();if(head==null){fov=innerWidth<760?78:70}
 el.querySelector(".ttl b").textContent=p[l];el.querySelector(".ttl small").textContent=p.sub[l];
 const tg=el.querySelector(".tags");tg.innerHTML="";el.querySelector(".tape .its").innerHTML="";el.querySelector(".tape .lbl").textContent=lang()==="ar"?"نقاط المشاهدة":"Viewpoints";const ls=(LINKS[p.id]||[]).map(x=>x.slice()).sort((a,b)=>a[1]-b[1]);
 
 tags=ls.map(([o,u,v,dist])=>{const q=PTS.find(x=>x.id===o);const d=document.createElement("button");d.className="hs";d.innerHTML=`<span class="st"></span><span class="gd"></span><span class="mk"></span><span class="lb">${q[l]}<small>${dist} ${l==="ar"?"م":"m"}</small></span>`;d.setAttribute("aria-label",q[l]);d.style.setProperty("--sz",Math.round(Math.max(14,Math.min(26,26-(dist-200)/50)))+"px");
  d.onclick=e=>{e.stopPropagation();fly(PTS.indexOf(q),u,v)};tg.appendChild(d);const t=document.createElement("button");t.className="ti";t.innerHTML=`<span class="th"><img src="pano/x${q.id}_s.webp" alt=""></span><span class="nm">${q[l]}<small>${dist} ${l==="ar"?"م":"m"}</small></span>`;t.onclick=e=>{e.stopPropagation();fly(PTS.indexOf(q),u,v)};t.onpointerenter=()=>{d._hv=1};t.onpointerleave=()=>{d._hv=0};el.querySelector(".tape .its").appendChild(t);d._t=t;d._u=u;const ph=u*2*Math.PI,th=.5*Math.PI;return{d,dist,v:new THREE.Vector3(Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th)).multiplyScalar(400)}});
 {const g=el.querySelector('.mm .pts');g.innerHTML=PTS.map((q,k)=>{const m=MINI[q.id];const on=k===i;return `<g class="pt${on?' on':''}" data-i="${k}" transform="translate(${m[0]*600} ${m[1]*600})"><circle class="ring" r="12" fill="none" stroke="#f1d98a" stroke-width="1.5"/><circle r="22" fill="transparent"/><circle class="o" r="${on?7.5:6}" fill="${on?'#f1d98a':'#12150ae6'}" stroke="#f1d98a" stroke-width="1.4"/>${on?'':'<circle r="2.5" fill="#f1d98a" pointer-events="none"/>'}</g>`}).join('')}mmT&&mmT(-1);
 el.querySelector(".strip").innerHTML=PTS.map((q,k)=>`<button data-i="${k}" aria-current="${k===i}"><img src="pano/x${q.id}_s.webp" alt=""><span>${q[l]}</span></button>`).join("");
 {const L2=lang();const V=el.querySelector(".vb");V.querySelector(".cu img").src=`pano/x${p.id}_s.webp`;V.querySelector(".cu small").textContent=(L2==="ar"?`نقطة المشاهدة ${+p.id}`:`VIEWPOINT ${+p.id}`);V.querySelector(".cu b").textContent=p[L2];V.querySelector(".mp span").textContent=L2==="ar"?"الخريطة":"Map";
  const M=el.querySelector(".ms");M.querySelector(".hd b").textContent=L2==="ar"?"نقاط المشاهدة":"Viewpoints";M.querySelector(".hd small").textContent=L2==="ar"?"اختر نقطة للانتقال إليها":"Tap a viewpoint to fly there";
  M.querySelector(".vps").innerHTML=PTS.map((q,k)=>{const m=MINI[q.id];return `<button class="vp${k===i?" on":""}" data-i="${k}" style="left:${m[0]*100}%;top:${m[1]*100}%"><i>${+q.id}</i><span>${q[L2]}</span></button>`}).join("");M.querySelector(".th").innerHTML=PTS.map((q,k)=>`<button class="tc${k===i?" on":""}" data-i="${k}"><span class="im"><img src="pano/x${q.id}_s.webp" alt="" loading="lazy"><i>${+q.id}</i></span><b>${q[L2]}</b></button>`).join("");setTimeout(()=>{const o=M.querySelector(".tc.on");o&&o.scrollIntoView({inline:"center",block:"nearest"})},50)}
 try{const u=new URL(location.href);u.searchParams.set("p360",p.id);history.replaceState(null,"",u)}catch(e){}
 setTimeout(()=>f.classList.remove("on"),60);for(let k=1;k<=2;k++)texFor((i+k)%PTS.length)}
function loop(t){requestAnimationFrame(loop);if(!el||!el.classList.contains("on"))return;const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(!auto&&!flying&&performance.now()-idle>3500)auto=1;if(auto&&!flying){rs=Math.min(1,rs+dt/3);const r=rs*rs*(3-2*rs);lon-=dt*1.2*r;lat+=(-3-lat)*.015}else rs=0;
 const ph=(lon)*Math.PI/180,th=lat*Math.PI/180;C.fov=vfov();C.updateProjectionMatrix();const tt=Math.PI/2-th;C.lookAt(Math.cos(ph)*Math.sin(tt),Math.cos(tt),Math.sin(ph)*Math.sin(tt));R.render(S,C);
 {const id=PTS[cur]&&PTS[cur].id;if(id){const m=MINI[id],cx=m[0]*600,cy=m[1]*600,b=(lon-OFF[id])*Math.PI/180,hf=Math.min(1.2,vfov()*Math.max(1,innerWidth/innerHeight)*Math.PI/360),r=120;const p=a=>`${(cx+Math.cos(a)*r).toFixed(1)} ${(cy+Math.sin(a)*r).toFixed(1)}`;{const tp=TOPP[id],pj=(x,y)=>{const w=AH[6]*x+AH[7]*y+AH[8];return[(AH[0]*x+AH[1]*y+AH[2])/w,(AH[3]*x+AH[4]*y+AH[5])/w]};const o=pj(tp[0],tp[1]),R=900,pts=[];for(let k=0;k<=12;k++){const a2=b-hf+2*hf*k/12;pts.push(pj(tp[0]+Math.cos(a2)*R,tp[1]+Math.sin(a2)*R))}
  const G2=el.querySelector('#mcg');G2.setAttribute('cx',o[0]);G2.setAttribute('cy',o[1]);G2.setAttribute('r',Math.max(...pts.map(q=>Math.hypot(q[0]-o[0],q[1]-o[1]))));el.querySelector('.ms .cone').setAttribute('d','M'+o[0].toFixed(1)+' '+o[1].toFixed(1)+pts.map(q=>' L'+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('')+'Z')}{const G=el.querySelector('#pcg');G.setAttribute('cx',cx);G.setAttribute('cy',cy);G.setAttribute('r',r)}el.querySelector('.mm .cone').setAttribute('d',`M${cx} ${cy} L${p(b-hf)} A${r} ${r} 0 0 1 ${p(b+hf)} Z`)}}
 const w=innerWidth,h=innerHeight;let best=null;tags.forEach(o=>{const q=o.v.clone().project(C);const vis=q.z<1&&q.x>-1.1&&q.x<1.1&&q.y>-1&&q.y<1;o.d.style.opacity=vis&&!flying?1:0;o.d.style.pointerEvents=vis&&!flying?'auto':'none';if(!vis)return;
  const x=(q.x+1)/2*w,y=(1-q.y)/2*h,gd=Math.max(8,Math.min(70,Math.atan(12/o.dist)*180/Math.PI*h/C.fov));o.d.style.setProperty("--gd",gd.toFixed(1)+"px");o.d.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;const c=Math.abs(x-w/2);if(c<w*.16&&(!best||c<best.c))best={o,c}});
  tags.forEach(o=>{o.d.classList.toggle("fc",!!best&&best.o===o&&!flying);o.d.classList.toggle("act",!flying&&(o.d._hv||(!!best&&best.o===o)))});
  {const T=el.querySelector(".tape"),tw=T.clientWidth,k=(tw-28)/200;const it=[];tags.forEach(o=>{const c=o.v.clone().applyMatrix4(C.matrixWorldInverse);const a=Math.atan2(c.x,-c.z)*180/Math.PI;it.push({o,a})});
   if(it.length){const r=it[0];const d=((r.o.d._u*360-lon)%360+540)%360-180;if(Math.abs(d)>3)tS=Math.sign(r.a/d)}
   const tx=(-lon*tS)*k;T.style.setProperty("--tx",tx.toFixed(1)+"px");T.style.setProperty("--t5",(5*k).toFixed(2)+"px");T.style.setProperty("--t15",(15*k).toFixed(2)+"px");
   it.sort((a,b)=>a.a-b.a);let px=-1e9,eL=0,eR=0;it.filter(z=>z.a>92).reverse().forEach((z,j)=>z.rj=j);it.forEach(({o,a})=>{const t=o.d._t;const ed=Math.abs(a)>92;let x=tw/2+Math.max(-92,Math.min(92,a))*k;t.classList.toggle("edge",ed);t.classList.toggle("l",a<-92);t.classList.toggle("r",a>92);
    if(a<-92){x=14+16+eL*30;eL++}else if(a>92){x=tw-30-eR*30;eR++}if(!ed&&x-px<54)x=px+54;if(!ed||a<-92)px=x;t.style.left=x.toFixed(1)+"px";t.classList.toggle("ahead",!ed&&Math.abs(a)<12);t.style.opacity=flying?.4:1})}}
function ldShow(id){let d=document.getElementById("panoLd");if(!d){d=document.createElement("div");d.id="panoLd";d.innerHTML='<img alt=""><i></i>';d.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#0b0d08;display:grid;place-items:center;transition:opacity .35s";const im=d.querySelector("img");im.style.cssText="position:absolute;inset:-20px;width:calc(100% + 40px);height:calc(100% + 40px);object-fit:cover;filter:blur(14px) brightness(.7)";const sp=d.querySelector("i");sp.style.cssText="width:36px;height:36px;border-radius:50%;border:2.5px solid #f1d98a44;border-top-color:#f1d98a;animation:pldr .8s linear infinite;position:relative";const k=document.createElement("style");k.textContent="@keyframes pldr{to{transform:rotate(360deg)}}";document.head.appendChild(k);document.body.appendChild(d)}
 d.querySelector("img").src=`pano/x${id}_s.webp`;d.style.opacity=1;d.style.pointerEvents="auto";d.style.display="grid"}
function ldHide(){const d=document.getElementById("panoLd");if(d){d.style.opacity=0;d.style.pointerEvents="none";setTimeout(()=>{if(d.style.opacity==="0")d.style.display="none"},400)}}
const PREF={};function pre(id){load("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js");if(id&&!PREF[id]){PREF[id]=1;const im=new Image();im.src=`pano/x${id}.webp`}}
addEventListener("load",()=>setTimeout(()=>load("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"),2500));
async function open(id,opt){window.track&&track("flyover_open",{point:id,from:opt&&opt.map?"map":"direct"});ldShow(id);await load("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js");if(!el)build();const l=L[lang()];el.querySelector(".hint").textContent=l.hint;el.querySelector(".hint").style.opacity=1;
 el.querySelector(".x").setAttribute("aria-label",l.close);el.classList.add("on");cur=-1;size();await go(Math.max(0,PTS.findIndex(p=>p.id===id)));ldHide();if(opt&&opt.map)setTimeout(()=>{const b=el.querySelector(".vb .mp");b&&b.click()},350);setTimeout(()=>{const h=el.querySelector(".hint");h&&(h.style.opacity=0)},3500)}
function close(){el.classList.remove("on");try{const u=new URL(location.href);u.searchParams.delete("p360");history.replaceState(null,"",u)}catch(e){}}
window.Pano={open,close,PTS,pre};
try{const q=new URLSearchParams(location.search).get("p360");if(q)addEventListener("load",()=>setTimeout(()=>open(q),1800))}catch(e){}
})();
