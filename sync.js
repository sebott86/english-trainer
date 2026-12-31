// Sends results to the family's own private Google Sheet. The passphrase is typed on each phone and is never in this file.
// Results wait on the phone until the sheet has confirmed them.
{
const URL_='https://script.google.com/macros/s/AKfycbzNM6fsKibplY4ZOS02avdgVcFMFklpPk6zKwjQJVKcTeWNeo9VidXW5PyK8ER9TPTJ/exec';
const Q='sync-q',C='sync-cfg',off=location.hash==='#test';
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const id=()=>Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
const s=window.sync={url:window.SYNC_URL||URL_,error:'',last:0,on:()=>!!(s.url&&J(C,{}).key),waiting:()=>J(Q,[]).length,change:()=>{}};
const post=(o,keep)=>fetch(s.url,{method:'POST',body:JSON.stringify(o),keepalive:!!keep,redirect:'follow'}).then(r=>r.json());
let busy=null,tm=null;
s.add=r=>{if(off||!s.url)return;const q=J(Q,[]);q.push(Object.assign({id:id(),t:Date.now()},r));W(Q,q.slice(-5000));clearTimeout(tm);tm=setTimeout(s.flush,2500);s.change()};
s.flush=()=>{if(busy)return busy;if(off||!s.on()||!s.waiting())return Promise.resolve();
 const part=J(Q,[]).slice(0,200),small=JSON.stringify(part).length<5e4;
 return busy=post({key:J(C,{}).key,op:'add',rows:part},small).then(a=>{if(!a.ok)throw Error(a.error);const sent=new Set(part.map(r=>r.id));W(Q,J(Q,[]).filter(r=>!sent.has(r.id)));s.error='';s.last=Date.now()})
  .then(()=>true,e=>{s.error=['key','wait','busy','format'].includes(e.message)?e.message:'net';if(s.error==='key'){const c=J(C,{});delete c.key;W(C,c)}return false}).then(ok=>{busy=null;s.change();if(ok&&s.waiting())return s.flush()})};
s.connect=async key=>{const a=await post({key,op:'check'});if(!a.ok)throw Error(a.error);const c=J(C,{}),first=!c.key;W(C,{...c,key});s.error='';
 if(first&&!c.moved){const v=J('vocab-ka-v1',{}),q=J(Q,[]),had=new Set(q.map(r=>r.u+r.item)),t=Date.now();
  for(const u of ['K','A'])for(const [f,res] of [['known','Got it'],['weak','Not yet']])for(const i in ((v[u]||{})[f]||{})){const w=(window.WORDS||{})[i];if(w&&!had.has(u+w))q.push({id:id(),t,u,app:'単語',item:w,mode:'つなぐ前の記録',res})}
  W(Q,q);W(C,{key,moved:1})}
 return s.flush()};
s.restore=async u=>{await s.flush();const a=await post({key:J(C,{}).key,op:'get',u});if(!a.ok)throw Error(a.error);const back={};for(const i in window.WORDS||{})back[window.WORDS[i]]=i;
 const v=J('vocab-ka-v1',{}),m=v[u]||(v[u]={known:{},weak:{}});let n=0;for(const w in a.words){const i=back[w];if(!i)continue;delete m.known[i];delete m.weak[i];m[a.words[w]?'known':'weak'][i]=1;n++}W('vocab-ka-v1',v);return n};
addEventListener('online',s.flush);document.addEventListener('visibilitychange',()=>{s.flush()});
(window.recordStore?window.recordStore.ready:Promise.resolve()).then(()=>s.flush());
}
