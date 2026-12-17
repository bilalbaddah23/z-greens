const q=s=>document.querySelector(s), grid=q('#grid'), cards=[...grid.children], search=q('input'), sort=q('select'), saved=q('#saved'), modal=q('dialog');
let only=false, likes=new Set();
try { likes=new Set(JSON.parse(localStorage.getItem(document.title)||'[]')); } catch {}
function render(){
 let n=0;
 for(const c of [...cards].sort((a,b)=>+sort.value?+sort.value*(a.dataset.price-b.dataset.price):a.dataset.index-b.dataset.index)){
  const liked=likes.has(c.dataset.index), b=c.querySelector('.save'), name=c.querySelector('h3').textContent;
  b.setAttribute('aria-pressed',liked);
  b.textContent=liked?'♥':'♡';
  c.hidden=(only&&!liked)||!name.toLowerCase().includes(search.value.trim().toLowerCase());
  if(!c.hidden)n++;
  if(grid.children[n-1]!==c && !c.hidden)grid.insertBefore(c,grid.children[n-1]);
 }
 saved.setAttribute('aria-pressed',only);
 saved.querySelector('span').textContent=likes.size;
 q('#status').textContent=n?n+(only?' saved':'')+(n===1?' product':' products'):only?'No saved products match.':'No matching products.';
 if(only && likes.size){
  const sum=cards.reduce((t,c)=>t+(likes.has(c.dataset.index)?Math.round(Number(c.dataset.price)*100):0),0);
  q('#status').textContent+=' · All saved items $'+(sum/100).toFixed(2);
 }
 q('#reset').hidden=!only&&!search.value;
}
for(const c of cards){
 c.querySelector('.save').onclick=()=>{
  const id=c.dataset.index;
  if(likes.has(id))likes.delete(id);else likes.add(id);
  try{localStorage.setItem(document.title,JSON.stringify([...likes]))}catch{}
  render();
 };
 c.querySelector('.photo').onclick=()=>{
  const img=c.querySelector('img');
  q('dialog img').src=img.src;
  q('dialog img').alt=img.alt;
  q('dialog p').textContent=img.alt+' · '+c.querySelector('b').textContent;
  modal.showModal();
 };
}
q('#close').onclick=()=>modal.close();
saved.onclick=()=>{only=!only;render();q('#collection').scrollIntoView()};
search.oninput=sort.onchange=render;
q('#reset').onclick=()=>{only=false;search.value='';render()};
render();

let position=Number(q('figure').dataset.initial);
function feature(step){
 position=(position+step+cards.length)%cards.length;
 const card=cards[position], photo=card.querySelector('img'), hero=q('figure img');
 hero.src=photo.src;
 hero.alt=photo.alt;
 q('figcaption span').textContent=photo.alt+' · '+card.querySelector('b').textContent;
}
q('#prev').onclick=()=>feature(-1);
q('#next').onclick=()=>feature(1);
