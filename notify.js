/* MyHayat — একক নোটিফিকেশন ইঞ্জিন: নামাজ/রোজা/কাজ/সাক্ষাৎ/পরীক্ষা/খরচ-চেক/জিনিসের মেয়াদ/যাত্রা।
   পেজ খোলা থাকলে ঠিক সেকেন্ডে টাইমার; বন্ধ থাকলে TimestampTrigger (সমর্থিত ব্রাউজারে) + Periodic Sync + SW-এর IDB সময়সূচি।
   দৈনিক সামারি digest.js আলাদা থাকে। সব ব্যবহারকারী-দেওয়া সময় ডিভাইসের স্থানীয় সময়; নামাজের হিসাব ঢাকা (Asia/Dhaka)। */
(function(){
if(window.__hnotify)return;window.__hnotify=1;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const load=()=>{try{const o=JSON.parse(localStorage.getItem('dl')||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}};
const hm=v=>{const m=/^(\d{1,2}):(\d{2})$/.exec(v||'');return m&&+m[1]<24&&+m[2]<60?+m[1]+ +m[2]/60:null};
const T=h=>{h=((h%24)+24)%24;const m=Math.round(h*60),H=Math.floor(m/60)%24,M=m%60,p=H<4?'রাত':H<6?'ভোর':H<12?'সকাল':H<15?'দুপুর':H<17?'বিকাল':H<19?'সন্ধ্যা':'রাত';return p+' '+bn((H%12||12)+':'+pad(M))};
/* Asia/Dhaka-র কোনো তারিখ+ঘণ্টা → আসল মুহূর্ত (ডিভাইস অন্য টাইমজোনে থাকলেও ঠিক) */
function dhakaInstant(dateKey,hours){
  const[y,mo,da]=dateKey.split('-').map(Number),mins=Math.round(hours*60);
  let guess=Date.UTC(y,mo-1,da,0,mins)-6*3600e3;
  try{const f=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
    for(let i=0;i<3;i++){const p={};f.formatToParts(new Date(guess)).forEach(x=>p[x.type]=x.value);
      const seen=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute),want=Date.UTC(y,mo-1,da,0,mins);
      if(seen===want)break;guess+=want-seen}}catch(e){}
  return guess}
function dhakaToday(now){try{const p={};new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).forEach(x=>p[x.type]=x.value);return p.year+'-'+p.month+'-'+p.day}catch(e){return key(now)}}
function calc(dateKey){const[y,mo,da]=dateKey.split('-').map(Number),d=new Date(Date.UTC(y,mo-1,da));
  const r=Math.PI/180,lat=23.8103*r,lon=90.4125,N=Math.floor((d-Date.UTC(y,0,0))/864e5);
  const B=360/365*(N-81)*r,E=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=23.45*Math.sin(B)*r;
  const noon=12+6-lon/15-E/60,ha=a=>Math.acos(Math.max(-1,Math.min(1,(Math.sin(a*r)-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec)))))/r/15;
  const asr=Math.atan(1/(2+Math.tan(Math.abs(lat-dec))))/r;
  return{fajr:noon-ha(-18),noon,asr:noon+ha(asr),maghrib:noon+ha(-.833),isha:noon+ha(-18)}}
function hijri(dateKey){const[y,mo,da]=dateKey.split('-').map(Number);
  try{const p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{timeZone:'Asia/Dhaka',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date(dhakaInstant(dateKey,12))).forEach(x=>p[x.type]=+x.value);return p}catch(e){return{}}}
function dueTask(t,d,exc){
  if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(t.start||''))return 0;
  const s=new Date(t.start+'T00:00'),K=key(d),k=Math.round((new Date(K+'T00:00')-s)/864e5);if(k<0)return 0;
  const exm=(exc||{})[t.id]||{};if(Object.values(exm).includes(K))return 1;if(exm[K])return 0;
  if(t.end&&K>t.end)return 0;
  const dim=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),wd=t.wd==null?s.getDay():t.wd;
  return t.type=='once'?(t.end?true:k==0):t.type=='daily'||(t.type=='every'&&(t.n||1)>0&&k%(t.n||1)==0)||(t.type=='weekly'&&k%7==0)||
   (t.type=='wday'&&d.getDay()==wd)||(t.type=='wday2'&&d.getDay()==wd&&((k-((wd-s.getDay()+7)%7))%14==0))||
   (t.type=='monthly'&&Math.min(s.getDate(),dim)==d.getDate())||
   (t.type=='mevery'&&(t.n||1)>0&&((d.getFullYear()-s.getFullYear())*12+d.getMonth()-s.getMonth())%(t.n||1)==0&&Math.min(s.getDate(),dim)==d.getDate())||
   (t.type=='yearly'&&s.getDate()==d.getDate()&&s.getMonth()==d.getMonth())||
   (t.type=='mwday'&&d.getDay()==wd&&((t.mw||1)==-1?d.getDate()+7>dim:Math.ceil(d.getDate()/7)==(t.mw||1)))?1:0}
const addDaysKey=(K,n)=>{const[y,m,d]=K.split('-').map(Number),x=new Date(y,m-1,d+n);return key(x)};
const localInstant=(K,h)=>{const[y,m,d]=K.split('-').map(Number);return new Date(y,m-1,d,0,Math.round(h*60)).getTime()};

function build(dl,now){
  now=now||new Date();const out=[],n=now.getTime(),HOR=45;
  const push=(id,f,until,title,body,url)=>{if(f&&until>=n-864e5)out.push({id:id+'@'+f,f,until,title,body,url,tag:'hn-'+id})};
  const notif=!!dl.notif,L=dl.loc||{},dg=dl.dg||{},rz=dl.rz||{};
  let pushTok=false;try{const pf=JSON.parse(localStorage.getItem('dl_fcm')||'{}');pushTok=!!pf.token&&Notification.permission==='granted'&&Date.now()-(pf.at||0)<7*864e5}catch(e){}
  /* নামাজ + রোজা (ঢাকার তারিখ ধরে) */
  const d0=dhakaToday(now);
  for(let i=-1;i<HOR;i++){
    const K=addDaysKey(d0,i),c=calc(K),dow=new Date(K+'T12:00:00Z').getUTCDay();
    const E=[c.fajr,c.noon+.05,c.asr,c.maghrib,c.isha].map((v,j)=>{const o=hm((L.st||[])[j]);return o==null?v:o});
    const nm=['ফজর',dow==5?'জুম্মা':'যোহর','আসর','মাগরিব','এশা'],pd=(dl.pr||{})[K]||{};
    for(let j=0;j<5;j++){
      if(pd['f'+j])continue;
      const jm=(j==1&&dow==5&&hm(L.jum)!=null)?hm(L.jum):hm((L.jm||[])[j]);
      const tg=jm!=null?jm:E[j],tm=dhakaInstant(K,tg),rm=Array.isArray(L.rm)?+L.rm[j]:10;
      if(L.on&&rm>0)push('prayer-'+K+'-'+j,tm-rm*6e4,tm+30*6e4,'🔔 '+nm[j]+(jm!=null?' · জামাত':' · ওয়াক্ত'),bn(rm)+' মিনিট পরে ('+T(tg)+')','namaz.html');
      else if(notif||L.on)push('prayerx-'+K+'-'+j,tm,tm+30*6e4,'🕌 '+nm[j]+' নামাজের সময় হয়েছে',T(tg),'namaz.html');
    }
    const ram=hijri(K).m==9||!!dl.rm||(+rz.on===1);
    if(ram&&notif&&!(+rz.on===1&&pushTok)){
      const sh=+rz.on===1?(rz.sh==null?30:+rz.sh):10;
      if(sh>0)push('sehri-'+K,dhakaInstant(K,E[0])-sh*6e4,dhakaInstant(K,E[0])+10*6e4,'🌙 সেহরি শেষ হতে '+bn(sh)+' মিনিট বাকি','সেহরি শেষ '+T(E[0]),'roza.html');
      if(!(+rz.on===1&&+rz.ift===0))push('iftar-'+K,dhakaInstant(K,E[3]),dhakaInstant(K,E[3])+30*6e4,'🌅 ইফতারের সময় হয়েছে',T(E[3]),'roza.html');
    }
  }
  if(!notif)return out.sort((a,b)=>a.f-b.f);
  /* কাজ */
  const tkOn=dg.tk!==0,lead=(+dg.lead>=0&&+dg.lead<=120)?+dg.lead:0;
  (Array.isArray(dl.tasks)?dl.tasks:[]).forEach(t=>{
    const th=hm(t.time);if(th==null)return;
    const rm=t.rm!=null?+t.rm:(tkOn?lead:null);if(rm==null||!(rm>=0))return;
    for(let i=-2;i<HOR;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),K=key(d);
      if(!dueTask(t,d,dl.exc))continue;
      if(((dl.done||{})[K]||{})[t.id]||((dl.skip||{})[K]||{})[t.id])continue;
      const tm=localInstant(K,th);
      push('task-'+t.id+'-'+K,tm-rm*6e4,tm+30*6e4,'⏰ কাজ: '+t.title,(t.note?t.note+' · ':'')+'সময় '+t.time+(rm?' · '+bn(rm>=1440?rm/1440+' দিন':rm>=60?rm/60+' ঘণ্টা':rm+' মিনিট')+' আগে':''),'tasks.html');
    }});
  /* সাক্ষাৎ: ১ ঘণ্টা আগে ও ঠিক সময়ে (সময় না থাকলে সকাল ৯টা) */
  const ppl={};(Array.isArray(dl.people)?dl.people:[]).forEach(p=>{if(p&&p.id!=null)ppl[p.id]=p.name||''});
  (Array.isArray(dl.meets)?dl.meets:[]).forEach(m=>{
    if(!m||m.fin||!/^\d{4}-\d{2}-\d{2}$/.test(m.date||''))return;
    const th=hm(m.time),tm=localInstant(m.date,th==null?9:th),who=ppl[m.pid]||'সাক্ষাৎ';
    const body=[m.time?'সময় '+m.time:'',m.place||''].filter(Boolean).join(' · ');
    if(th!=null)push('meet1h-'+m.id+'-'+m.date,tm-36e5,tm+30*6e4,'🤝 ১ ঘণ্টা পরে সাক্ষাৎ: '+who,body,'tasks.html#meet');
    push('meet-'+m.id+'-'+m.date,tm,tm+30*6e4,'🤝 সাক্ষাৎ: '+who,body,'tasks.html#meet')});
  /* পরীক্ষা */
  (((dl.st||{}).exams)||[]).forEach(e=>{const th=hm(e.t);if(th==null||!/^\d{4}-\d{2}-\d{2}$/.test(e.d||'')||((dl.done||{})[e.d]||{})['ex'+e.id])return;
    const tm=localInstant(e.d,th);push('exam-'+e.id+'-'+e.d,tm,tm+30*6e4,'🎓 পরীক্ষা শুরু হচ্ছে: '+e.n,'আজ '+e.t+'-এ পরীক্ষা'+(e.r?' · রুম '+e.r:''),'study.html')});
  /* রাতের খরচ-চেক */
  const xt=hm(dl.xt)==null?21:hm(dl.xt);
  for(let i=0;i<HOR;i++){const K=addDaysKey(key(now),i);if(dl.xc===K&&i===0)continue;
    push('expense-'+K,localInstant(K,xt),localInstant(K,24)-1,'💸 আজ কোনো খরচের হিসাব আছে?','হিসাব যোগ করতে ট্যাপ করুন','hisab.html')}
  /* জিনিসের মেয়াদ: ৭ দিন আগে, ১ দিন আগে, শেষের দিন — সকাল ৯টা */
  (Array.isArray(dl.items)?dl.items:[]).forEach(it=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(it.end||''))return;
    [[7,'৭ দিন বাকি'],[1,'আগামীকাল শেষ'],[0,'আজই শেষ']].forEach(([off,lab])=>{
      const K=addDaysKey(it.end,-off);push('item-'+it.id+'-'+off,localInstant(K,9),localInstant(K,24)-1,'📦 '+it.name+' — মেয়াদ '+lab,'মেয়াদ শেষ '+it.end,'items.html')})});
  /* যাত্রা/ব্যাগ: ২ দিন আগে থেকে যাত্রার দিন, সকাল ৯টা, প্যাকিং বাকি থাকলে */
  (Array.isArray(dl.bags)?dl.bags:[]).forEach(b=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(b.dt||'')||!Array.isArray(b.it)||!b.it.length)return;
    const done=b.it.filter(x=>x.k).length;if(done===b.it.length)return;
    [2,1,0].forEach(off=>{const K=addDaysKey(b.dt,-off);
      push('trip-'+b.id+'-'+off,localInstant(K,9),localInstant(K,24)-1,(b.ic||'🎒')+' '+b.n,(off===0?'আজই যাত্রা':off===1?'আগামীকাল যাত্রা':'আর ২ দিন বাকি')+', '+bn(Math.round(done/b.it.length*100))+'% প্যাক হয়েছে — '+bn(b.it.length-done)+'টি বাকি','bags.html')})});
  return out.sort((a,b)=>a.f-b.f);
}

/* ---------- চালানো ---------- */
const DB=()=>new Promise((res,rej)=>{const q=indexedDB.open('hayat-n',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
const dbGet=k=>DB().then(d=>new Promise(res=>{const r=d.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})).catch(()=>null);
const dbPut=(k,v)=>DB().then(d=>new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})).catch(()=>0);
let fired={};try{fired=JSON.parse(localStorage.getItem('dl_nfired')||'{}')||{}}catch(e){}
const saveFired=()=>{const n=Date.now();for(const k in fired)if(n-fired[k]>60*864e5)delete fired[k];
  try{localStorage.setItem('dl_nfired',JSON.stringify(fired))}catch(e){}dbPut('nfired',fired)};
let events=[],timer=0,lastTz='',refreshing=false,refreshQueued=false;
async function show(ev){
  if(!window.Notification||Notification.permission!=='granted')return false;
  const o={body:ev.body,icon:'icon-512.png',badge:'badge-96.png',tag:ev.tag,renotify:false,vibrate:[200,100,200],data:{url:ev.url}};
  try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
    if(r){await r.showNotification(ev.title,o);return true}}catch(e){}
  try{new Notification(ev.title,o);return true}catch(e){return false}}
async function tick(){
  const idbF=await dbGet('nfired');if(idbF)Object.assign(fired,idbF);
  const n=Date.now();
  for(const ev of events){
    if(ev.f>n)break;
    if(n<=ev.until&&!fired[ev.id]){if(await show(ev)){fired[ev.id]=n;saveFired()}}
  }
  arm();
}
function arm(){
  clearTimeout(timer);const n=Date.now();
  const next=events.find(e=>e.f>n&&!fired[e.id]);
  if(next)timer=setTimeout(()=>{tick().then(()=>setTimeout(refresh,50))},Math.max(0,Math.min(next.f-n+30,2147000000)));
}
async function refresh(){
  if(refreshing){refreshQueued=true;return}refreshing=true;
  try{
    const dl=load();events=build(dl,new Date());
    const idbF=await dbGet('nfired');if(idbF)Object.assign(fired,idbF);
    /* SW-এর জন্য সময়সূচি + নামাজের সেটিংস (dyn fallback) */
    dbPut('nsched',events.filter(e=>e.until>Date.now()-864e5));
    dbPut('locset',{loc:dl.loc||{},pr:dl.pr||{}});
    /* TimestampTrigger: আগামী ১৪ দিনের সর্বোচ্চ ৬০টি, পুরোনো বাতিল */
    try{
      const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
      if(reg){
        if(reg.periodicSync&&window.Notification&&Notification.permission==='granted'){
          reg.periodicSync.register('namaz-rem',{minInterval:15*60*1000}).catch(()=>{});
          reg.periodicSync.register('hayat-digest',{minInterval:36e5}).catch(()=>{});
        }
        if(window.Notification&&Notification.permission==='granted'&&typeof TimestampTrigger!=='undefined'){
          const soon=events.filter(e=>e.f>Date.now()&&e.f<Date.now()+14*864e5&&!fired[e.id]).slice(0,60);
          const ids=new Set(soon.map(e=>e.tag));
          try{(await reg.getNotifications({includeTriggered:true})).forEach(x=>{
            if(x.tag&&(x.tag.indexOf('hn-')===0||x.tag.indexOf('nr-')===0)&&!ids.has(x.tag))x.close()})}catch(e){}
          for(const ev of soon)try{await reg.showNotification(ev.title,{body:ev.body,icon:'icon-512.png',badge:'badge-96.png',tag:ev.tag,data:{url:ev.url},showTrigger:new TimestampTrigger(ev.f)})}catch(e){}
        }
        if(reg.active)reg.active.postMessage({type:'namaz-check'});
      }
    }catch(e){}
    await tick();
  }catch(e){}finally{refreshing=false;if(refreshQueued){refreshQueued=false;setTimeout(refresh,30)}}
}
let deb=0;const soon=()=>{clearTimeout(deb);deb=setTimeout(refresh,350)};
/* ডেটা বদলালেই নতুন করে শিডিউল */
try{const rs=Storage.prototype.setItem;Storage.prototype.setItem=function(k){const r=rs.apply(this,arguments);
  if(this===localStorage&&(k==='dl'||k==='dl_fcm'))soon();return r}}catch(e){}
addEventListener('storage',e=>{if(e.key==='dl'||e.key==='dl_fcm')soon()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
addEventListener('focus',refresh);addEventListener('pageshow',refresh);addEventListener('online',refresh);
try{if(navigator.permissions&&navigator.permissions.query)navigator.permissions.query({name:'notifications'}).then(p=>{p.onchange=refresh}).catch(()=>{})}catch(e){}
setInterval(()=>{const tz=Intl.DateTimeFormat().resolvedOptions().timeZone+'|'+new Date().getTimezoneOffset();
  if(lastTz&&tz!==lastTz)refresh();lastTz=tz;tick()},20000);
window.HayatNotifyEngine={build,dueTask,dhakaInstant,refresh,
  next:()=>events.find(e=>e.f>Date.now()&&!fired[e.id])||null,
  events:()=>events.slice()};
refresh();
})();
