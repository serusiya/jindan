'use strict';
/** 火焰標題；裝置不支援、或讀者設定減少動態效果時，留著漸層文字。 */
function fire(){
  const box=$('.ttl-fire');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  try{
    const cv=document.createElement('canvas'),d=Math.min(2,Math.max(1,devicePixelRatio||1));
    cv.setAttribute('aria-hidden','true');
    const ft=new FireText(cv,{glyphs:FIRE_GLYPHS,background:'none',width:Math.round(240*d),height:Math.round(78*d),em:38*d,baseY:0.68,intensity:0.62});
    cv.addEventListener('webglcontextlost',()=>{ft.stop();cv.remove();box.classList.remove('on')});
    box.appendChild(cv);box.classList.add('on');ft.renderFrame(0);ft.play(true,()=>document.hidden);
  }catch(e){box.classList.remove('on')}
}
(async()=>{
  fire();
  $('#sub').textContent=INFO.subtitle||'';
  $('#intro').innerHTML=(INFO.intro||[]).map(p=>'<p>'+esc(p)+'</p>').join('');
  const last=mem.get('last'),go=$('#go');let vol=null,first=null,at=null;
  await allChapters(L=>{
    $('#toc').insertAdjacentHTML('beforeend',L.map(c=>{
      const h=c.vol&&c.vol!==vol?'<h2>'+esc(c.vol)+'</h2>':'';vol=c.vol||vol;
      first=first||c;if(last&&last.n===c.n)at=c;
      return h+'<a class="ch" href="'+url(c)+'"><span class="no">'+esc(c.no)+'</span><span class="t">'+esc(c.title)+'</span></a>';
    }).join(''));
  });
  const c=at||first;
  if(c){go.href=url(c)+(at?'&r=1':'');go.textContent=at?'繼續看：'+c.no+'　'+c.title+' ▶':'從頭開始看 ▶';go.hidden=false}
  else $('#toc').innerHTML='<p class="sub">第一章還在寫。</p>';
})();
