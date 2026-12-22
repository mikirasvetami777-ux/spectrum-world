(function(){
var box=document.getElementById('cart'),P=SW.products||[],K=SW.keys,note='';
function eur(n){return n.toFixed(2).replace('.',',')+' €'}
function find(id){return P.filter(function(p){return p.id===id})[0]}
function draw(){
var c=SW.read(K.cart).filter(function(i){return find(i.id)&&+i.qty>0});
if(!c.length){box.innerHTML='<p class="muted">Корзина пуста.</p><a class="btn" href="catalog.html">Перейти в каталог</a>';return}
var total=0;
var rows=c.map(function(i){var p=find(i.id),s=p.price*i.qty;total+=s;
return '<div class="cart-row"><img src="../'+String(p.image).replace(/^\//,'')+'" alt="'+p.name+'"><div><h3>'+p.name+' <small style="color:var(--muted);font-weight:400">'+p.brand+'</small></h3><div class="muted">'+eur(p.price)+' за шт.</div><div class="cart-ctl"><button type="button" data-m="'+p.id+'" aria-label="Меньше">−</button><span>'+i.qty+'</span><button type="button" data-p="'+p.id+'" aria-label="Больше">+</button><button type="button" class="del" data-d="'+p.id+'">Удалить</button></div></div><div class="cart-sum">'+eur(s)+'</div></div>'}).join('');
box.innerHTML=rows+'<div class="cart-total"><span>Итого: '+eur(total)+'</span><button class="btn" type="button" id="order">Оформить заказ</button></div><p class="cart-note">'+note+'</p>';
}
box.addEventListener('click',function(e){
var t=e.target,c=SW.read(K.cart),id=t.dataset.m||t.dataset.p||t.dataset.d;
if(t.id==='order'){note='Это демонстрационный магазин: заказ не оформляется.';draw();return}
if(!id)return;
c.forEach(function(i){if(i.id!==id)return;if(t.dataset.p)i.qty=(+i.qty||0)+1;if(t.dataset.m)i.qty=(+i.qty||0)-1;if(t.dataset.d)i.qty=0});
SW.write(K.cart,c.filter(function(i){return +i.qty>0}));draw();
});
draw();
})();
