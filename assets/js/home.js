document.addEventListener('click',e=>{
const a=e.target.closest('[data-add]'),f=e.target.closest('[data-fav]');
if(a){const c=SW.read(SW.keys.cart),i=c.find(x=>x.id===a.dataset.add);i?i.qty++:c.push({id:a.dataset.add,qty:1});SW.write(SW.keys.cart,c);SW.toast('Товар добавлен в корзину')}
if(f){const id=f.dataset.fav;let l=SW.read(SW.keys.fav);const on=l.includes(id);l=on?l.filter(x=>x!==id):[...l,id];SW.write(SW.keys.fav,l);f.setAttribute('aria-pressed',!on);SW.toast(on?'Удалено из избранного':'Добавлено в избранное')}
});
document.addEventListener('DOMContentLoaded',()=>{const l=SW.read(SW.keys.fav);document.querySelectorAll('[data-fav]').forEach(b=>b.setAttribute('aria-pressed',l.includes(b.dataset.fav)))});

(function(){var c=document.querySelector('.cats');if(!c)return;var p=document.querySelector('.cats-btn.prev'),n=document.querySelector('.cats-btn.next'),busy=false;
function step(){return c.querySelector('.cat').getBoundingClientRect().width+16}
n.addEventListener('click',function(){if(busy)return;busy=true;c.scrollTo({left:step(),behavior:'smooth'});setTimeout(function(){c.appendChild(c.firstElementChild);c.scrollTo({left:0,behavior:'instant'});busy=false},450)});
p.addEventListener('click',function(){if(busy)return;busy=true;c.insertBefore(c.lastElementChild,c.firstElementChild);c.scrollTo({left:step(),behavior:'instant'});c.scrollTo({left:0,behavior:'smooth'});setTimeout(function(){busy=false},450)});})();
