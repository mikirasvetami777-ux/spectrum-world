(function(){
var P=SW.products||[],K=SW.keys,box=document.getElementById('pdp');
var id=new URLSearchParams(location.search).get('id'),p=P.filter(function(x){return x.id===id})[0];
function eur(n){return n.toFixed(2).replace('.',',')+' €'}
if(!p){box.innerHTML='<p class="muted">Товар не найден.</p><a class="btn" href="catalog.html">В каталог</a>';return}
document.title=p.name+' — SPECTRUM WORLD';
var on=SW.read(K.fav).indexOf(p.id)>-1;
var specs=Object.keys(p.specifications||{}).map(function(k){return '<tr><th>'+k+'</th><td>'+p.specifications[k]+'</td></tr>'}).join('');
var colors=Array.isArray(p.colors)?p.colors.join(', '):p.colors;
box.innerHTML='<a class="muted" href="catalog.html">← Назад в каталог</a><div class="pdp-grid"><img class="pdp-img" src="../'+String(p.image).replace(/^\//,'')+'" alt="'+p.name+'"><div><h1>'+p.name+'</h1><p class="muted">'+p.brand+' · '+p.category+'</p><div class="price">'+eur(p.price)+(p.oldPrice?'<s>'+eur(p.oldPrice)+'</s>':'')+'</div><p>'+p.description+'</p>'+(p.sizes?'<p><b>Размеры:</b> '+p.sizes+'</p>':'')+(colors?'<p><b>Цвета:</b> '+colors+'</p>':'')+'<p class="muted">'+(p.inStock?'В наличии':'Нет в наличии')+'</p><div class="row"><button class="btn" type="button" data-add="'+p.id+'"'+(p.inStock?'':' disabled')+'>'+(p.inStock?'В корзину':'Нет в наличии')+'</button><button class="fav" type="button" data-fav="'+p.id+'" aria-pressed="'+on+'" aria-label="В избранное">'+(on?'♥':'♡')+'</button></div>'+(specs?'<h2>Характеристики</h2><table class="spec">'+specs+'</table>':'')+'</div></div>';
box.addEventListener('click',function(e){
var a=e.target.closest('[data-add]');
if(a&&!a.disabled){var c=SW.read(K.cart),it=c.filter(function(i){return i.id===p.id})[0];if(it){it.qty=(+it.qty||0)+1}else{c.push({id:p.id,qty:1})}SW.write(K.cart,c);a.textContent='Добавлено ✓';setTimeout(function(){a.textContent='В корзину'},1200);return}
var f=e.target.closest('[data-fav]');
if(f){var l=SW.read(K.fav),i=l.indexOf(p.id);if(i>-1){l.splice(i,1)}else{l.push(p.id)}SW.write(K.fav,l);var s=l.indexOf(p.id)>-1;f.setAttribute('aria-pressed',s);f.textContent=s?'♥':'♡'}
});
})();
