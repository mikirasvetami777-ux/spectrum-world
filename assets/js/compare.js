(function(){
var P=SW.products||[],K=SW.keys,box=document.getElementById('cmp');
function eur(n){return n.toFixed(2).replace('.',',')+' €'}
function find(id){return P.filter(function(p){return p.id===id})[0]}
function draw(){
var items=SW.read(K.cmp).map(find).filter(Boolean);
if(!items.length){box.innerHTML='<p class="muted">Сравнивать пока нечего. Нажмите «⇄ Сравнить» у товаров в каталоге.</p><a class="btn" href="catalog.html">Перейти в каталог</a>';return}
var keys=[];
items.forEach(function(p){Object.keys(p.specifications||{}).forEach(function(k){if(keys.indexOf(k)<0)keys.push(k)})});
function row(t,fn){return '<tr><th>'+t+'</th>'+items.map(function(p){return '<td>'+fn(p)+'</td>'}).join('')+'</tr>'}
var head='<tr><th></th>'+items.map(function(p){return '<th><img src="../'+String(p.image).replace(/^\//,'')+'" alt="'+p.name+'"><a href="product.html?id='+p.id+'">'+p.name+'</a><br><button type="button" class="cmp-rm" data-r="'+p.id+'">Убрать</button></th>'}).join('')+'</tr>';
var body=row('Цена',function(p){return eur(p.price)+(p.oldPrice?' <s class="muted">'+eur(p.oldPrice)+'</s>':'')})
+row('Бренд',function(p){return p.brand||'—'})
+row('Категория',function(p){return p.category||'—'})
+row('Размеры',function(p){return p.sizes||'—'})
+row('Цвета',function(p){return Array.isArray(p.colors)?p.colors.join(', '):(p.colors||'—')})
+row('Наличие',function(p){return p.inStock?'В наличии':'Нет в наличии'})
+keys.map(function(k){return row(k,function(p){return (p.specifications&&p.specifications[k])||'—'})}).join('')
+row('',function(p){return '<button class="btn" type="button" data-add="'+p.id+'"'+(p.inStock?'':' disabled')+'>'+(p.inStock?'В корзину':'Нет в наличии')+'</button>'});
box.innerHTML='<p class="muted">Товаров: '+items.length+' из 4</p><div class="cmp-wrap"><table class="cmp-tbl"><thead>'+head+'</thead><tbody>'+body+'</tbody></table></div><p><button class="cmp-rm" type="button" id="clr">Очистить сравнение</button></p>';
}
box.addEventListener('click',function(e){
var t=e.target;
if(t.dataset.r){SW.write(K.cmp,SW.read(K.cmp).filter(function(i){return i!==t.dataset.r}));draw();return}
if(t.id==='clr'){SW.write(K.cmp,[]);draw();return}
var a=t.closest('[data-add]');
if(a&&!a.disabled){var c=SW.read(K.cart),it=c.filter(function(i){return i.id===a.dataset.add})[0];if(it){it.qty=(+it.qty||0)+1}else{c.push({id:a.dataset.add,qty:1})}SW.write(K.cart,c);a.textContent='Добавлено ✓';setTimeout(function(){a.textContent='В корзину'},1200)}
});
draw();
})();
