const API='https://www.numberlookup.top';
let tok=null,exp=0; const cache=new Map();
async function token(){
 if(tok&&exp>Date.now()+30000)return tok;
 const r=await fetch(API+'/api/client-token',{headers:{'User-Agent':'MyHayat/1.0 (+https://myhayat.vercel.app)','Accept':'application/json'}});
 if(!r.ok)throw new Error('token '+r.status);
 const j=await r.json(); if(!j.token)throw new Error('no token');
 tok=j.token; exp=Date.now()+((j.expiresIn||600)*1000); return tok;
}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','s-maxage=3600, stale-while-revalidate=86400');
 const raw=String((req.query&&req.query.number)||'').replace(/[\s\-()]/g,'');
 const bd=/^01[3-9]\d{8}$/.test(raw), intl=/^\+\d{7,15}$/.test(raw);
 if(!bd&&!intl)return res.status(400).json({ok:false,error:'invalid number'});
 const key=raw;
 if(cache.has(key))return res.status(200).json(cache.get(key));
 try{
  const t=await token();
  const url=bd?API+'/api/lookup':API+'/api/lookup-international';
  const payload=bd?{number:raw}:{e164:raw};
  const r=await fetch(url,{method:'POST',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json','User-Agent':'MyHayat/1.0 (+https://myhayat.vercel.app)','Accept':'application/json'},body:JSON.stringify(payload)});
  if(!r.ok)throw new Error('upstream '+r.status);
  const j=await r.json(); const d=(j&&(j.data||j.result))||j;
  const pick={};
  ['name','caller_name','callerName','carrier','operator','carrier_code','country','country_name','location','region','city','type','number_type','line_type','international_format','e164','formatted','national_format','valid'].forEach(k=>{if(d&&d[k]!=null)pick[k]=d[k]});
  const out={ok:true,source:'numberlookup.top',data:pick};
  cache.set(key,out);
  return res.status(200).json(out);
 }catch(e){
  return res.status(502).json({ok:false,error:String(e.message||e)});
 }
};
