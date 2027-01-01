/* 兩頁共用：動態載入章節、記住讀者的設定與進度 */
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/** 無痕模式等情況會存不了，存不了就當沒存。 */
const mem={
  get(k){try{return JSON.parse(localStorage.getItem('jdn.'+k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem('jdn.'+k,JSON.stringify(v))}catch(e){}}
};
/* 章節檔 chapters/01.js 會呼叫 CHAPTER({…})，順序看檔名。 */
let INFO={};const CHS={};
function BOOK(o){INFO=o}
function CHAPTER(o){const n=parseInt(document.currentScript.dataset.n,10);o.n=n;CHS[n]=o}
const pad=n=>String(n).padStart(2,'0');
/** 載入第 n 章；沒有這個檔（或檔案寫壞）就回傳 null。 */
const WAIT={};
function chapter(n){
  if(n<1)return Promise.resolve(null);
  return WAIT[n]||(WAIT[n]=new Promise(ok=>{
    const s=document.createElement('script');s.src='chapters/'+pad(n)+'.js';s.dataset.n=n;
    s.onload=()=>ok(CHS[n]||null);s.onerror=()=>ok(null);document.head.appendChild(s);
  }));
}
/** 從第一章往後找，遇到第一個缺號就停；一次同時找 6 章，比較快。 */
async function allChapters(each){
  for(let a=1;;a+=6){
    const L=await Promise.all([0,1,2,3,4,5].map(i=>chapter(a+i))),gap=L.indexOf(null);
    each(gap<0?L:L.slice(0,gap));if(gap>=0)return;
  }
}
const url=c=>'read.html?c='+c.n;
