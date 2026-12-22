(function(){
var P=SW.products||[],K=SW.keys,list=document.getElementById('list'),cnt=document.getElementById('cnt');
function eur(n){return n.toFixed(2).replace('.',',')+' €'}
function draw(){
var ids=SW.read(K.fav),items=P.filter(function(p){return ids.indexOf(p.id)>-1});
if(!items.length){cnt.textContent='';list.innerHTML='<p class="muted">Избранное пусто. Нажмите ♡ у товара в каталоге.</p><a class="btn" href="catalog.html">Перейти в каталог</a>';return}
cnt.textContent='Товаров: '+items.length;
list.innerHTML=items.map(function(p){
return '<article class="card prod"><img src="../'+String(p.image).replace(/^\//,'')+'" alt="'+p.name+'" loading="lazy"><h3>'+p.name+' <small style="color:var(--muted);font-weight:400">'+p.brand+'</small></h3><p class="muted">'+p.shortDescription+'</p><div class="price">'+eur(p.price)+(p.oldPrice?'<s>'+eur(p.oldPrice)+'</s>':'')+'</div><div class="row"><button class="btn" type="button" data-add="'+p.id+'"'+(p.inStock?'':' disabled')+'>'+(p.inStock?'В корзину':'Нет в наличии')+'</button><button class="fav" type="button" data-fav="'+p.id+'" aria-pressed="true" aria-label="Убрать из избранного">♥</button></div></article>';}).join('');
}
list.addEventListener('click',function(e){
var a=e.target.closest('[data-add]');
if(a&&!a.disabled){var c=SW.read(K.cart),it=c.filter(function(i){return i.id===a.dataset.add})[0];if(it){it.qty=(+it.qty||0)+1}else{c.push({id:a.dataset.add,qty:1})}SW.write(K.cart,c);a.textContent='Добавлено ✓';setTimeout(function(){a.textContent='В корзину'},1200);return}
var f=e.target.closest('[data-fav]');
if(f){SW.write(K.fav,SW.read(K.fav).filter(function(i){return i!==f.dataset.fav}));draw()}
});
draw();
})();
