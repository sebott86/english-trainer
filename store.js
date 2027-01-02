// Keeps a second copy of the records in IndexedDB, and puts it back if localStorage comes up empty.
// Load this before anything else on every page. window.recordStore reports what works on this device.
{
const KEYS=['quick-ka-v1','vocab-ka-v1','story-ka-v1','part2-ka-v1','write-ka-v1','lg-Vocabulary','sync-q','sync-cfg'],M='store-meta';
const st=window.recordStore={ls:'ok',idb:'waiting',restored:false,keys:KEYS,home:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
let L=null;
try{L=window.localStorage;L.setItem('store-test','1');if(L.getItem('store-test')!=='1')throw Error('empty');L.removeItem('store-test')}catch(e){st.ls=e.name||'error';L=null}
const P=Storage.prototype,get=P.getItem,set=P.setItem;
// What was here before the page's own script ran: a page writes an empty record at once, which must never replace the copy.
const before={};for(const k of KEYS)before[k]=L&&get.call(L,k);
let synced=false;
const open=new Promise((ok,no)=>{try{const r=indexedDB.open('english-trainer',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);setTimeout(()=>no(Error('timeout')),6000)}catch(e){no(e)}});
const put=(k,v)=>open.then(d=>new Promise((ok,no)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)}));
const read=k=>open.then(d=>new Promise((ok,no)=>{const r=d.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
P.setItem=function(k,v){set.call(this,k,v);if(synced&&this===L&&KEYS.includes(k))put(k,String(v)).catch(()=>{})};
navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{});
st.ready=(async()=>{
 try{
  let back=0;
  for(const k of KEYS){const c=await read(k);
   if(L&&!before[k]&&c){set.call(L,k,c);back++}else{const h=L&&get.call(L,k);if(h&&h!==c)await put(k,h)}}
  const now=new Date().toISOString(),m=(await read(M))||{first:now,opens:0};m.opens++;m.last=now;await put(M,m);
  const l=L?JSON.parse(get.call(L,M)||'null')||{first:now,opens:0}:null;if(l){l.opens++;set.call(L,M,JSON.stringify(l))}
  st.idb='ok';st.opensDb=m.opens;st.opensLs=l?l.opens:0;st.first=m.first;
  if(back){st.restored=true;let once;try{once=sessionStorage.getItem('store-back');sessionStorage.setItem('store-back','1')}catch(e){once='1'}
   if(!once&&!document.getElementById('state')){location.reload();return st}}
  else try{sessionStorage.removeItem('store-back')}catch(e){}
  synced=true;for(const k of KEYS){const h=L&&get.call(L,k);if(h)await put(k,h)}
 }catch(e){st.idb=e.name==='Error'?e.message:e.name||'error'}
 return st})();
addEventListener('DOMContentLoaded',()=>{if(st.ls==='ok')return;
 const d=document.createElement('p');d.lang='ja';d.style.cssText='margin:0;padding:12px 16px;background:#d3322a;color:#fff;font:15px/1.5 system-ui,sans-serif';d.textContent='この開き方では記録が残りません（'+st.ls+'）。この画面の写真をお父さんに送ってください。';document.body.prepend(d)});
}
