/* Hayat — গুগল শিট সিঙ্ক।
   অ্যাপ আগের মতোই localStorage ('dl')-এ চলে। এই ফাইল পেছনে পরিবর্তনগুলো সারি (row) ধরে শিটে পাঠায় ও শিট থেকে আনে।
   - প্রতিটি পেজে pwa.js নিজে এটি লোড করে; settings.html-এ সরাসরিও আছে।
   - একই সারি দুই ডিভাইসে বদলালে যেটা পরে বদলেছে সেটা জেতে (সর্বশেষ পরিবর্তন)।
   - অফলাইনে কিছু হারায় না: শেষ সিঙ্কের সাথে তুলনা করে সংযোগ ফিরলে বদলগুলো পাঠায়।
   - সিঙ্কের URL ও টোকেন আলাদা কী 'dl_sync'-এ থাকে, 'dl'-এ বা শিটে যায় না। */
(function(){
'use strict';
if(window.__hsync)return;window.__hsync=1;
const CK='dl_sync',DK='dl',SK='dl_sg';
/* শুধু এই ডিভাইসের জিনিস — সিঙ্ক হয় না */
const LOCAL={notif:1,url:1,lastBak:1,tn:1,tp:1,ui:1,pplOpen:1,itOpen:1,tkOpen:1,edOpen:1}; /* ui/*Open = শুধু ভিউ-অবস্থা, কখনো সিঙ্ক হয় না */
const SKIP={'st/run':1,'st/sel':1,'st/mode':1,'ts/ed':1}; /* ts/ed = তাসবিহ এডিটের সাময়িক অবস্থা, সিঙ্ক হবে না */
/* কোন কী শিটের কোন ট্যাবে যাবে (বাকি সব settings-এ) */
const TABS={tasks:'tasks',done:'tasks',meets:'tasks',people:'tasks',pc:'tasks',fin:'hisab',goal:'hisab',bud:'hisab',hide:'hisab',pr:'namaz',qaza:'namaz',ts:'namaz',
  fast:'roza',rf:'roza',rq:'roza',ho:'roza',loc:'roza',fn:'roza',ram:'roza',bags:'bags',st:'study',led:'invoice',ppl:'invoice',inv:'invoice',open:'hisab',wal:'hisab',tf:'hisab'};
const tabOf=k=>TABS[k.split(/[\/#]/)[0]]||'settings';
/* সারির পরিচয় = বিষয়বস্তুর হ্যাশ + ট্যাব। আগে ভুল ট্যাবে (যেমন settings) গেছে এমন সারি নতুন ট্যাবে আবার যাবে */
const sig=(k,v)=>hs(v)+'@'+tabOf(k);
/* পুরনো সিঙ্ক (hs) ও মাঝের সংস্করণ (hs@ট্যাব) — দুই ধরনের সংরক্ষিত হ্যাশই সমান ধরা হয়, তাই ভুয়া 'পেন্ডিং' বা পুরো ডাটা আবার পাঠানো হয় না */
const hb=s=>{s=String(s);const i=s.indexOf('@');return i<0?s:s.slice(0,i)};
const same=(s,v)=>s!=null&&hb(s)===hs(v);
const isLocalK=k=>!!LOCAL[unesc(String(k).split(/[\/#]/)[0])];
function blank(s){let v;try{v=JSON.parse(s)}catch(e){return false}const z=x=>x==null||x===''||x===0||x===false||(Array.isArray(x)&&x.every(z))||(isObj(x)&&Object.keys(x).every(k=>z(x[k])));return z(v)}
const nj=x=>{try{return JSON.stringify(JSON.parse(x))}catch(e){return null}};

const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const esc=s=>String(s).replace(/[%\/#~]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase().padStart(2,'0'));
const unesc=s=>s.replace(/%([0-9A-F]{2})/g,(_,h)=>String.fromCharCode(parseInt(h,16)));
function hs(s){let a=2166136261,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a^=c;a=Math.imul(a,16777619);b=Math.imul(b,33)^c}return (a>>>0).toString(36)+(b>>>0).toString(36)}

/* অ্যারের প্রতিটি অবজেক্টের স্থির নাম: id থাকলে id, নইলে বিষয়বস্তুর হ্যাশ (হিসাবের এন্ট্রিতে id নেই) */
function elKeys(a){const n={};return a.map(e=>{if(!isObj(e))return null;const b=e.id!=null?'i'+esc(e.id):'h'+hs(JSON.stringify(e));n[b]=(n[b]||0)+1;return n[b]>1?b+'~'+n[b]:b})}

/* পুরো ডাটাকে সারিতে ভাঙা: { "পথ": "JSON" } */
function flat(o){
  const R={};
  const walk=(v,p,d,D)=>{
    if(v===undefined||SKIP[p])return;
    if(isObj(v)&&d<D){for(const k in v)walk(v[k],p+'/'+esc(k),d+1,D);return}
    if(Array.isArray(v)&&v.length&&v.every(isObj)){const ks=elKeys(v);v.forEach((e,i)=>{R[p+'#'+ks[i]]=JSON.stringify(e)});return}
    R[p]=JSON.stringify(v)};
  for(const k in o){if(LOCAL[k])continue;walk(o[k],esc(k),0,k==='st'?3:2)}
  return R}

/* একটি সারি লোকাল ডাটায় বসানো/মুছা */
function setRow(o,key,val,del){
  const h=key.indexOf('#'),path=h<0?key:key.slice(0,h),el=h<0?null:key.slice(h+1);
  const sg=path.split('/').map(unesc);let c=o;
  for(let i=0;i<sg.length-1;i++){if(!isObj(c[sg[i]])){if(del)return;c[sg[i]]={}}c=c[sg[i]]}
  const last=sg[sg.length-1];
  if(el===null){if(del)delete c[last];else c[last]=val;return}
  let a=c[last];if(!Array.isArray(a)){if(del)return;a=c[last]=[]}
  const i=elKeys(a).indexOf(el);
  if(del){if(i>=0)a.splice(i,1)}else if(i>=0)a[i]=val;else a.push(val)}

const rawSet=Storage.prototype.setItem;
const cfg=()=>{try{return JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){return{}}};
const put=c=>{try{rawSet.call(localStorage,CK,JSON.stringify(c))}catch(e){}};
const getDL=()=>{try{const o=JSON.parse(localStorage.getItem(DK)||'{}');return isObj(o)?o:{}}catch(e){return{}}};
/* স্মার্ট সাজেশন ('dl_sg') আলাদা কীতে থাকে, কারণ পেজগুলো 'dl' পুরোটা নিজেদের কপি থেকে লেখে। সিঙ্কের সময় এটি 'sg' নামে ডাটার সাথে জুড়ে নেওয়া হয় */
const getSG=()=>{try{const o=JSON.parse(localStorage.getItem(SK)||'{}');return isObj(o)?o:{}}catch(e){return{}}};
const getAll=()=>{const o=getDL(),g=getSG();if(Object.keys(g).length)o.sg=g;return o};

let busy=0,again=0,timer=0,applying=0,applyingSG=0;
const fire=()=>{try{window.dispatchEvent(new Event('hsync'))}catch(e){}};
const msg=e=>(e&&e.name==='AbortError')?'সময় শেষ — সার্ভার সাড়া দেয়নি':(e instanceof TypeError)?'সংযোগ হয়নি (ইন্টারনেট বা URL দেখুন)':String(e&&e.message||e);

async function call(c,body){
  body.t=c.token;
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),30000);
  try{
    const r=await fetch(c.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),signal:ctl.signal});
    const tx=await r.text();let j;
    try{j=JSON.parse(tx)}catch(e){throw new Error('সার্ভার ঠিক উত্তর দেয়নি — URL শেষে /exec আছে? Deploy-এ Access "Anyone" দিয়েছেন?')}
    return j}
  finally{clearTimeout(tm)}}

async function run(c){
  const dl=getAll(),rows=flat(dl);
  let sh=Object.assign({},c.sh||{}),since=c.since||0,off=c.off||0;
  /* ব্রাউজারের ডাটা মুছে গেলে শিটের ডাটা মুছে ফেলা নয় — উল্টো শিট থেকে ফিরিয়ে আনা */
  if(!Object.keys(dl).filter(k=>k!=='sg').length&&Object.keys(sh).length){sh={};since=0}
  /* এখন যেগুলো লোকাল-কী (ভিউ-অবস্থা): শিটে ডিলিট না পাঠিয়ে চুপচাপ বাদ */
  for(const k in sh)if(isLocalK(k))delete sh[k];
  const first=!c.init,T=Date.now()+off,out=[],dirty={};
  /* dirty = লোকালে বদলেছে কিন্তু শিট এখনো নিশ্চিত করেনি। প্রথম সিঙ্কে ফাঁকা/ডিফল্ট সারি dirty নয় (শিট জেতে), বাকি সব লোকাল সারি dirty (লোকাল জেতে) */
  for(const k in rows){
    const tabBad=sh[k]!=null&&same(sh[k],rows[k])&&sh[k]!==sig(k,rows[k])&&(String(sh[k]).includes('@')||/^(meets|people|pc)(#|$)/.test(k));
    if(!same(sh[k],rows[k])||tabBad){const bl=first&&blank(rows[k])&&!tabBad;if(!bl)dirty[k]=1;out.push({k,tab:tabOf(k),v:rows[k],u:bl?1:T,d:0})}
    else if(sh[k]!==sig(k,rows[k]))sh[k]=sig(k,rows[k])}          /* পুরনো হ্যাশ → নতুন ফরম্যাটে নীরব মাইগ্রেশন, কিছু পাঠানো হয় না */
  for(const k in sh)if(!(k in rows)){dirty[k]=1;out.push({k,tab:tabOf(k),v:'',u:T,d:1})}

  const srv={},N=Math.max(1,Math.ceil(out.length/400));let pn=0;
  for(let i=0;i<N;i++){
    const j=await call(c,{a:'sync',since,dev:c.dev,rows:out.slice(i*400,i*400+400)});
    if(!j||!j.ok)throw new Error((j&&j.err)||'সার্ভার ত্রুটি');   // কোনো চাঙ্ক ব্যর্থ হলে কিছুই 'সিঙ্কড' চিহ্নিত হয় না
    since=j.rev;off=j.now-Date.now();(j.rows||[]).forEach(r=>{srv[r.k]=r;pn++})}

  /* ফলাফল প্রয়োগ */
  const dl2=getAll(),cur2=flat(dl2),nsh=Object.assign({},sh),retry={};let changed=0,chSG=0;
  /* পাঠানো সারি: সার্ভার একই মান (বা কিছুই নয়) ফেরত দিলে নিশ্চিত (ack)। অন্য মান ফেরত দিলে এবং লোকাল dirty হলে — লোকাল থাকে, পেন্ডিং থাকে, পরের রাউন্ডে নতুন টাইমস্ট্যাম্পে আবার যায় */
  out.forEach(r=>{const s=srv[r.k],cf=!!s&&(r.d?!s.d:(!!s.d||nj(s.v)!==nj(r.v)));
    if(cf&&dirty[r.k]){retry[r.k]=1;return}
    if(r.d)delete nsh[r.k];else if(!cf)nsh[r.k]=sig(r.k,r.v)});
  for(const k in srv){const r=srv[k];
    if(isLocalK(k)||dirty[k])continue;                 // ভিউ-কী ও পেন্ডিং লোকাল বদল (ডিলিটসহ) কখনো ওভাররাইট হয় না
    const nowH=k in cur2?hs(cur2[k]):null,wasH=k in rows?hs(rows[k]):null;
    if(nowH!==wasH)continue;                           // পাঠানোর সময়ে লোকালে আবার বদলেছে → লোকালটা নতুন, পরের রাউন্ডে যাবে
    const isSG=k.slice(0,3)==='sg/';
    if(r.d){if(nowH!==null){setRow(dl2,k,null,1);if(isSG)chSG=1;else changed=1}delete nsh[k];continue}
    let val;try{val=JSON.parse(r.v)}catch(e){continue}   // শিটে হাতে ভুল JSON লিখলে সারিটা এড়িয়ে যাবে
    const cv=JSON.stringify(val),h=hs(cv);
    if(nowH!==h){setRow(dl2,k,val,0);if(isSG)chSG=1;else changed=1}
    nsh[k]=sig(k,cv)}
  const sg2=isObj(dl2.sg)?dl2.sg:{};delete dl2.sg;
  /* সাজেশন বদলালে পেজ রিলোড লাগে না — শুধু 'dl_sg' নতুন করে লিখি */
  if(chSG){applyingSG=1;try{rawSet.call(localStorage,SK,JSON.stringify(sg2))}finally{applyingSG=0}}
  if(changed){applying=1;try{rawSet.call(localStorage,DK,JSON.stringify(dl2))}finally{applying=0}}
  const c2=cfg();if(c2.url&&c2.url===c.url){Object.assign(c2,{sh:nsh,since,off,init:1,dev:c.dev});put(c2)}
  return{ok:true,changed,pushed:out.length,pulled:pn,retry:Object.keys(retry).length}}

const typing=()=>{const a=document.activeElement;return !!a&&(/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)&&a.type!=='checkbox'&&a.type!=='button'||a.isContentEditable)};
/* শিট থেকে ডাটা এলে: পেজ নিজে 'hsyncdata' ইভেন্টে preventDefault() করলে সে নিজেই জায়গায় রি-রেন্ডার করে (রিলোড নেই); না করলে আগের মতো রিলোড */
function applied(){let ev=null;try{ev=new CustomEvent('hsyncdata',{cancelable:true});window.dispatchEvent(ev)}catch(e){ev=null}
  if(ev&&ev.defaultPrevented)return;refresh()}
function refresh(){
  if(typing()){setTimeout(refresh,4000);return}
  try{const t=+sessionStorage.getItem('hs_r')||0;if(Date.now()-t<8000){setTimeout(refresh,8000);return}sessionStorage.setItem('hs_r',String(Date.now()))}catch(e){}
  location.reload()}

const PID=Math.random().toString(36).slice(2,8);let rN=0;
async function sync(manual){
  let c=cfg();
  if(!c.url||!c.token)return{ok:false,err:'URL বা টোকেন দেওয়া হয়নি'};
  if(busy){again=1;return{ok:false,err:'আগের সিঙ্ক চলছে',busy:1}}
  if(!manual&&navigator.onLine===false)return{ok:false,err:'অফলাইন',off:1};
  /* একাধিক ট্যাব/পেজ একসাথে সিঙ্ক চালালে sh/since একে অপরকে মুছে দেয় — তাই dl_sync-এ হালকা লক */
  if(c.run&&c.rid!==PID&&Date.now()-c.run<35000){sched(4000);return{ok:false,err:'আগের সিঙ্ক চলছে',busy:1}}
  c.run=Date.now();c.rid=PID;put(c);
  if(cfg().rid!==PID){sched(4000);return{ok:false,err:'আগের সিঙ্ক চলছে',busy:1}}
  busy=1;fire();let res;
  try{res=await run(c)}catch(e){res={ok:false,err:msg(e),tr:(e&&e.name==='AbortError')||(e instanceof TypeError)}}
  busy=0;
  c=cfg();
  if(c.url){c.run=0;c.lastTry=Date.now();if(res.ok){c.lastOk=c.lastTry;c.err='';c.tr=0;c.st='ok'}else{c.err=res.err;c.tr=res.tr?1:0;c.st=res.tr?'retry':'error'}put(c)}
  fire();
  if(res.changed)applied();
  if(res.ok&&res.retry&&rN++<4)sched(2000);else if(res.ok)rN=0;       // সার্ভার অন্য মান ফেরত দিলে লোকালটা নতুন টাইমস্ট্যাম্পে আবার পাঠাই (সীমিত বার)
  if(!res.ok&&res.tr)sched(30000);                                     // সাময়িক সমস্যা: নিজে থেকে আবার চেষ্টা
  if(again){again=0;sched(800)}
  return res}

function sched(ms){clearTimeout(timer);timer=setTimeout(()=>{sync()},ms)}

/* পেজ যেকোনো সময় localStorage 'dl'-এ লিখলেই ৩ সেকেন্ড পরে সিঙ্ক */
Storage.prototype.setItem=function(k,v){
  const r=rawSet.apply(this,arguments);
  if(this===localStorage&&((k===DK&&!applying)||(k===SK&&!applyingSG)))sched(3000);
  return r};

function setup(url,token){
  url=String(url||'').trim();token=String(token||'').trim();
  if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url))return{ok:false,err:'URL ঠিক নয়। https://script.google.com/…/exec ধরনের লিংক দিন'};
  if(token.length<8)return{ok:false,err:'টোকেন অন্তত ৮ অক্ষরের দিন'};
  const c=cfg();
  if(c.url!==url){c.sh={};c.since=0;c.init=0;c.off=0}      // নতুন শিট হলে নতুন করে শুরু
  c.url=url;c.token=token;c.dev=c.dev||Math.random().toString(36).slice(2,10);c.err='';c.tr=0;c.run=0;put(c);fire();return{ok:true}}
function clear(){const c=cfg();put({dev:c.dev});fire()}
function status(){
  const c=cfg(),on=!!(c.url&&c.token);let pending=0;
  if(c.url){const rows=flat(getAll()),sh=c.sh||{};for(const k in rows)if(!same(sh[k],rows[k])||(sh[k]!=null&&sh[k]!==sig(k,rows[k])&&(String(sh[k]).includes('@')||/^(meets|people|pc)(#|$)/.test(k))))pending++;for(const k in sh)if(!(k in rows)&&!isLocalK(k))pending++}
  const bz=!!busy||!!(c.run&&Date.now()-c.run<35000),offl=navigator.onLine===false;
  /* off | ok | syncing | retry | error — URL+টোকেন থাকলে কখনো 'off' নয় */
  const state=!on?'off':bz?'syncing':offl?'retry':(c.st||(c.err?(c.tr?'retry':'error'):'ok'));
  return{on,url:c.url||'',token:c.token||'',lastOk:c.lastOk||0,lastTry:c.lastTry||0,err:c.err||'',busy:bz,pending,state}}

window.hayatSync={sync,setup,clear,status,_flat:flat,_setRow:setRow};

/* কখন সিঙ্ক হবে: পেজ খুললে, অ্যাপে ফিরলে, ইন্টারনেট ফিরলে, আর খোলা থাকলে প্রতি ৯০ সেকেন্ডে */
setTimeout(()=>sync(),1500);
document.addEventListener('visibilitychange',()=>{sync()});
addEventListener('online',()=>sync());
setInterval(()=>{if(!document.hidden)sync()},90000);
})();
