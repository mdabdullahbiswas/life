/* Hayat — সব পেজের শেয়ার্ড হেডার (গ্রুপ করা মেনু + ফোনে বটম বার + Ctrl+K সার্চ)।
   নাম, লোগো, পেজ বা গ্রুপ বদলাতে শুধু এই ফাইলটি বদলান।
   ডিজাইন "অরোরা গোল্ড" (শান্ত ও স্পষ্ট): গাঢ় কালো-বেগুনি হেডার (ঝাপসা কাচ নয়, তাই লেখা ধারালো), সোনালি সক্রিয় পিল,
   নিচে স্ক্রল-প্রগ্রেস লাইন। অ্যানিমেশন কম: শুধু হোভার/প্রেস, শিট ও সার্চ খোলা, স্ক্রলে হেডার ছোট হওয়া।
   সার্চ ও ⚙ বাটনে সোনালি রিং। ফোনে: ভাসমান বটম বার (৪টি প্রিয় পেজ + "আরো")।
   পেজের ভেতরের ট্যাব (hts) পেজের নিজের থিম মেনে চলে। prefers-reduced-motion চালু থাকলে সব অ্যানিমেশন বন্ধ।
   প্রিয় পেজ বাছাই: "আরো" চেপে "প্রিয় বদলান" — ব্রাউজারে সেভ থাকে (localStorage: hdr_fav)।
   অর্থ = হিসাব + খাতা (hisab.html ও invoice.html), জিনিস = মেয়াদ ও ব্যবহার + ব্যাগ (items.html ও bags.html), ইবাদত = নামাজ + রোজা (namaz.html ও roza.html) — পেজের মাথায় ট্যাব দেখায়, TABSETS দেখুন।
   English মোডের শব্দ lang.js এ যোগ করা আছে (নতুন লেখা যোগ করলে সেখানেও করুন): আজ, ইবাদত, অর্থ, অর্থ ও জিনিস, শেখা, আরো, খুঁজুন,
   সব পেজ, প্রিয় বদলান, পেজের নাম লিখুন…, কিছু পাওয়া যায়নি। */
(function(){
if(window.__hdr)return;window.__hdr=1;
const NAME='MyHayat',LOGO='H',MAXFAV=4,KEY='hdr_fav';
/* id: [ফাইল, নাম, আইকনের পাথ] */
const P={
index:['index.html','হোম','<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'],
tasks:['tasks.html','কাজ','<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'],
lookup:['lookup.html','নম্বর খুঁজুন','<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/><path d="M8.5 11h5M11 8.5v5"/>'],
contacts:['contacts.html','ব্যক্তিগত তথ্যভান্ডার','<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><path d="M16 11h5M18.5 8.5v5"/>'],
people:['tasks.html#meet','সাক্ষাৎ','<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.2c2.7.2 4.5 2.2 4.5 5"/>'],
namaz:['namaz.html','ইবাদত','<path d="M5 21v-7a7 7 0 0 1 14 0v7"/><path d="M12 3v4"/><path d="M3 21h18"/><path d="M10 21v-3a2 2 0 0 1 4 0v3"/>'],
roza:['roza.html','রোজা','<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'],
study:['study.html','পড়া','<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>'],
fin:['hisab.html','অর্থ','<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="15" r="1"/>'],
hisab:['hisab.html','হিসাব','<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="15" r="1"/>'],
invoice:['invoice.html','খাতা','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'],
bags:['bags.html','ব্যাগ','<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'],
items:['items.html','জিনিস','<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>'],
pc:['tasks.html#pc','কম্পিউটারের কাজ','<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'],
settings:['settings.html','সেটিং','<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/>']};
/* প্রধান মেনুতে তথ্যভান্ডার/সেটিং নেই — দুটোই "আরো"-র ভেতরে */
const GROUPS=[['আজ',['index','tasks']],['ইবাদত',['namaz']],['অর্থ ও জিনিস',['fin','items']],['শেখা',['study']]];
const MOREG=['আরো',['lookup','contacts','settings']];
const DEF=['index','tasks','namaz','fin'];
/* people (সাক্ষাৎ) ও pc এখন কাজ পেজের ট্যাব — মেনুতে নয়, শুধু সার্চে */
/* hisab ও invoice (খাতা) এখন 'অর্থ' পেজের ট্যাব, bags (ব্যাগ) 'জিনিস' পেজের ট্যাব, roza (রোজা) 'ইবাদত' পেজের ট্যাব — মেনুতে একটি করে, সার্চে সবগুলোই */
const AL={hisab:'fin',invoice:'fin',bags:'items',roza:'namaz'};
const ORDER=Object.keys(P).filter(k=>k!=='people'&&k!=='pc'&&k!=='contacts'&&k!=='settings'&&k!=='lookup'&&!AL[k]);
const SRCH=ORDER.concat(['lookup','contacts','settings','people','pc','hisab','invoice','bags','roza']);
/* ট্যাব-সেট: যে পেজগুলো একসাথে একটি মেনু-আইটেমের ভেতরে ট্যাব হয়ে থাকে। নতুন একত্রীকরণ হলে এখানে যোগ করুন */
const TABSETS={fin:[['hisab.html','হিসাব'],['invoice.html','খাতা']],items:[['items.html','মেয়াদ ও ব্যবহার'],['bags.html','ব্যাগ']],namaz:[['namaz.html','নামাজ'],['roza.html','রোজা']]};
/* সার্চে English শব্দেও খোঁজা যাবে */
const KW={index:'home',tasks:'tasks todo',contacts:'people contacts data info vault মানুষ তথ্য তথ্যভান্ডার পরিচিতি',people:'meet meeting people persons',pc:'computer pc tasks',namaz:'namaz salah prayer নামাজ',roza:'roza fasting ramadan',study:'study learn read',fin:'money finance accounts ledger',hisab:'accounts money finance',invoice:'ledger transactions khata',bags:'bags',items:'items things জিনিস মেয়াদ',settings:'settings',lookup:'number lookup trace phone operator mobile নম্বর মোবাইল অপারেটর খুঁজুন'};
const GKW={'আজ':'today','ইবাদত':'worship','অর্থ ও জিনিস':'money things','শেখা':'learning','আরো':'more','সেটিং':'settings'};
const SEARCH='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>';
const GEAR=P.settings[2];
const MORE='<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>';
const CHEV='<path d="M6 9l6 6 6-6"/>';
const CSS=`.nvw,.hbb,.hsh,.hq,.hts{--ne:cubic-bezier(.22,.8,.24,1);--nsp:cubic-bezier(.34,1.45,.64,1);--nvx:20px;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:"Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;line-height:1.3;text-align:left}
.nvw,.hbb,.hsh,.hq{--na:#FFB627;--na2:#FFD66B;--na3:#FFF4C2;--ng:#E8860F;--nt:#FBF4E4;--nm:rgba(251,244,228,.66);--nbg:#0D0820;--non:#1A0F02;--nsh:rgba(255,170,30,.5);--nhi:rgba(255,255,255,.14);--nro:#FF5C93;--nvi:#8F6BFF;--nmint:#3BF2B4;--ngold:linear-gradient(115deg,#FF9F1C,#FFD66B 40%,#FFF4C2 50%,#FFD66B 60%,#FF9F1C);--nchamp:linear-gradient(110deg,#FF9D1A 0%,#FFC93C 28%,#FFF0A8 50%,#FFC93C 72%,#FF9D1A 100%)}
.hts{--na:var(--a,#B8892B);--na2:var(--a2,#E2C275);--na3:#F6E3A1;--ng:var(--g,#8A6420);--nt:var(--t,#2B2118);--nm:var(--m,#7A6A55);--nbg:var(--bg,#FBF7EE);--non:var(--on,#1F1608);--nsh:var(--sh,rgba(184,137,43,.38));--nhi:rgba(255,255,255,.55);--nchamp:linear-gradient(110deg,var(--na) 0%,var(--na2) 30%,var(--na3) 50%,var(--na2) 70%,var(--na) 100%)}
:root[data-d="1"] .hts{--nhi:rgba(255,255,255,.1)}
@property --ang{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes hdrIn{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
@keyframes hdrInB{from{opacity:0;transform:translateY(-12px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes hdrSlide{from{background-position:0 0}to{background-position:200% 0}}
@keyframes hdrLine{from{background-position:0 0,0 0}to{background-position:0 0,200% 0}}
@keyframes hdrAur{from{background-position:0% 0,100% 0,0% 0,0 0}to{background-position:100% 0,0% 0,100% 0,0 0}}
@keyframes hdrSweep{from{background-position:-45% 0,0 0}to{background-position:145% 0,0 0}}
@keyframes hdrGlow{0%,100%{opacity:.4;transform:scale(.9)}50%{opacity:.85;transform:scale(1.12)}}
@keyframes hdrSw{0%,52%{transform:translateX(0)}100%{transform:translateX(60px)}}
@keyframes hdrSpin{to{transform:rotate(360deg)}}
@keyframes hdrRot{to{--ang:360deg}}
@keyframes hdrGlint{0%{transform:translateX(-160%) skewX(-18deg)}50%,100%{transform:translateX(380%) skewX(-18deg)}}
@keyframes hdrRise{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
@keyframes hdrPop{0%{transform:scale(.72)}60%{transform:scale(1.1)}100%{transform:scale(1)}}
@keyframes hdrPing{0%{box-shadow:0 0 0 0 rgba(59,242,180,.65)}70%,100%{box-shadow:0 0 0 7px rgba(59,242,180,0)}}
.nvw *,.nvw *::before,.nvw *::after,.hbb *,.hsh *,.hq *,.hts *{box-sizing:border-box}
body::after{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:49;background:#0A0618;pointer-events:none}
.hdr-ico{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
/* ===== হেডার: কালো-বেগুনি কাচ + ভেসে চলা অরোরা আলো ===== */
.nvw{position:sticky;top:env(safe-area-inset-top,0px);z-index:50;padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px);font-size:14px;height:84px;pointer-events:none;animation:hdrIn .5s var(--ne) both}
.nvw::before{content:"";position:absolute;inset:0 0 auto 0;height:84px;z-index:-1;pointer-events:none;background:radial-gradient(60% 260% at 10% -80%,rgba(143,107,255,.26),transparent 65%),linear-gradient(180deg,#150C2E,#0B0618);box-shadow:inset 0 1px 0 rgba(255,255,255,.08);transition:box-shadow .4s var(--ne),height .4s cubic-bezier(.2,.8,.2,1)}
.nvw.sc::before{height:66px;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 12px 28px -14px rgba(0,0,0,.6)}
.nvw::after{content:"";position:absolute;left:0;right:0;top:82px;height:2px;pointer-events:none;transition:top .4s cubic-bezier(.2,.8,.2,1);background:linear-gradient(90deg,var(--na3),var(--na2)) 0 0/calc(var(--sp,0)*100%) 100% no-repeat,linear-gradient(90deg,var(--nvi),var(--nro),var(--na),var(--na2),var(--nro),var(--nvi)) 0 0/100% 100%}
.nvin{position:relative;max-width:1120px;margin:0 auto;padding:0 var(--nvx)}
.nv{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;min-height:84px;transition:min-height .4s cubic-bezier(.2,.8,.2,1)}
.nvw.sc .nv{min-height:66px}
.nvw.sc::after{top:64px}
.nvin{pointer-events:auto}
/* লোগো: সোনালি তারা + ঘুরন্ত রিং + ঝলমলে নাম + আজকের তারিখ */
.nvb{display:flex;align-items:center;gap:14px;min-width:0;justify-self:start;text-decoration:none;color:var(--nt);border-radius:16px;padding:4px 8px 4px 2px}
.nvlg{position:relative;flex:none;width:46px;height:46px;transition:transform .6s var(--nsp),filter .5s var(--ne)}
.nvlg svg{position:relative;display:block;width:100%;height:100%;overflow:visible}
.nvlg .nvrg{transform-box:view-box;transform-origin:50% 50%}
.nvlg .nvsw{display:none}
.nvb:hover .nvlg{transform:scale(1.06)}
.nvtx{display:flex;flex-direction:column;min-width:0}
.nvt{font:700 31px/1 "Cormorant Garamond","Palatino Linotype",Palatino,Georgia,serif;letter-spacing:.05em;color:var(--na3)}
@supports not ((-webkit-background-clip:text) or (background-clip:text)){.nvt{background:none;color:var(--na2);animation:none}}
.nvdt{margin-top:5px;max-height:18px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:500 11.5px/1.4 "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;letter-spacing:0;color:color-mix(in srgb,var(--na2) 80%,#fff);transition:max-height .3s,margin .3s,opacity .25s}
.nvdt::before{content:"";display:inline-block;width:6px;height:6px;margin-right:7px;border-radius:50%;vertical-align:middle;background:var(--nmint)}
.nvw.sc .nvdt{max-height:0;margin-top:0;opacity:0}
/* নেভিগেশন: কাচের ক্যাপসুল; সক্রিয় পেজ = গলা সোনার পিল */
.nvls{position:relative;display:flex;align-items:center;align-self:center;gap:2px;justify-self:center;padding:5px;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.025));box-shadow:inset 0 1px 0 var(--nhi),0 18px 36px -22px rgba(0,0,0,.7)}
.nvls::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(135deg,rgba(255,214,107,.8),rgba(255,214,107,.1) 35%,rgba(255,92,147,.16) 65%,rgba(255,214,107,.75));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.nvsep{flex:none;align-self:center;width:5px;height:5px;margin:0 8px;border-radius:1px;transform:rotate(45deg);background:var(--ngold);box-shadow:0 0 8px var(--na)}
.nvls a:nth-of-type(2){--i:1}.nvls a:nth-of-type(3){--i:2}.nvls a:nth-of-type(4){--i:3}.nvls a:nth-of-type(5){--i:4}.nvls a:nth-of-type(n+6){--i:5}
.nvw .nvl{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;height:40px;padding:0 18px;border-radius:999px;text-decoration:none;white-space:nowrap;color:var(--nm);color:color-mix(in srgb,var(--nt) 88%,transparent);font:600 15px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;letter-spacing:0;--mx:50%;--my:50%;-webkit-tap-highlight-color:transparent;transition:color .25s var(--ne),transform .3s var(--ne),box-shadow .3s var(--ne)}
.nvl::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;opacity:0;pointer-events:none;background:rgba(255,214,107,.14);transition:opacity .25s var(--ne)}
.nvw .nvl:hover{color:#fff}
.nvl:hover::before{opacity:1}
.nvw .nvl:active{transform:scale(.96)}
.nvw .nvl.on,.nvw .nvl.on:hover{color:var(--non);font-weight:700;background:linear-gradient(180deg,#FFD66B,#FFB627);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 14px -6px rgba(255,160,20,.6)}
.nvl.on::before{opacity:0}
/* ডানে: সার্চ ও সেটিং — ঘুরন্ত রঙিন রিং */
.nva{display:flex;align-items:center;gap:10px;justify-self:end}
.nvw .nvq,.nvw .nvgr{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;height:46px;margin:0;border:0;border-radius:999px;cursor:pointer;text-decoration:none;color:var(--nt);-webkit-appearance:none;appearance:none;--mx:50%;--my:50%;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03));-webkit-tap-highlight-color:transparent;transition:background .3s var(--ne),color .3s var(--ne),transform .4s var(--nsp),box-shadow .35s var(--ne);box-shadow:inset 0 1px 0 var(--nhi),0 14px 28px -16px rgba(0,0,0,.75)}
.nvw .nvq{gap:9px;padding:0 11px 0 17px;font:600 14px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif}
.nvw .nvgr{width:46px;padding:0;color:var(--na2)}
.nvw .nvq::before,.nvw .nvgr::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;background:linear-gradient(135deg,rgba(255,214,107,.8),rgba(255,214,107,.15) 45%,rgba(255,92,147,.3) 70%,rgba(255,214,107,.7));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.nvq .hdr-ico,.nvgr .hdr-ico{width:19px;height:19px;color:var(--na2);transition:transform .6s var(--nsp)}
.nvw .nvq:hover,.nvw .nvgr:hover{color:#fff;background:rgba(255,214,107,.16)}
.nvq:hover .hdr-ico{transform:scale(1.1)}
.nvgr:hover .hdr-ico{transform:rotate(90deg)}
.nvw .nvq:active,.nvw .nvgr:active{transform:scale(.95)}
.nvw .nvgr.on,.nvw .nvgr.on:hover{color:var(--non);background:linear-gradient(180deg,#FFD66B,#FFB627);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 14px -6px rgba(255,160,20,.6)}
.nvw .nvgr.on::before{opacity:0}
.nvgr.on .hdr-ico{color:var(--non)}
.nva{position:relative}.nvw .nvgr{width:auto;padding:0 16px;gap:7px;font:600 14px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;color:var(--nt)}
.nvmn{position:absolute;top:calc(100% + 10px);right:0;z-index:60;min-width:248px;padding:8px;border-radius:20px;background:linear-gradient(180deg,#1B1138,#0D0820);border:1px solid rgba(255,214,107,.35);box-shadow:inset 0 1px 0 var(--nhi),0 24px 44px -20px rgba(0,0,0,.8);opacity:0;visibility:hidden;transform:translateY(-6px) scale(.98);transform-origin:top right;transition:opacity .22s var(--ne),transform .3s var(--nsp),visibility 0s .3s}
.nvmn.op{opacity:1;visibility:visible;transform:none;transition-delay:0s}
.nvmn a{display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 12px;border-radius:14px;text-decoration:none;color:var(--nt);font:600 15px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;white-space:nowrap}
.nvmn a:hover{background:rgba(255,214,107,.14)}.nvmn a.on{color:var(--non);background:linear-gradient(180deg,#FFD66B,#FFB627)}
.nvmn .hdr-ico{color:var(--na2)}.nvmn a.on .hdr-ico{color:var(--non)}
.nvq kbd,.hq kbd{font:600 11px Inter,system-ui,sans-serif;padding:3px 8px;border-radius:8px;color:var(--na2);border:1px solid rgba(255,214,107,.35);background:rgba(255,214,107,.1);box-shadow:inset 0 -1px 0 rgba(255,214,107,.2)}
.nvw a:focus-visible,.nvw button:focus-visible,.hbb a:focus-visible,.hbb button:focus-visible,.hsh a:focus-visible,.hsh button:focus-visible,.hts a:focus-visible,.hq .ls a:focus-visible{outline:2px solid var(--na2);outline-offset:2px;box-shadow:0 0 0 5px rgba(255,182,39,.28)}
.nvw .nvl:focus-visible{outline-offset:-2px}
/* ===== পেজের ভেতরের ট্যাব (যেমন অর্থ → হিসাব | খাতা) — পেজের থিম মেনে ===== */
.hts{max-width:1120px;margin:0 auto;padding:18px 18px 0;font-size:14px}
.hts .tb{position:relative;display:inline-flex;gap:2px;padding:4px;max-width:100%;border-radius:999px;background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 60%,transparent),color-mix(in srgb,var(--na) 8%,transparent));border:1px solid color-mix(in srgb,var(--na) 34%,transparent);box-shadow:inset 0 1px 0 var(--nhi),0 14px 28px -22px var(--nsh)}
.hts .tb a{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:center;min-width:108px;height:38px;padding:0 22px;border-radius:999px;border:0;text-decoration:none;white-space:nowrap;color:var(--nm);color:color-mix(in srgb,var(--nt) 68%,transparent);font:600 14px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;transition:color .3s var(--ne),background-color .3s var(--ne),transform .35s var(--nsp)}
.hts .tb a:hover{color:var(--nt);background-color:color-mix(in srgb,var(--na) 14%,transparent)}
.hts .tb a:active{transform:scale(.97)}
.hts .tb a.on,.hts .tb a.on:hover{color:var(--non);font-weight:700;text-shadow:0 1px 0 rgba(255,255,255,.3);background:var(--nchamp);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 12px -8px var(--nsh),0 0 0 1px color-mix(in srgb,var(--ng) 30%,transparent)}
:root[data-d="1"] .hts .tb a.on{text-shadow:none}
/* ===== ফোনের বটম বার ===== */
.hbb,.hsh{display:none}
/* ===== বটম শিট (আরো) ===== */
.hsh .sc,.hq .sc{position:absolute;inset:0;background:rgba(4,2,12,.72);opacity:0;transition:opacity .3s var(--ne)}
.hsh .pn{position:absolute;left:0;right:0;bottom:0;max-height:82vh;overflow:auto;overscroll-behavior:contain;padding:10px 16px calc(20px + env(safe-area-inset-bottom,0px));border-radius:30px 30px 0 0;background:linear-gradient(180deg,#160D30,#0B0618);border:1px solid rgba(255,214,107,.32);border-bottom:0;box-shadow:inset 0 1px 0 var(--nhi),0 -16px 40px -20px rgba(0,0,0,.7);transform:translateY(100%);transition:transform .45s var(--ne)}
.hsh .gr{width:46px;height:4px;border-radius:4px;margin:0 auto 14px;background:linear-gradient(90deg,var(--nvi),var(--nro),var(--na2))}
.hsh .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;color:var(--nt)}
.hsh .hd b{font:700 18px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif}
.hsh .eb{position:relative;height:38px;padding:0 16px;border-radius:99px;cursor:pointer;color:var(--na2);font:600 13px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;background:rgba(255,214,107,.1);border:1px solid rgba(255,214,107,.45);transition:background .3s var(--ne),transform .3s var(--nsp),box-shadow .3s var(--ne)}
.hsh .eb:hover{background:rgba(255,214,107,.18)}
.hsh .eb:active{transform:scale(.95)}
.hsh.em .eb{color:var(--non);background:linear-gradient(180deg,#FFD66B,#FFB627);border-color:transparent}
.hsh .ht{min-height:0;margin:6px 2px 0;font-size:12.5px;color:var(--nm)}
.hsh .ht:empty{display:none}
.hsh .gl{display:flex;align-items:center;gap:10px;margin:16px 2px 9px;font:700 12.5px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;letter-spacing:0;color:var(--na2)}
.hsh .gl::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,214,107,.6),transparent)}
.hsh .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.hsh .tl{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-width:0;min-height:80px;padding:12px 6px;border-radius:18px;text-decoration:none;text-align:center;color:var(--nt);font:600 13.5px/1.25 "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.025));border:1px solid rgba(255,214,107,.22);box-shadow:inset 0 1px 0 var(--nhi);transition:background .3s var(--ne),transform .35s var(--nsp),border-color .3s var(--ne),box-shadow .3s var(--ne)}
.hsh .tl:hover{border-color:rgba(255,214,107,.75)}
.hsh .tl .hdr-ico{color:var(--na2)}
.hsh .tl:active{transform:scale(.96)}
.hsh .tl.on{color:var(--non);font-weight:700;background:linear-gradient(180deg,#FFD66B,#FFB627);border-color:transparent}
.hsh .tl.on .hdr-ico{color:var(--non)}
.hsh.em .tl.fv{border-color:var(--na);background:rgba(255,182,39,.2)}
.hsh.em .tl.fv::after{content:"";position:absolute;top:7px;right:7px;width:18px;height:18px;border-radius:50%;background:var(--na) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231A0F02' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/12px no-repeat;box-shadow:0 2px 10px var(--nsh)}
/* ===== সার্চ (Ctrl+K) ===== */
.hq{position:fixed;inset:0;z-index:70;visibility:hidden;transition:visibility 0s .25s}
.hq.op{visibility:visible;transition-delay:0s}
.hq.op .sc{opacity:1}
.hq .bx{position:absolute;left:50%;top:max(10vh,calc(env(safe-area-inset-top,0px) + 12px));width:min(560px,calc(100% - 32px));transform:translate(-50%,-14px) scale(.97);opacity:0;border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#160D30,#0B0618);box-shadow:inset 0 1px 0 var(--nhi),0 30px 60px -28px rgba(0,0,0,.8);transition:opacity .25s var(--ne),transform .45s var(--nsp)}
.hq .bx::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:1;background:linear-gradient(135deg,rgba(255,214,107,.8),rgba(255,214,107,.15) 45%,rgba(255,92,147,.3) 70%,rgba(255,214,107,.7));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.hq.op .bx{opacity:1;transform:translate(-50%,0) scale(1)}
.hq .in{display:flex;align-items:center;gap:10px;padding:0 18px;height:60px;color:var(--na2);border-bottom:1px solid rgba(255,214,107,.22)}
.hq input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;color:var(--nt);font:600 16px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;caret-color:var(--na2)}
.hq input::placeholder{color:var(--nm);font-weight:500}
.hq .ls{max-height:min(52vh,380px);overflow:auto;padding:8px}
.hq .ls a{position:relative;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;text-decoration:none;color:var(--nt);font:600 14.5px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;transition:background .2s var(--ne),box-shadow .2s var(--ne),transform .3s var(--nsp)}
.hq .ls a .hdr-ico{color:var(--na2)}
.hq .ls a small{margin-left:auto;font:500 12px "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;color:var(--nm)}
.hq .ls a.sel{background:linear-gradient(90deg,rgba(255,182,39,.3),rgba(255,92,147,.08));box-shadow:inset 3px 0 0 var(--na),inset 0 1px 0 var(--nhi)}
.hq .ls p{margin:0;padding:20px 12px;text-align:center;color:var(--nm);font-size:13.5px}
@media(max-width:1023px){
 .nvw .nvl{padding:0 13px}
 .nvsep{margin:0 5px}
 .nvq .nvqt,.nvq kbd{display:none}
 .nvw .nvq{width:46px;padding:0}
}
@media(max-width:767px){
 .nvls,.nvq kbd,.nvq .nvqt{display:none}
 .nvw{--nvx:16px}
 .nv{grid-template-columns:1fr auto;min-height:70px;gap:10px}
 .nvw.sc .nv{min-height:60px}
 .nvw{height:70px}.nvw::before{height:70px}.nvw.sc::before{height:60px}.nvw::after{top:68px}.nvw.sc::after{top:58px}
 .nvt{font-size:27px}
 .nvlg{width:40px;height:40px}
 .nvw .nvq{width:44px;height:44px;padding:0;border-radius:50%}.nvw .nvgr{display:none}.nvmn{display:none}
 .hts{padding:14px 16px 0}
 .hts .tb{display:flex;width:100%}
 .hts .tb a{flex:1;min-width:0;padding:0 10px}
 body{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}
 /* ভাসমান কাচের বটম বার: সক্রিয় পেজ = গলা সোনার পিল */
 .hbb{display:grid;grid-template-columns:repeat(var(--n,5),1fr);position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:50;padding:11px 6px 8px;margin:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px);border-radius:30px;background:linear-gradient(180deg,#160D30,#0B0618);box-shadow:inset 0 1px 0 var(--nhi),0 14px 30px -12px rgba(0,0,0,.7)}
 .hbb::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(160deg,rgba(255,214,107,.85),rgba(255,214,107,.12) 35%,rgba(255,92,147,.16) 65%,rgba(255,214,107,.8));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
 .hbb .hbi{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0;padding:2px 2px 1px;border:0;border-radius:0;background:none;box-shadow:none;filter:none;cursor:pointer;text-decoration:none;color:var(--nm);color:color-mix(in srgb,var(--nt) 66%,transparent);font:600 11.5px/1.2 "Hind Siliguri","Noto Sans Bengali",Inter,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;transition:color .3s var(--ne)}
 .hbb .hbi i{display:grid;place-items:center;width:48px;height:33px;border-radius:99px;transition:background-color .3s var(--ne),transform .4s var(--nsp),box-shadow .3s var(--ne)}
 .hbb .hbi span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .hbb .hbi:hover i{background-color:rgba(255,214,107,.16)}
 .hbb .hbi:active i{transform:scale(.9)}
 .hbb .hbi.on{color:var(--na2);font-weight:700}
 .hbb .hbi.on i{color:var(--non);background:linear-gradient(180deg,#FFD66B,#FFB627);box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
 .hbb .hbi.on .hdr-ico{stroke-width:2;color:var(--non)}
 .hbb .hbi.on::before{content:"";position:absolute;top:-11px;left:50%;width:24px;height:3px;margin-left:-12px;border-radius:0 0 4px 4px;background:var(--ngold)}
 .hsh{display:block;position:fixed;inset:0;z-index:60;visibility:hidden;transition:visibility 0s .45s}
 .hsh.op{visibility:visible;transition-delay:0s}
 .hsh.op .sc{opacity:1}
 .hsh.op .pn{transform:none}
}
@media(max-width:340px){.hsh .gd{grid-template-columns:repeat(2,1fr)}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.nvw::before{background:#0D0820}.hbb,.hsh .pn,.hq .bx{background:#0D0820}}
@media(prefers-reduced-motion:reduce){.nvw,.nvw *,.nvw *::before,.nvw *::after,.nvw::before,.nvw::after,.hbb,.hbb *,.hbb::before,.hbb::after,.hbb *::before,.hsh *,.hsh *::before,.hsh *::after,.hq *,.hq *::before,.hq *::after,.hts *,.hts *::before,.hts *::after{animation:none!important;transition:none!important}.nvw::after{background:linear-gradient(90deg,var(--nvi),var(--nro),var(--na),var(--na2))!important}.nvb:hover .nvlg,.nvw .nvl:hover,.nvw .nvq:hover,.nvw .nvgr:hover,.nvq:hover .hdr-ico,.nvgr:hover .hdr-ico,.hq .ls a.sel,.hsh .tl:hover{transform:none!important}}
@media print{.nvw,.hbb,.hsh,.hq,.hts{display:none!important}body::after{display:none}body{padding-bottom:0!important}}`;
/* লোগো: সোনালি আট কোনার তারা (গ্রেডিয়েন্ট + ঝলক), বাইরে ঘুরন্ত বিন্দুর রিং, ভেতরে H */
const STAR=(()=>{const p=[];for(let k=0;k<16;k++){const r=k%2?11.9:17.4,t=(k*22.5-90)*Math.PI/180;p.push((20+r*Math.cos(t)).toFixed(2)+','+(20+r*Math.sin(t)).toFixed(2))}return p.join(' ')})();
const MARK=`<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><defs><linearGradient id="hdr-g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--na3)"/><stop offset=".38" style="stop-color:var(--na2)"/><stop offset=".72" style="stop-color:var(--na)"/><stop offset="1" style="stop-color:var(--ng)"/></linearGradient><linearGradient id="hdr-g2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--na2)"/><stop offset="1" style="stop-color:var(--na)"/></linearGradient><linearGradient id="hdr-sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="hdr-cp"><polygon points="${STAR}"/></clipPath></defs><circle class="nvrg" cx="20" cy="20" r="19.3" fill="none" stroke="url(#hdr-g1)" stroke-width=".7" stroke-dasharray="1.1 2.4" stroke-linecap="round" opacity=".85"/><polygon points="${STAR}" fill="url(#hdr-g1)" stroke="url(#hdr-g2)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="20" r="9.4" fill="none" style="stroke:var(--non)" stroke-opacity=".24" stroke-width=".6"/><g clip-path="url(#hdr-cp)"><g transform="rotate(24 20 20)"><rect class="nvsw" x="-6" y="-6" width="9" height="52" fill="url(#hdr-sw)"/></g></g><text x="20" y="26.4" text-anchor="middle" style="font:700 19px/1 'Cormorant Garamond',Georgia,serif;fill:var(--non)">${LOGO}</text></svg>`;
const dateTxt=()=>{let en=false;try{en=(JSON.parse(localStorage.getItem('dl')||'{}')||{}).lang==='en'}catch(e){}try{return new Date().toLocaleDateString(en?'en-GB':'bn-BD',{weekday:'long',day:'numeric',month:'long'})}catch(e){return ''}};
const norm=p=>decodeURIComponent(p||'').replace(/\/+$/,'').split('/').pop().replace(/\.html$/i,'')||'index';
const raw=norm(location.pathname),cur=AL[raw]||raw;
const ico=d=>'<svg class="hdr-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+d+'</svg>';
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
/* প্রিয় পেজ পড়া — (আগে `const a` কে আবার মান দেওয়ায় সেভ করা প্রিয় তালিকা কখনো লোড হতো না; এখন ঠিক করা) */
const getFav=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(s)){const a=s.map(k=>AL[k]||k);const f=ORDER.filter(k=>a.indexOf(k)>-1).slice(0,MAXFAV);DEF.forEach(k=>{if(f.length<MAXFAV&&f.indexOf(k)<0)f.push(k)});if(f.length)return f}}catch(e){}return DEF.slice()};
const setFav=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
const groupOf=id=>(GROUPS.concat([MOREG]).find(g=>g[1].indexOf(AL[id]||id)>-1)||[id==='people'||id==='pc'?'আজ':'আরো'])[0];
const aOn=id=>id===cur?' aria-current="page"':'';
function build(){
 if(document.getElementById('hdr-css'))return;
 if(!document.querySelector('link[href*="Cormorant"]')&&!document.getElementById('hdr-font')){const fl=document.createElement('link');fl.id='hdr-font';fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Hind+Siliguri:wght@500;600;700&display=swap';document.head.appendChild(fl)}
 const st=document.createElement('style');st.id='hdr-css';st.textContent='html,body{overflow-x:clip}img,video{max-width:100%}'+CSS+'button{min-height:44px}button.cvs{min-height:30px}button.sm,.tic,.x,.hbtn{min-width:44px;min-height:44px}button.opt,.sgc,.seg button{min-height:44px!important}.shx,button.wbt.wgear{min-width:44px!important;min-height:44px!important}select,input:not([type=checkbox]):not([type=radio]):not([type=file]){min-height:44px}[role=button]{min-height:44px}.chk,.tgl{position:relative}.chk::before{content:"";position:absolute;inset:-10px;border-radius:12px}.tgl::before{content:"";position:absolute;inset:-8px -2px;border-radius:99px}.sw b{position:relative}.sw b::after{content:"";position:absolute;inset:-7px;border-radius:50%}@media(max-width:767px),(pointer:coarse){body::before,.ring .dc,.bpill::before,.bl em{animation:none!important}.hero .orb{animation-duration:18s}.hero .stars{animation-duration:9s}.nvw::before,.hbb,.hsh .pn,.hq .bx,#xn .xb,.dlg-bd,.hd-o,.shb{-webkit-backdrop-filter:blur(6px)!important;backdrop-filter:blur(6px)!important}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}::view-transition-group(root),::view-transition-old(root),::view-transition-new(root){animation:none!important}}'+'main{max-width:1080px;margin-inline:auto}main h1{font-size:clamp(24px,4vw,32px);line-height:1.25;letter-spacing:0;margin:2px 0 12px}main header .sub:not(.datepill){display:none!important}.grid{gap:12px!important}.card{border-radius:20px!important}.grid>.card{padding:16px!important}.card h2{margin-top:0;line-height:1.35}.row{align-items:center}.row:last-child{border-bottom:0!important}hr{border:0;border-top:1px solid color-mix(in srgb,currentColor 12%,transparent);margin:12px 0}button{transition:transform .18s ease,box-shadow .18s ease,background .18s ease,opacity .18s ease}button:active{transform:scale(.98)}input,select,textarea{border-radius:14px!important}.chips{gap:8px!important;flex-wrap:wrap}.pill{line-height:1.35;white-space:normal;text-align:center}@media(max-width:699px){main{padding:14px 14px 96px!important}.grid>.card{padding:15px!important}}@media(min-width:700px){main{padding:22px 22px 40px!important}}@view-transition{navigation:auto}::view-transition-group(root){animation-duration:.12s}';document.head.appendChild(st);
 /* মেনু বদলের সময় "লোডিং"/সাদা ঝলক বন্ধ: (১) আগের পেজ নতুনটা তৈরি না হওয়া পর্যন্ত স্ক্রিনে থাকে (View Transition), (২) মেনুর লিংকে হাত/মাউস পড়লেই পেজটা আগে থেকে পেছনে তৈরি হয়ে যায় (Prerender)। যে ব্রাউজারে নেই সেখানে আগের মতোই চলে। */
 try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')&&!document.getElementById('hdr-spec')){const sp=document.createElement('script');sp.type='speculationrules';sp.id='hdr-spec';sp.textContent=JSON.stringify({prerender:[{where:{and:[{href_matches:'/*'},{selector_matches:'.nvw a, .hbb a, .hsh a, .hts a'},{not:{href_matches:'*#*'}}]},eagerness:'moderate'}]});document.head.appendChild(sp)}}catch(e){}
 /* ডেস্কটপে সব বিভাগ এক ক্যাপসুলে; বিভাগের মাঝে ছোট সোনালি হীরা। (বটম শিট ও সার্চে বিভাগের নাম আগের মতোই) */
 const flatHtml=GROUPS.map(([gn,ids])=>ids.map(id=>'<a class="nvl'+(id===cur?' on':'')+'" href="'+P[id][0]+'"'+aOn(id)+'>'+P[id][1]+'</a>').join('')).join('<i class="nvsep" aria-hidden="true"></i>');
 const head='<div class="nvw"><div class="nvin"><nav class="nv" aria-label="প্রধান মেনু"><a class="nvb" href="index.html" aria-label="'+NAME+'"><span class="nvlg">'+MARK+'</span><span class="nvtx"><span class="nvt">'+NAME+'</span><span class="nvdt">'+dateTxt()+'</span></span></a>'
  +'<div class="nvls">'+flatHtml+'</div>'
  +'<div class="nva">'
  +'<button type="button" class="nvgr'+((cur==='contacts'||cur==='settings'||cur==='lookup')?' on':'')+'" aria-haspopup="menu" aria-expanded="false">'+ico(MORE)+'<span>আরো</span>'+ico(CHEV)+'</button>'
  +'<div class="nvmn" role="menu" aria-label="আরো">'+MOREG[1].map(id=>'<a role="menuitem" class="'+(id===cur?'on':'')+'" href="'+P[id][0]+'"'+aOn(id)+'>'+ico(P[id][2])+'<span>'+P[id][1]+'</span></a>').join('')+'</div></div></nav></div></div>';
 document.body.insertAdjacentHTML('afterbegin',head);
 const TS=TABSETS[cur];
 if(TS)document.querySelector('.nvw').insertAdjacentHTML('afterend','<div class="hts"><nav class="tb" aria-label="'+P[cur][1]+'">'+TS.map(t=>'<a href="'+t[0]+'"'+(norm(t[0])===raw?' class="on" aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav></div>');
 document.body.insertAdjacentHTML('beforeend',
  '<nav class="hbb" aria-label="নিচের মেনু"></nav>'
  +'<div class="hsh" role="dialog" aria-modal="true" aria-label="সব পেজ"><div class="sc"></div><div class="pn"><div class="gr"></div><div class="hd"><b>সব পেজ</b><button type="button" class="eb">প্রিয় বদলান</button></div><p class="ht"></p><div class="bd"></div></div></div>'
  +'<div class="hq" role="dialog" aria-modal="true" aria-label="খুঁজুন"><div class="sc"></div><div class="bx"><div class="in">'+ico(SEARCH)+'<input type="text" placeholder="পেজের নাম লিখুন…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="খুঁজুন"><kbd>Esc</kbd></div><div class="ls"></div></div></div>');
 const $=(s,r)=>(r||document).querySelector(s);
 const w=$('.nvw'),bar=$('.hbb'),sh=$('.hsh'),hq=$('.hq'),qi=$('input',hq),ql=$('.ls',hq);
 /* স্ক্রল করলে হেডার ছোট হয় ও নিচে ছায়া পড়ে */
 let tk=0,mx=0,mt=-1e9,lp=-1;const sc=()=>{tk=0;const de=document.documentElement,y=window.scrollY||de.scrollTop,now=performance.now();if(now-mt>400){mx=de.scrollHeight-innerHeight;mt=now}w.classList.toggle('sc',w.classList.contains('sc')?y>2:y>16);const p=mx>0?Math.min(1,Math.max(0,y/mx)):0;if(Math.abs(p-lp)>.002){lp=p;w.style.setProperty('--sp',p.toFixed(3))}};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(sc)},{passive:true});addEventListener('resize',()=>{if(!tk)tk=requestAnimationFrame(sc)},{passive:true});sc();
 /* মেনুর ওপর মাউস নিলে সোনালি আলো কার্সরের সাথে সাথে চলে (শুধু --mx/--my সেট করে) */
 const nl=$('.nvls',w);
 if(nl)nl.addEventListener('pointermove',e=>{const a=e.target.closest&&e.target.closest('.nvl');if(!a)return;const r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
 /* সার্চ ও ⚙ বাটনেও কার্সর-অনুসারী সোনালি আলো */
 const na=$('.nva',w);
 if(na)na.addEventListener('pointermove',e=>{const a=e.target.closest&&e.target.closest('.nvq,.nvgr');if(!a)return;const r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
 const closeG=()=>{};
 const setDate=()=>{const d=$('.nvdt',w);if(d)d.textContent=dateTxt()};
 /* ===== বটম বার ===== */
 const drawBar=()=>{
  const f=getFav();
  bar.style.setProperty('--n',f.length+1);
  const moreOn=!!P[cur]&&f.indexOf(cur)<0;
  bar.innerHTML=f.map(id=>'<a class="hbi'+(id===cur?' on':'')+'" href="'+P[id][0]+'"'+aOn(id)+'><i>'+ico(P[id][2])+'</i><span>'+P[id][1]+'</span></a>').join('')
   +'<button type="button" class="hbi'+(moreOn?' on':'')+'" aria-haspopup="dialog"><i>'+ico(MORE)+'</i><span>আরো</span></button>'};
 bar.addEventListener('click',e=>{if(e.target.closest('button.hbi'))openSh()});
 const mb=$('.nvgr',w),mn=$('.nvmn',w);
 const closeMn=()=>{if(mn){mn.classList.remove('op');mb.setAttribute('aria-expanded','false')}};
 if(mb)mb.addEventListener('click',e=>{e.stopPropagation();if(innerWidth<=767){openSh();return}const op=mn.classList.toggle('op');mb.setAttribute('aria-expanded',op?'true':'false')});
 document.addEventListener('click',e=>{if(mn&&mn.classList.contains('op')&&!e.target.closest('.nva'))closeMn()});
 /* ===== আরো শিট + প্রিয় বাছাই ===== */
 let edit=false;
 const drawSh=()=>{
  const f=getFav();
  sh.classList.toggle('em',edit);
  $('.eb',sh).textContent=edit?'ঠিক আছে':'প্রিয় বদলান';
  $('.ht',sh).textContent=edit?'নিচের বারের জন্য সর্বোচ্চ '+bn(MAXFAV)+'টি বাছুন ('+bn(f.length)+'/'+bn(MAXFAV)+')':'';
  $('.bd',sh).innerHTML=GROUPS.concat([MOREG]).map(([g,ids])=>'<div class="gl">'+g+'</div><div class="gd">'
   +ids.map(id=>'<a class="tl'+(id===cur?' on':'')+(f.indexOf(id)>-1?' fv':'')+'" href="'+P[id][0]+'" data-id="'+id+'"'+aOn(id)+'>'+ico(P[id][2])+'<span>'+P[id][1]+'</span></a>').join('')+'</div>').join('')};
 const openSh=()=>{edit=false;drawSh();sh.classList.add('op')};
 const closeSh=()=>{sh.classList.remove('op');edit=false};
 sh.addEventListener('click',e=>{
  if(e.target.closest('.sc')){closeSh();return}
  if(e.target.closest('.eb')){edit=!edit;drawSh();return}
  const t=e.target.closest('.tl');
  if(t&&edit&&MOREG[1].indexOf(t.getAttribute('data-id'))<0){
   e.preventDefault();
   const id=t.getAttribute('data-id');let f=getFav();
   if(f.indexOf(id)>-1){if(f.length>1)f=f.filter(x=>x!==id)}
   else if(f.length<MAXFAV)f=ORDER.filter(k=>k===id||f.indexOf(k)>-1);
   setFav(f);drawBar();drawSh()}});
 /* ===== সার্চ (Ctrl/⌘ + K) ===== */
 const all=SRCH.map(id=>({id,name:P[id][1],file:P[id][0],ic:P[id][2],g:groupOf(id)}));
 let res=[],sel=0;
 const draw=()=>{
  ql.innerHTML=res.length?res.map((x,i)=>'<a class="'+(i===sel?'sel':'')+'" href="'+x.file+'" data-i="'+i+'" role="option">'+ico(x.ic)+'<span>'+x.name+'</span><small>'+x.g+'</small></a>').join(''):'<p>কিছু পাওয়া যায়নি</p>';
  const s=$('.sel',ql);if(s&&s.scrollIntoView)s.scrollIntoView({block:'nearest'})};
 const filt=()=>{const q=qi.value.trim().toLowerCase();res=all.filter(x=>!q||x.name.toLowerCase().indexOf(q)>-1||x.id.indexOf(q)>-1||x.g.toLowerCase().indexOf(q)>-1||(KW[x.id]||'').indexOf(q)>-1||(GKW[x.g]||'').indexOf(q)>-1);sel=0;draw()};
 let lastF=null;
 const openQ=()=>{closeG(null);closeSh();lastF=document.activeElement;qi.value='';filt();hq.classList.add('op');setTimeout(()=>qi.focus(),30)};
 const closeQ=()=>{hq.classList.remove('op');qi.blur();if(lastF&&lastF.focus)try{lastF.focus()}catch(e){}};
 const _nvq=$('.nvq',w);if(_nvq)_nvq.addEventListener('click',openQ);
 $('.sc',hq).addEventListener('click',closeQ);
 qi.addEventListener('input',filt);
 ql.addEventListener('mousemove',e=>{const a=e.target.closest('a');if(a){const i=+a.getAttribute('data-i');if(i!==sel){sel=i;ql.querySelectorAll('a').forEach((n,j)=>n.classList.toggle('sel',j===i))}}});
 qi.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();if(res.length){sel=(sel+1)%res.length;draw()}}
  else if(e.key==='ArrowUp'){e.preventDefault();if(res.length){sel=(sel-1+res.length)%res.length;draw()}}
  else if(e.key==='Enter'&&res[sel]){e.preventDefault();location.href=res[sel].file}});
 addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();hq.classList.contains('op')?closeQ():openQ();return}
  if(e.key==='Escape'){
   if(mn&&mn.classList.contains('op'))closeMn();
   else if(hq.classList.contains('op'))closeQ();
   else if(sh.classList.contains('op'))closeSh();
   else closeG(null)}});
 addEventListener('pageshow',()=>{closeSh();hq.classList.remove('op');setDate()});
 addEventListener('storage',e=>{if(e.key===KEY)drawBar()});
 drawBar();
 /* অন্য স্ক্রিপ্ট (যেমন সেটিং পেজ) চাইলে প্রিয় পেজ পড়তে/বদলাতে পারবে */
 window.hdrFav={get:getFav,set:a=>{setFav(a);drawBar()},max:MAXFAV};
}
if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
