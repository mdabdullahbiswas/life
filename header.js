/* Hayat — সব পেজের শেয়ার্ড হেডার (গ্রুপ করা মেনু + ফোনে বটম বার + Ctrl+K সার্চ)।
   নাম, লোগো, পেজ বা গ্রুপ বদলাতে শুধু এই ফাইলটি বদলান।
   কম্পিউটার: লোগো (তারা + নাম + আজকের তারিখ) · সব পেজ ফ্ল্যাট সারিতে, বিভাগের মাঝে সরু রেখা · সার্চ · ⚙
   সক্রিয় পেজের নিচে হেডারের রেখার ওপর সোনালি দাগ; স্ক্রল করলে হেডার ছোট হয়, তারিখ লুকায়।
   প্রিমিয়াম: শ্যাম্পেন-সোনালি গ্রেডিয়েন্ট (--ngold), গ্লাসমরফিজম, অ্যানিমেটেড শিমার লাইন, লোগো গ্লো, গ্রেডিয়েন্ট নাম।
   ফোন (৭৬৮px এর নিচে): উপরে লোগো/সার্চ/⚙, নিচে ভাসমান বার — ৪টি প্রিয় পেজ + "আরো"।
   প্রিয় পেজ বাছাই: "আরো" চেপে "প্রিয় বদলান" — ব্রাউজারে সেভ থাকে (localStorage: hdr_fav)।
   অর্থ = হিসাব + খাতা (hisab.html ও invoice.html), জিনিস = মেয়াদ ও ব্যবহার + ব্যাগ (items.html ও bags.html), ইবাদত = নামাজ + রোজা (namaz.html ও roza.html) — পেজের মাথায় ট্যাব দেখায়, TABSETS দেখুন।
   English মোডের শব্দ lang.js এ যোগ করা আছে (নতুন লেখা যোগ করলে সেখানেও করুন): আজ, ইবাদত, অর্থ, অর্থ ও জিনিস, শেখা, আরো, খুঁজুন,
   সব পেজ, প্রিয় বদলান, পেজের নাম লিখুন…, কিছু পাওয়া যায়নি। */
(function(){
if(window.__hdr)return;window.__hdr=1;
const NAME='Hayat',LOGO='H',MAXFAV=4,KEY='hdr_fav';
/* id: [ফাইল, নাম, আইকনের পাথ] */
const P={
index:['index.html','হোম','<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'],
tasks:['tasks.html','কাজ','<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'],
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
settings:['settings.html','সেটিং','<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>']};
/* বিভাগ — সেটিং আলাদা ⚙ আইকন */
const GROUPS=[['আজ',['index','tasks']],['ইবাদত',['namaz']],['অর্থ ও জিনিস',['fin','items']],['শেখা',['study']]];
const DEF=['index','tasks','namaz','fin'];
/* people (সাক্ষাৎ) ও pc এখন কাজ পেজের ট্যাব — মেনুতে নয়, শুধু সার্চে */
/* hisab ও invoice (খাতা) এখন 'অর্থ' পেজের ট্যাব, bags (ব্যাগ) 'জিনিস' পেজের ট্যাব, roza (রোজা) 'ইবাদত' পেজের ট্যাব — মেনুতে একটি করে, সার্চে সবগুলোই */
const AL={hisab:'fin',invoice:'fin',bags:'items',roza:'namaz'};
const ORDER=Object.keys(P).filter(k=>k!=='people'&&k!=='pc'&&!AL[k]);
const SRCH=ORDER.concat(['people','pc','hisab','invoice','bags','roza']);
/* ট্যাব-সেট: যে পেজগুলো একসাথে একটি মেনু-আইটেমের ভেতরে ট্যাব হয়ে থাকে। নতুন একত্রীকরণ হলে এখানে যোগ করুন */
const TABSETS={fin:[['hisab.html','হিসাব'],['invoice.html','খাতা']],items:[['items.html','মেয়াদ ও ব্যবহার'],['bags.html','ব্যাগ']],namaz:[['namaz.html','নামাজ'],['roza.html','রোজা']]};
/* সার্চে English শব্দেও খোঁজা যাবে */
const KW={index:'home',tasks:'tasks todo',people:'meet meeting people persons',pc:'computer pc tasks',namaz:'namaz salah prayer নামাজ',roza:'roza fasting ramadan',study:'study learn read',fin:'money finance accounts ledger',hisab:'accounts money finance',invoice:'ledger transactions khata',bags:'bags',items:'items things জিনিস মেয়াদ',settings:'settings'};
const GKW={'আজ':'today','ইবাদত':'worship','অর্থ ও জিনিস':'money things','শেখা':'learning','সেটিং':'settings'};
const SEARCH='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>';
const GEAR=P.settings[2];
const MORE='<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>';
const CHEV='<path d="M6 9l6 6 6-6"/>';
const CSS=`.nvw,.hbb,.hsh,.hq,.hts{--na:var(--a,#B8892B);--na2:var(--a2,#E2C275);--na3:#F6E3A1;--ng:var(--g,#8A6420);--nt:var(--t,#2B2118);--nm:var(--m,#7A6A55);--nbg:var(--bg,#FBF7EE);--non:var(--on,#1F1608);--nsh:var(--sh,rgba(184,137,43,.38));--ngold:linear-gradient(115deg,var(--na),var(--na2) 42%,var(--na3) 50%,var(--na2) 58%,var(--na));--ne:cubic-bezier(.22,.8,.24,1);--nvx:20px;font-family:"Noto Serif Bengali",Inter,serif;line-height:1.3;text-align:left}
@keyframes hdrIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
@keyframes hdrShine{from{background-position:200% 0}to{background-position:-200% 0}}
@keyframes hdrGlow{0%,100%{opacity:.35;transform:scale(.92)}50%{opacity:.65;transform:scale(1.06)}}
.nvw *,.nvw *::before,.nvw *::after,.hbb *,.hsh *,.hq *,.hts *{box-sizing:border-box}
body::after{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:49;background:var(--bg,#FBF7EE);pointer-events:none}
.hdr-ico{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
/* ===== হেডার ===== */
.nvw{position:sticky;top:env(safe-area-inset-top,0px);z-index:50;padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px);font-size:14px;animation:hdrIn .7s var(--ne) both}
.nvw::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 88%,transparent),color-mix(in srgb,var(--nbg) 74%,transparent));-webkit-backdrop-filter:blur(28px) saturate(1.9);backdrop-filter:blur(28px) saturate(1.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 color-mix(in srgb,var(--na) 18%,transparent);transition:box-shadow .35s var(--ne),background .35s var(--ne)}
.nvw::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;pointer-events:none;background:var(--ngold);background-size:200% 100%;opacity:.85;animation:hdrShine 7s linear infinite}
.nvw.sc::before{background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 94%,transparent),color-mix(in srgb,var(--nbg) 84%,transparent));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 24px 44px -20px var(--nsh),0 8px 20px -12px rgba(0,0,0,.14)}
.nvin{position:relative;max-width:1120px;margin:0 auto;padding:0 var(--nvx)}
.nv{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;min-height:78px;transition:min-height .35s cubic-bezier(.2,.8,.2,1)}
.nvw.sc .nv{min-height:62px}
/* লোগো: আট কোনার তারা (অ্যাপের জ্যামিতিক নকশার সাথে মিল) + নাম + আজকের তারিখ */
.nvb{display:flex;align-items:center;gap:12px;min-width:0;justify-self:start;text-decoration:none;color:var(--nt);border-radius:14px;padding:4px 8px 4px 0}
.nvlg{position:relative;flex:none;width:40px;height:40px;filter:drop-shadow(0 8px 10px var(--nsh)) drop-shadow(0 0 10px color-mix(in srgb,var(--na2) 45%,transparent));transition:transform .5s var(--ne),filter .5s var(--ne)}
.nvlg::after{content:"";position:absolute;inset:-7px;z-index:-1;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--na2) 55%,transparent),transparent 68%);animation:hdrGlow 4.5s ease-in-out infinite}
.nvlg svg{position:relative;display:block;width:100%;height:100%;overflow:visible}
.nvb:hover .nvlg{transform:rotate(22.5deg) scale(1.07)}
.nvtx{display:flex;flex-direction:column;min-width:0}
.nvt{font:700 26px/1 "Cormorant Garamond","Palatino Linotype",Palatino,Georgia,serif;letter-spacing:.012em;background:linear-gradient(100deg,var(--nt) 15%,var(--na) 52%,var(--na2) 72%,var(--nt));background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;transition:background-position .6s var(--ne)}
.nvb:hover .nvt{background-position:100% 0}
@supports not ((-webkit-background-clip:text) or (background-clip:text)){.nvt{background:none;color:var(--nt)}}
.nvdt{margin-top:3px;max-height:16px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:500 11.5px/1.35 "Noto Serif Bengali",Inter,serif;color:var(--nm);transition:max-height .3s,margin .3s,opacity .25s}
.nvw.sc .nvdt{max-height:0;margin-top:0;opacity:0}
/* নেভিগেশন: ফ্ল্যাট, মাঝখানে; সক্রিয় পেজের নিচে হেডারের রেখার ওপর সোনালি দাগ */
.nvls{display:flex;align-items:stretch;align-self:stretch;gap:2px;justify-self:center}
.nvsep{align-self:center;width:1px;height:18px;margin:0 10px;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--na) 55%,transparent),transparent)}
.nvw .nvl{position:relative;display:flex;align-items:center;padding:0 15px;text-decoration:none;white-space:nowrap;color:var(--nm);color:color-mix(in srgb,var(--nt) 66%,transparent);font:600 14.5px "Noto Serif Bengali",Inter,serif;-webkit-tap-highlight-color:transparent;border-radius:12px 12px 0 0;transition:color .25s var(--ne),background .25s var(--ne),transform .25s var(--ne)}
.nvl::after{content:"";position:absolute;left:15px;right:15px;bottom:0;height:3px;border-radius:3px 3px 0 0;background:var(--ngold);background-size:200% 100%;opacity:.6;transform:scaleX(0);transform-origin:center;transition:transform .4s var(--ne),opacity .25s}
.nvw .nvl:hover{color:var(--nt);background:color-mix(in srgb,var(--na) 10%,transparent);transform:translateY(-1px)}
.nvl:hover::after{transform:scaleX(.55);animation:hdrShine 2.4s linear infinite}
.nvw .nvl.on{color:var(--nt);font-weight:700;background:linear-gradient(180deg,color-mix(in srgb,var(--na) 16%,transparent),color-mix(in srgb,var(--na) 4%,transparent))}
.nvl.on::after{transform:scaleX(1);opacity:1;box-shadow:0 2px 10px var(--nsh)}
/* ডানে: সার্চ ও সেটিং */
.nva{display:flex;align-items:center;gap:8px;justify-self:end}
.nvw .nvq,.nvw .nvgr{display:flex;align-items:center;justify-content:center;height:42px;border-radius:999px;cursor:pointer;text-decoration:none;color:var(--nm);color:color-mix(in srgb,var(--nt) 68%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 92%,transparent),color-mix(in srgb,var(--na) 8%,transparent));border:1px solid color-mix(in srgb,var(--na) 32%,transparent);-webkit-tap-highlight-color:transparent;transition:background .25s var(--ne),border-color .25s var(--ne),color .25s var(--ne),transform .25s var(--ne),box-shadow .25s var(--ne);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 8px 18px -12px var(--nsh)}
.nvw .nvq{gap:9px;padding:0 10px 0 14px;font:500 13.5px "Noto Serif Bengali",Inter,serif}
.nvw .nvgr{width:42px;padding:0}
.nvw .nvq:hover,.nvw .nvgr:hover{color:var(--nt);border-color:var(--na2);background:linear-gradient(180deg,color-mix(in srgb,var(--na2) 22%,var(--nbg)),color-mix(in srgb,var(--na) 12%,transparent));transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 12px 24px -12px var(--nsh),0 0 0 3px color-mix(in srgb,var(--na2) 18%,transparent)}
.nvw .nvq:active,.nvw .nvgr:active{transform:scale(.97)}
.nvw .nvgr.on{color:var(--non);border-color:transparent;background:var(--na);background:linear-gradient(145deg,var(--na2),var(--na) 55%,var(--ng));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 10px 20px -10px var(--nsh)}
.nvq .hdr-ico,.nvgr .hdr-ico{width:18px;height:18px}
.nvq kbd,.hq kbd{font:600 11px Inter,system-ui,sans-serif;padding:2px 6px;border-radius:6px;color:var(--nm);border:1px solid color-mix(in srgb,var(--na) 30%,transparent);background:color-mix(in srgb,var(--na) 8%,transparent)}
.nvw a:focus-visible,.nvw button:focus-visible,.hbb a:focus-visible,.hbb button:focus-visible,.hsh a:focus-visible,.hsh button:focus-visible,.hts a:focus-visible{outline:2px solid var(--na);outline-offset:-2px;border-radius:10px}
/* ===== পেজের ভেতরের ট্যাব (যেমন অর্থ → হিসাব | খাতা) ===== */
.hts{max-width:1120px;margin:0 auto;padding:16px 18px 0;font-size:14px}
.hts .tb{display:inline-flex;gap:2px;padding:3px;max-width:100%;border-radius:13px;background:color-mix(in srgb,var(--nt) 5%,transparent);border:1px solid color-mix(in srgb,var(--na) 24%,transparent)}
.hts .tb a{display:flex;align-items:center;justify-content:center;min-width:104px;height:36px;padding:0 20px;border-radius:10px;border:1px solid transparent;text-decoration:none;white-space:nowrap;color:var(--nm);color:color-mix(in srgb,var(--nt) 66%,transparent);font:600 14px "Noto Serif Bengali",Inter,serif;-webkit-tap-highlight-color:transparent;transition:color .2s,background .2s}
.hts .tb a:hover{color:var(--nt)}
.hts .tb a.on{color:var(--nt);font-weight:700;background:linear-gradient(145deg,color-mix(in srgb,var(--na2) 38%,var(--nbg)),color-mix(in srgb,var(--na) 20%,var(--nbg)));border-color:color-mix(in srgb,var(--na) 52%,transparent);box-shadow:0 8px 16px -10px var(--nsh),inset 0 1px 0 rgba(255,255,255,.5)}
/* ===== ফোনের বটম বার ===== */
.hbb,.hsh{display:none}
/* ===== বটম শিট (আরো) ===== */
.hsh .sc,.hq .sc{position:absolute;inset:0;background:color-mix(in srgb,var(--nbg) 40%,transparent);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}
.hsh .pn{position:absolute;left:0;right:0;bottom:0;max-height:82vh;overflow:auto;overscroll-behavior:contain;padding:10px 16px calc(18px + env(safe-area-inset-bottom,0px));border-radius:26px 26px 0 0;background:var(--nbg);background:color-mix(in srgb,var(--nbg) 96%,transparent);border:1px solid color-mix(in srgb,var(--na) 30%,transparent);border-bottom:0;-webkit-backdrop-filter:blur(24px) saturate(1.5);backdrop-filter:blur(24px) saturate(1.5);box-shadow:0 -24px 60px -28px var(--nsh);transform:translateY(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.hsh .gr{width:40px;height:4px;border-radius:4px;margin:0 auto 12px;background:var(--ngold);background-size:200% 100%}
.hsh .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;color:var(--nt)}
.hsh .hd b{font:700 16px "Noto Serif Bengali",Inter,serif}
.hsh .eb{height:36px;padding:0 14px;border-radius:99px;cursor:pointer;color:var(--nt);font:600 13px "Noto Serif Bengali",Inter,serif;background:color-mix(in srgb,var(--na) 9%,transparent);border:1px solid color-mix(in srgb,var(--na) 34%,transparent)}
.hsh.em .eb{color:var(--non);background:var(--na);background:linear-gradient(145deg,var(--na2),var(--na));border-color:transparent}
.hsh .ht{min-height:0;margin:6px 2px 0;font-size:12.5px;color:var(--nm)}
.hsh .ht:empty{display:none}
.hsh .gl{margin:14px 2px 8px;font:700 12.5px "Noto Serif Bengali",Inter,serif;letter-spacing:.3px;color:var(--ng)}
.hsh .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hsh .tl{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-width:0;min-height:76px;padding:12px 6px;border-radius:14px;text-decoration:none;text-align:center;color:var(--nt);font:600 13.5px/1.25 "Noto Serif Bengali",Inter,serif;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent;background:color-mix(in srgb,var(--na) 7%,transparent);border:1px solid color-mix(in srgb,var(--na) 18%,transparent);transition:background .2s}
.hsh .tl .hdr-ico{color:var(--na)}
.hsh .tl:active{transform:scale(.97)}
.hsh .tl.on{color:var(--non);font-weight:700;background:var(--na);background:linear-gradient(145deg,var(--na2),var(--na));border-color:transparent}
.hsh .tl.on .hdr-ico{color:var(--non)}
.hsh.em .tl.fv{border-color:var(--na);background:color-mix(in srgb,var(--na) 18%,transparent)}
.hsh.em .tl.fv::after{content:"";position:absolute;top:7px;right:7px;width:18px;height:18px;border-radius:50%;background:var(--na) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231F1608' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/12px no-repeat}
/* ===== সার্চ (Ctrl+K) ===== */
.hq{position:fixed;inset:0;z-index:70;visibility:hidden;transition:visibility 0s .2s}
.hq.op{visibility:visible;transition-delay:0s}
.hq.op .sc{opacity:1}
.hq .bx{position:absolute;left:50%;top:max(10vh,calc(env(safe-area-inset-top,0px) + 12px));width:min(520px,calc(100% - 32px));transform:translate(-50%,-10px);opacity:0;border-radius:20px;overflow:hidden;background:var(--nbg);background:color-mix(in srgb,var(--nbg) 96%,transparent);border:1px solid color-mix(in srgb,var(--na) 42%,transparent);-webkit-backdrop-filter:blur(28px) saturate(1.7);backdrop-filter:blur(28px) saturate(1.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 36px 70px -30px var(--nsh),0 20px 44px -24px rgba(0,0,0,.4);transition:opacity .2s,transform .3s var(--ne)}
.hq.op .bx{opacity:1;transform:translate(-50%,0)}
.hq .in{display:flex;align-items:center;gap:10px;padding:0 14px;height:56px;color:var(--na);border-bottom:1px solid color-mix(in srgb,var(--na) 20%,transparent)}
.hq input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;color:var(--nt);font:600 16px "Noto Serif Bengali",Inter,serif}
.hq input::placeholder{color:var(--nm);font-weight:500}
.hq .ls{max-height:min(52vh,380px);overflow:auto;padding:8px}
.hq .ls a{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:12px;text-decoration:none;color:var(--nt);font:600 14.5px "Noto Serif Bengali",Inter,serif}
.hq .ls a .hdr-ico{color:var(--na)}
.hq .ls a small{margin-left:auto;font:500 12px "Noto Serif Bengali",Inter,serif;color:var(--nm)}
.hq .ls a.sel{background:color-mix(in srgb,var(--na) 16%,transparent)}
.hq .ls p{margin:0;padding:18px 12px;text-align:center;color:var(--nm);font-size:13.5px}
:root[data-d="1"] .nvw::before{background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 84%,transparent),color-mix(in srgb,var(--nbg) 68%,transparent));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 -1px 0 color-mix(in srgb,var(--na) 22%,transparent)}
:root[data-d="1"] .nvw.sc::before{background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 92%,transparent),color-mix(in srgb,var(--nbg) 80%,transparent))}
@media(max-width:1023px){
 .nvw .nvl{padding:0 11px}
 .nvl::after{left:11px;right:11px}
 .nvsep{margin:0 5px}
 .nvq .nvqt,.nvq kbd{display:none}
 .nvw .nvq{width:40px;padding:0}
}
@media(max-width:767px){
 .nvls,.nvq kbd,.nvq .nvqt{display:none}
 .nvw{--nvx:16px}
 .nv{grid-template-columns:1fr auto;min-height:66px;gap:10px}
 .nvw.sc .nv{min-height:56px}
 .nvt{font-size:24px}
 .nvw .nvq,.nvw .nvgr{width:40px;padding:0;border-radius:50%}
 .hts{padding:14px 16px 0}
 .hts .tb{display:flex;width:100%}
 .hts .tb a{flex:1;min-width:0;padding:0 10px}
 body{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}
 /* ভাসমান বটম বার: সক্রিয় পেজের মাথায় সোনালি দাগ */
 .hbb{display:grid;grid-template-columns:repeat(var(--n,5),1fr);position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:50;padding:9px 6px 7px;margin:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px);border-radius:26px;background:linear-gradient(180deg,color-mix(in srgb,var(--nbg) 90%,transparent),color-mix(in srgb,var(--nbg) 80%,transparent));border:1px solid color-mix(in srgb,var(--na) 38%,transparent);-webkit-backdrop-filter:blur(28px) saturate(1.9);backdrop-filter:blur(28px) saturate(1.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 24px 48px -16px var(--nsh),0 4px 12px -6px rgba(0,0,0,.18)}
 .hbb::before{content:"";position:absolute;top:0;left:18%;right:18%;height:1px;background:var(--ngold);background-size:200% 100%;opacity:.85;animation:hdrShine 7s linear infinite}
 .hbb .hbi{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0;padding:2px 2px 1px;border:0;border-radius:0;background:none;box-shadow:none;filter:none;cursor:pointer;text-decoration:none;color:var(--nm);color:color-mix(in srgb,var(--nt) 62%,transparent);font:600 11.5px/1.2 "Noto Serif Bengali",Inter,serif;-webkit-tap-highlight-color:transparent;transition:color .25s var(--ne)}
 .hbb .hbi i{display:grid;place-items:center;width:44px;height:30px;border-radius:99px;transition:background .25s var(--ne),transform .25s var(--ne),box-shadow .25s var(--ne)}
 .hbb .hbi span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .hbb .hbi:hover i{background:color-mix(in srgb,var(--na) 12%,transparent)}
 .hbb .hbi:active i{transform:scale(.92)}
 .hbb .hbi.on{color:var(--nt);font-weight:700}
 .hbb .hbi.on i{background:linear-gradient(145deg,color-mix(in srgb,var(--na2) 55%,transparent),color-mix(in srgb,var(--na) 24%,transparent));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 6px 14px -8px var(--nsh)}
 .hbb .hbi.on .hdr-ico{stroke-width:2}
 .hbb .hbi.on::before{content:"";position:absolute;top:-9px;left:50%;width:24px;height:3px;margin-left:-12px;border-radius:0 0 4px 4px;background:var(--ngold);box-shadow:0 2px 8px var(--nsh)}
 .hsh{display:block;position:fixed;inset:0;z-index:60;visibility:hidden;transition:visibility 0s .35s}
 .hsh.op{visibility:visible;transition-delay:0s}
 .hsh.op .sc{opacity:1}
 .hsh.op .pn{transform:none}
}
@media(max-width:340px){.hsh .gd{grid-template-columns:repeat(2,1fr)}}
@media(prefers-reduced-motion:reduce){.nvw,.nvw::before,.nvw::after,.nv,.nvlg,.nvlg::after,.nvt,.nvdt,.nvw .nvl,.nvl::after,.hsh .pn,.hsh .sc,.hq .sc,.hq .bx,.hbb::before,.hbb .hbi i{transition:none!important;animation:none!important}.nvb:hover .nvlg{transform:none}}
@media print{.nvw,.hbb,.hsh,.hq,.hts{display:none!important}body::after{display:none}body{padding-bottom:0!important}}
`;
/* লোগো: আট কোনার তারা, ভেতরে H */
const STAR=(()=>{const p=[];for(let k=0;k<16;k++){const r=k%2?12.4:18.4,t=(k*22.5-90)*Math.PI/180;p.push((20+r*Math.cos(t)).toFixed(2)+','+(20+r*Math.sin(t)).toFixed(2))}return p.join(' ')})();
const MARK='<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><defs><linearGradient id="hdr-mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--na2)"/><stop offset="1" style="stop-color:var(--na)"/></linearGradient></defs><polygon points="'+STAR+'" fill="url(#hdr-mg)" stroke="url(#hdr-mg)" stroke-width="2.2" stroke-linejoin="round"/><text x="20" y="26.4" text-anchor="middle" style="font:700 19px/1 \'Cormorant Garamond\',Georgia,serif;fill:var(--non)">'+LOGO+'</text></svg>';
const dateTxt=()=>{let en=false;try{en=(JSON.parse(localStorage.getItem('dl')||'{}')||{}).lang==='en'}catch(e){}try{return new Date().toLocaleDateString(en?'en-GB':'bn-BD',{weekday:'long',day:'numeric',month:'long'})}catch(e){return ''}};
const norm=p=>decodeURIComponent(p||'').replace(/\/+$/,'').split('/').pop().replace(/\.html$/i,'')||'index';
const raw=norm(location.pathname),cur=AL[raw]||raw;
const ico=d=>'<svg class="hdr-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+d+'</svg>';
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const getFav=()=>{try{const a=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(a)){a=a.map(k=>AL[k]||k);const f=ORDER.filter(k=>k!=='settings'&&a.indexOf(k)>-1).slice(0,MAXFAV);if(f.length)return f}}catch(e){}return DEF.slice()};
const setFav=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
const groupOf=id=>(GROUPS.find(g=>g[1].indexOf(AL[id]||id)>-1)||[id==='people'||id==='pc'?'আজ':'সেটিং'])[0];
const aOn=id=>id===cur?' aria-current="page"':'';
function build(){
 if(document.getElementById('hdr-css'))return;
 if(!document.getElementById('hdr-font')){const fl=document.createElement('link');fl.id='hdr-font';fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap';document.head.appendChild(fl)}
 const st=document.createElement('style');st.id='hdr-css';st.textContent=CSS;document.head.appendChild(st);
 /* ডেস্কটপে সব বিভাগ ফ্ল্যাট সারিতে; বিভাগের মাঝে সরু রেখা। (বটম শিট ও সার্চে বিভাগের নাম আগের মতোই) */
 const flatHtml=GROUPS.map(([gn,ids])=>ids.map(id=>'<a class="nvl'+(id===cur?' on':'')+'" href="'+P[id][0]+'"'+aOn(id)+'>'+P[id][1]+'</a>').join('')).join('<i class="nvsep" aria-hidden="true"></i>');
 const head='<div class="nvw"><div class="nvin"><nav class="nv" aria-label="প্রধান মেনু"><a class="nvb" href="index.html" aria-label="'+NAME+'"><span class="nvlg">'+MARK+'</span><span class="nvtx"><span class="nvt">'+NAME+'</span><span class="nvdt">'+dateTxt()+'</span></span></a>'
  +'<div class="nvls">'+flatHtml+'</div>'
  +'<div class="nva"><button type="button" class="nvq" aria-label="খুঁজুন">'+ico(SEARCH)+'<span class="nvqt">খুঁজুন</span><kbd>Ctrl K</kbd></button>'
  +'<a class="nvgr'+(cur==='settings'?' on':'')+'" href="settings.html" aria-label="সেটিং"'+aOn('settings')+'>'+ico(GEAR)+'</a></div></nav></div></div>';
 document.body.insertAdjacentHTML('afterbegin',head);
 const TS=TABSETS[cur];
 if(TS)document.querySelector('.nvw').insertAdjacentHTML('afterend','<div class="hts"><nav class="tb" aria-label="'+P[cur][1]+'">'+TS.map(t=>'<a href="'+t[0]+'"'+(norm(t[0])===raw?' class="on" aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav></div>');
 document.body.insertAdjacentHTML('beforeend',
  '<nav class="hbb" aria-label="নিচের মেনু"></nav>'
  +'<div class="hsh" role="dialog" aria-modal="true" aria-label="সব পেজ"><div class="sc"></div><div class="pn"><div class="gr"></div><div class="hd"><b>সব পেজ</b><button type="button" class="eb">প্রিয় বদলান</button></div><p class="ht"></p><div class="bd"></div></div></div>'
  +'<div class="hq" role="dialog" aria-modal="true" aria-label="খুঁজুন"><div class="sc"></div><div class="bx"><div class="in">'+ico(SEARCH)+'<input type="text" placeholder="পেজের নাম লিখুন…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="খুঁজুন"><kbd>Esc</kbd></div><div class="ls"></div></div></div>');
 const $=(s,r)=>(r||document).querySelector(s);
 const w=$('.nvw'),bar=$('.hbb'),sh=$('.hsh'),hq=$('.hq'),qi=$('input',hq),ql=$('.ls',hq);
 /* স্ক্রল করলে হেডারের নিচে হালকা ছায়া */
 let tk=0;const sc=()=>{tk=0;w.classList.toggle('sc',(window.scrollY||document.documentElement.scrollTop)>8)};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(sc)},{passive:true});sc();
 const closeG=()=>{};
 const setDate=()=>{const d=$('.nvdt',w);if(d)d.textContent=dateTxt()};
 /* ===== বটম বার ===== */
 const drawBar=()=>{
  const f=getFav();
  bar.style.setProperty('--n',f.length+1);
  const moreOn=!!P[cur]&&cur!=='settings'&&f.indexOf(cur)<0;
  bar.innerHTML=f.map(id=>'<a class="hbi'+(id===cur?' on':'')+'" href="'+P[id][0]+'"'+aOn(id)+'><i>'+ico(P[id][2])+'</i><span>'+P[id][1]+'</span></a>').join('')
   +'<button type="button" class="hbi'+(moreOn?' on':'')+'" aria-haspopup="dialog"><i>'+ico(MORE)+'</i><span>আরো</span></button>'};
 bar.addEventListener('click',e=>{if(e.target.closest('button.hbi'))openSh()});
 /* ===== আরো শিট + প্রিয় বাছাই ===== */
 let edit=false;
 const drawSh=()=>{
  const f=getFav();
  sh.classList.toggle('em',edit);
  $('.eb',sh).textContent=edit?'ঠিক আছে':'প্রিয় বদলান';
  $('.ht',sh).textContent=edit?'নিচের বারের জন্য সর্বোচ্চ '+bn(MAXFAV)+'টি বাছুন ('+bn(f.length)+'/'+bn(MAXFAV)+')':'';
  $('.bd',sh).innerHTML=GROUPS.map(([g,ids])=>'<div class="gl">'+g+'</div><div class="gd">'
   +ids.map(id=>'<a class="tl'+(id===cur?' on':'')+(f.indexOf(id)>-1?' fv':'')+'" href="'+P[id][0]+'" data-id="'+id+'"'+aOn(id)+'>'+ico(P[id][2])+'<span>'+P[id][1]+'</span></a>').join('')+'</div>').join('')};
 const openSh=()=>{edit=false;drawSh();sh.classList.add('op')};
 const closeSh=()=>{sh.classList.remove('op');edit=false};
 sh.addEventListener('click',e=>{
  if(e.target.closest('.sc')){closeSh();return}
  if(e.target.closest('.eb')){edit=!edit;drawSh();return}
  const t=e.target.closest('.tl');
  if(t&&edit){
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
 $('.nvq',w).addEventListener('click',openQ);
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
   if(hq.classList.contains('op'))closeQ();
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
