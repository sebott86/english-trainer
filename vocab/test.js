// Try-out mode: open the page with #test at the end of its link. Answers are kept apart and never reach the log.
if(location.hash==='#test'){
 const P=Storage.prototype,g=P.getItem,s=P.setItem,r=P.removeItem,T='t~';
 P.getItem=function(k){return g.call(this,T+k)};P.setItem=function(k,v){s.call(this,T+k,v)};P.removeItem=function(k){r.call(this,T+k)};
 Object.defineProperty(window,'appLog',{value(){},writable:false});
 addEventListener('DOMContentLoaded',()=>{
  const d=document.createElement('div');d.style.cssText='max-width:640px;margin:12px auto;padding:12px 16px;border:2px solid currentColor;border-radius:12px;font:15px/1.5 system-ui,sans-serif';
  d.innerHTML='<b>お試しモード</b>　ここで解いた結果は記録に入りません。<br><button type="button" style="margin-top:8px;min-height:44px;padding:0 14px;border-radius:10px;border:2px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer">この端末に残っている記録を消す</button> <span role="status"></span>';
  const b=d.querySelector('button'),m=d.querySelector('span');
  b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='もう一度押すと、全員分を消します';return}
   try{for(const k of ['vocab-ka-v1','lg-Vocabulary'])r.call(localStorage,k);m.textContent='消しました'}catch(e){m.textContent='消せませんでした'}b.remove()};
  document.body.prepend(d)});
}
