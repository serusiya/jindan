'use strict';
/* ---------- 設定 ---------- */
const SIZES=[16,18,20,22,25];
const st=Object.assign({size:1,theme:'paper',terms:'on'},mem.get('set')||{});
function apply(){
  const d=document.documentElement;
  d.style.setProperty('--fs',SIZES[st.size]+'px');d.dataset.theme=st.theme;d.dataset.terms=st.terms;
  document.querySelectorAll('[data-theme],[data-terms]').forEach(b=>{if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',String((b.dataset.theme||b.dataset.terms)===(b.dataset.theme?st.theme:st.terms)))});
  mem.set('set',st);
}
$('#set-btn').onclick=()=>{const s=$('#set');s.hidden=!s.hidden;$('#set-btn').setAttribute('aria-expanded',String(!s.hidden))};
$('#set').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.size)st.size=Math.max(0,Math.min(SIZES.length-1,st.size+ +b.dataset.size));
  if(b.dataset.theme)st.theme=b.dataset.theme;
  if(b.dataset.terms)st.terms=b.dataset.terms;
  apply();
};
apply();

/* ---------- 正文 ----------
 * 空一行分段。單獨一行 *** 是換場。> 開頭是章末的帳。**粗體**。
 * [[名詞]] 或 [[名詞|正文裡的寫法]] 會加底線，點了出小卡。 */
function inline(s,terms){
  return esc(s)
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,k,t)=>terms[k]?'<span class="term" role="button" tabindex="0" data-k="'+k+'">'+(t||k)+'</span>':(t||k))
    .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
}
function render(src,terms){
  return src.replace(/\r/g,'').trim().split(/\n\s*\n/).map(p=>{
    if(/^\*{3,}$/.test(p.trim()))return '<div class="brk" aria-hidden="true">＊</div>';
    const L=p.split('\n');
    if(L.every(l=>l.startsWith('>')))return '<div class="ledger">'+L.map(l=>'<p>'+inline(l.replace(/^>\s?/,''),terms)+'</p>').join('')+'</div>';
    return '<p>'+L.map(l=>inline(l,terms)).join('<br>')+'</p>';
  }).join('');
}

/* ---------- 名詞小卡 ---------- */
let TERMS={},from=null;
function openCard(el){
  const k=el.dataset.k,t=TERMS[k];if(!t)return;from=el;
  $('#card-img').innerHTML=t.img?'<img class="'+(t.item?'item':'face')+'" src="'+esc(t.img)+'" alt="">':'';
  $('#card-name').textContent=k;$('#card-text').textContent=t.text;
  $('#card-bd').hidden=false;$('#card-x').focus({preventScroll:true});
}
function closeCard(){if($('#card-bd').hidden)return;$('#card-bd').hidden=true;if(from)from.focus({preventScroll:true})}
$('#text').addEventListener('click',e=>{const t=e.target.closest('.term');if(t&&st.terms==='on')openCard(t)});
$('#text').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('term')&&st.terms==='on'){e.preventDefault();openCard(e.target)}});
$('#card-bd').onclick=e=>{if(e.target.id==='card-bd'||e.target.id==='card-x')closeCard()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeCard()});

/* ---------- 開啟這一章 ---------- */
(async()=>{
  const q=new URLSearchParams(location.search),n=parseInt(q.get('c'),10)||1,c=await chapter(n);
  if(!c){$('#text').innerHTML='<p>這一章還沒有發表。</p>';$('#pn').innerHTML='<a class="btn" href="index.html">回目錄</a>';return}
  TERMS=c.terms||{};
  document.title=c.no+'　'+c.title+'｜金丹事情';
  $('#bar-t').textContent=c.title;$('#ch-no').textContent=c.no;$('#ch-title').textContent=c.title;
  $('#text').innerHTML=render(c.text,TERMS);
  const top=()=>document.documentElement.scrollHeight-innerHeight,old=mem.get('last');
  const [p,x]=await Promise.all([chapter(n-1),chapter(n+1)]);
  $('#pn').innerHTML=(p?'<a class="btn" href="'+url(p)+'">◀ '+esc(p.title)+'</a>':'<span></span>')+(x?'<a class="btn btn-red" href="'+url(x)+'">'+esc(x.title)+' ▶</a>':'<a class="btn" href="index.html">回目錄</a>');
  if(q.get('r')&&old&&old.n===n)scrollTo(0,old.at*top());
  let w=0;const save=()=>mem.set('last',{n,at:top()>0?scrollY/top():0});
  save();addEventListener('scroll',()=>{clearTimeout(w);w=setTimeout(save,300)},{passive:true});
})();
