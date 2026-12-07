/* Hayat — PWA সেটআপ। প্রতিটি পেজের শেষে <script src="pwa.js"></script> যোগ করুন (হোম পেজসহ)।
   কাজ: manifest/আইকন যোগ, service worker চালু, আর "ইনস্টল করুন" বাটন দেখানো। */
(function(){
const H=document.head;
function add(t,a){const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);H.appendChild(e)}
const L=window.L||(s=>s);

/* সব পেজের নোটিফিকেশন এক জায়গা দিয়ে: Android-এ new Notification() কাজ করে না, তাই service worker ব্যবহার করে। */
window.hayatNotify=function(t,o){
  if(!window.Notification||Notification.permission!=='granted')return;
  o=typeof o==='string'?{body:o}:(o||{});
  o.icon=o.icon||'icon-512.png';o.tag=o.tag||t;o.data=o.data||{url:'index.html'};
  const fb=()=>{try{new Notification(t,o)}catch(e){}};
  if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification(t,o):fb()).catch(fb);else fb();
};

/* আজকের পরীক্ষা: দেওয়া সময়ে নোটিফিকেশন (পেজ/অ্যাপ চালু থাকলে; একই পরীক্ষায় একবারই) */
(function(){try{
 const dl=JSON.parse(localStorage.getItem('dl')||'{}'),exs=((dl.st||{}).exams)||[];
 const now=new Date(),K=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
 let sent={};try{sent=JSON.parse(localStorage.getItem('dl_exnotified')||'{}')||{}}catch(e){}
 exs.filter(e=>e.d===K&&/^\d\d:\d\d$/.test(e.t||'')).forEach(e=>{
  const at=new Date(K+'T'+e.t+':00').getTime(),wait=at-Date.now(),id=e.id+'_'+K;
  if(sent[id])return;
  const fire=()=>{sent[id]=1;try{localStorage.setItem('dl_exnotified',JSON.stringify(sent))}catch(x){}
   window.hayatNotify('🎓 পরীক্ষা শুরু হচ্ছে: '+e.n,{body:'আজ '+e.t+'-এ পরীক্ষা'+(e.r?' · রুম '+e.r:''),tag:'exam-'+id,data:{url:'study.html'}})};
  if(wait>0&&wait<864e5)setTimeout(fire,wait);
  else if(wait<=0&&wait>-5*60000)fire();
 });
}catch(e){}})();

if(!document.querySelector('link[rel="manifest"]'))add('link',{rel:'manifest',href:'manifest.json'});
if(!document.querySelector('meta[name="theme-color"]'))add('meta',{name:'theme-color',content:'#B8892B'});
add('meta',{name:'mobile-web-app-capable',content:'yes'});
add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
add('meta',{name:'apple-mobile-web-app-title',content:'Hayat'});
add('meta',{name:'apple-mobile-web-app-status-bar-style',content:'black-translucent'});
add('link',{rel:'apple-touch-icon',href:'icon-512.png'});
add('link',{rel:'icon',type:'image/png',href:'icon-512.png'});

if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  /* নতুন sw.js পেলে নিজে একবার রিলোড (টাইপ করার সময় নয়), আর পেজ ফোকাসে এলে নতুন সংস্করণ আছে কিনা দেখা */
  const hadCtl=!!navigator.serviceWorker.controller;let rl=false;
  const typing=()=>{const a=document.activeElement;return !!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox'};
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadCtl||rl||typing())return;rl=true;location.reload()});
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{
    try{const nv=performance.getEntriesByType('navigation')[0],c=navigator.serviceWorker.controller||r.active;if(nv&&nv.type==='reload'&&c)c.postMessage({type:'refresh-all'})}catch(e){}   // ব্যাকআপ সংকেত: শুধু মেসেজ, কোনো রিলোড নয়, তাই লুপ নেই
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});
  }).catch(()=>{}));
}

/* প্রিমিয়াম পপআপ (confirm/alert-এর বদলে) — যে পেজে আলাদা করে যোগ করা নেই সেখানে নিজে লোড করে */
if(!window.hconfirm)add('script',{src:'dialog.js'});

/* দৈনিক সামারি ও রাতের রিমাইন্ডার */
add('script',{src:'digest.js',defer:''});

/* পুশ নোটিফিকেশন (Firebase) — অ্যাপ বন্ধ থাকলেও */
add('script',{src:'push.js',defer:''});

/* গুগল শিট সিঙ্ক (সেটিং থেকে URL ও টোকেন দিলে চালু হয়) */
add('script',{src:'sync.js',defer:''});

/* ইনস্টল বাটন (Android/Chrome/Edge)। iOS-এ Safari → শেয়ার → "Add to Home Screen" */
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let dp=null;
function dismissed(){try{return localStorage.getItem('pwaX')==='1'}catch(e){return false}}
addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();dp=e;
  if(standalone||dismissed())return;
  const b=document.createElement('div');
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:99;display:flex;align-items:center;gap:10px;padding:10px 12px 10px 16px;border-radius:99px;background:#2B2118;color:#F6EDD8;border:1px solid #E0B84F;box-shadow:0 10px 30px -8px rgba(0,0,0,.5);font:600 14px "Noto Serif Bengali",Inter,serif;max-width:calc(100vw - 24px)';
  b.innerHTML='<span></span><button style="border:0;border-radius:99px;padding:7px 16px;background:linear-gradient(90deg,#E0B84F,#F2D88A);color:#1A1304;font:inherit;cursor:pointer"></button><button aria-label="x" style="border:0;background:transparent;color:#B3A68B;font-size:18px;cursor:pointer;padding:0 6px">✕</button>';
  const[s,i,x]=b.children;
  s.textContent=L('অ্যাপ হিসেবে ইনস্টল করুন');i.textContent=L('ইনস্টল');
  i.onclick=async()=>{b.remove();dp.prompt();try{await dp.userChoice}catch(_){}dp=null};
  x.onclick=()=>{b.remove();try{localStorage.setItem('pwaX','1')}catch(_){}};
  document.body.appendChild(b);
});
addEventListener('appinstalled',()=>{const b=document.querySelector('body>div[style*="z-index:99"]');if(b)b.remove()});
})();
/* কাজের রিমাইন্ডার: সময় দেওয়া কাজে rm মিনিট আগে নোটিফিকেশন (পেজ/অ্যাপ চালু থাকলে) */
(function(){try{
var dl=JSON.parse(localStorage.getItem('dl')||'{}'),tasks=dl.tasks||[],now=new Date();
var key=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
var sent={};try{sent=JSON.parse(localStorage.getItem('dl_rmnotified')||'{}')}catch(e){}
tasks.forEach(function(t){
 if(!t||t.rm==null||!t.time||!/^\d{1,2}:\d{2}$/.test(t.time))return;
 var base=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 for(var off=0;off<=1;off++){
  var d=new Date(base.getTime()+off*864e5),k=key(d),s=new Date((t.start||k)+'T00:00');
  if(k<(t.start||k))continue; if(t.end&&k>t.end)continue;
  var due=t.type=='once'?(t.end?true:k==t.start):t.type=='daily'||(t.type=='weekly'&&Math.round((d-s)/864e5)%7==0)||((t.type=='wday'||t.type=='wday2')&&d.getDay()==(t.wd==null?s.getDay():t.wd))||(t.type=='monthly'&&s.getDate()==d.getDate())||(t.type=='yearly'&&s.getDate()==d.getDate()&&s.getMonth()==d.getMonth());
  if(!due)continue;
  var p=t.time.split(':'),at=new Date(d.getFullYear(),d.getMonth(),d.getDate(),+p[0],+p[1]).getTime()-t.rm*6e4;
  var id=t.id+'|'+k+'|'+t.rm; if(sent[id])continue;
  var fire=function(){sent[id]=1;try{localStorage.setItem('dl_rmnotified',JSON.stringify(sent))}catch(e){}
   if(window.hayatNotify)window.hayatNotify('⏰ কাজ: '+t.title,(t.note?t.note+' · ':'')+'সময় '+t.time,'tasks.html')};
  var wait=at-Date.now();
  if(wait>0&&wait<864e5)setTimeout(fire,wait);
  else if(wait<=0&&wait>-3e5)fire();
 }
});
}catch(e){}})();
/* নামাজের রিমাইন্ডার সময়সূচি: আগে শুধু namaz.html খুললেই ৩ দিনের সময়সূচি তৈরি হতো, তাই ওই পেজ না খুললে কয়েক দিন পর নোটিফিকেশন বন্ধ হয়ে যেত।
   এখন প্রতিটি পেজ থেকেই এক বছরের সময়সূচি IndexedDB-তে হালনাগাদ হয়। */
(function(){try{
var dl=JSON.parse(localStorage.getItem('dl')||'{}'),L=dl.loc||{};
if(!L.on)return;
var bn=function(n){return String(n).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'[d]})};
var key=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
var hm=function(v){var m=/^(\d{1,2}):(\d{2})$/.exec(v||'');return m&&+m[1]<24&&+m[2]<60?+m[1]+m[2]/60:null};
var T=function(h){h=((h%24)+24)%24;var m=Math.round(h*60),H=Math.floor(m/60)%24,M=m%60,p=H<4?'রাত':H<6?'ভোর':H<12?'সকাল':H<15?'দুপুর':H<17?'বিকাল':H<19?'সন্ধ্যা':'রাত';return p+' '+bn((H%12||12)+':'+String(M).padStart(2,'0'))};
function calc(d){var r=Math.PI/180,lat=23.8103*r,lon=90.4125,N=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);
var B=360/365*(N-81)*r,E=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=23.45*Math.sin(B)*r;
var noon=12+6-lon/15-E/60;
var ha=function(a){return Math.acos((Math.sin(a*r)-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec)))/r/15};
var asr=Math.atan(1/(2+Math.tan(Math.abs(lat-dec))))/r;
return{fajr:noon-ha(-18),noon:noon,asr:noon+ha(asr),maghrib:noon+ha(-.833),isha:noon+ha(-18)}}
var st=Array.isArray(L.st)?L.st:[],jm=Array.isArray(L.jm)?L.jm:[],rm=Array.isArray(L.rm)?L.rm:[10,10,10,10,10];
var items=[],now=new Date(),n=now.getTime();
for(var dI=0;dI<365;dI++){
 var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+dI),K=key(d),c=calc(d);
 var E=[c.fajr,c.noon+.05,c.asr,c.maghrib,c.isha].map(function(v,i){var o=hm(st[i]);return o==null?v:o});
 var pd=(dl.pr||{})[K]||{},mid=d.getTime(),nm=['ফজর',d.getDay()==5?'জুম্মা':'যোহর','আসর','মাগরিব','এশা'];
 for(var i=0;i<5;i++){var r=+rm[i];if(!(r>0)||pd['f'+i])continue;
  var j=(i==1&&d.getDay()==5&&hm(L.jum)!=null)?hm(L.jum):hm(jm[i]);
  var tg=j!=null?j:E[i],tm=mid+Math.round(tg*60)*6e4;if(tm<=n)continue;
  items.push({id:K+'-'+i,f:tm-r*6e4,tm:tm,t:nm[i]+(j!=null?' · জামাত':' · ওয়াক্ত'),tg:T(tg)});}}
var idb=function(){return new Promise(function(res,rej){var q=indexedDB.open('hayat-n',1);q.onupgradeneeded=function(){q.result.createObjectStore('kv')};q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)}})};
var idbSet=function(k,v){return idb().then(function(d){return new Promise(function(res,rej){var t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=function(){res()};t.onerror=function(){rej(t.error)}})})};
idbSet('locset',{loc:L,pr:dl.pr||{}}).then(function(){return idbSet('sched',items)}).then(function(){
 if(!navigator.serviceWorker||!navigator.serviceWorker.getRegistration)return;
 return navigator.serviceWorker.getRegistration().then(function(reg){
  if(!reg)return;
  if(reg.periodicSync)reg.periodicSync.register('namaz-rem',{minInterval:15*60*1000}).catch(function(){});
  if(window.Notification&&Notification.permission==='granted'&&typeof TimestampTrigger!=='undefined'){
   var ids=new Set(items.map(function(x){return 'nr-'+x.id}));
   reg.getNotifications({includeTriggered:true}).then(function(ns){ns.forEach(function(x){if(x.tag&&x.tag.indexOf('nr-')==0&&!ids.has(x.tag))x.close()})}).catch(function(){});
   items.forEach(function(x){if(x.f>n)reg.showNotification('🔔 '+x.t,{body:bn(Math.round((x.tm-x.f)/6e4))+' মিনিট পরে ('+x.tg+')',tag:'nr-'+x.id,icon:'icon-512.png',badge:'badge-96.png',data:{url:'namaz.html'},showTrigger:new TimestampTrigger(x.f)}).catch(function(){})});
  }
  if(reg.active)reg.active.postMessage({type:'namaz-check'});
 });
}).catch(function(){});
}catch(e){}})();
