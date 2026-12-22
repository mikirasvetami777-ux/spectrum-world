/*SPSEARCH*/
(function(){
var q=(new URLSearchParams(location.search).get('q')||'').toLowerCase().replace(/ё/g,'е').trim();
if(!q)return;
var box=document.getElementById('sq');if(box)box.value=q;
var stop=' что взять чтобы для на в во и не по с со мне как нужно надо хочу купить поход похода походе ';
var ideas=[[/мерз|холод|согре|тепл/,'спальн тепл утепл куртк флис термо'],[/дожд|промок|мокр/,'дожд водо влаг непромок мембран гермо'],[/ноч|спать|сон/,'палатк спальн коврик фонар'],[/готов|еда|есть|кофе|чай|кушать/,'горелк посуд котел кружк термос'],[/темно|свет/,'фонар ламп'],[/нести|носить|вещи/,'рюкзак сумк']];
var groups=q.split(/[^a-zа-я0-9]+/).filter(function(w){return w&&stop.indexOf(' '+w+' ')<0}).map(function(w){
for(var i=0;i<ideas.length;i++)if(ideas[i][0].test(w))return ideas[i][1].split(' ');
return [w.length>5?w.slice(0,-2):w.length>3?w.slice(0,-1):w]});
if(!groups.length)return;
function one(a,b){if(Math.abs(a.length-b.length)>1)return false;var i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)}
function split(v){return JSON.stringify(v).toLowerCase().replace(/ё/g,'е').split(/[^a-zа-я0-9]+/)}
function hit(words,t){return words.some(function(w){var n=t.length;return w.indexOf(t)===0||(n>3&&[n-1,n,n+1].some(function(l){return one(t,w.slice(0,l))}))})}
SW.products=(SW.products||[]).map(function(p){
var main=split([p.name,p.category,p.brand]),all=split([p.shortDescription,p.description,p.specifications]),s=0;
groups.forEach(function(g){if(g.some(function(t){return hit(main,t)}))s+=3;else if(g.some(function(t){return hit(all,t)}))s+=1});
return [s,p]}).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return x[1]});
})();
(function(){
var P=SW.products||[],K=SW.keys,list=document.getElementById('list'),chips=document.getElementById('chips'),cnt=document.getElementById('cnt');
var cats=[['all','Все товары']].concat(SW.cats||[]);
var cur=new URLSearchParams(location.search).get('category')||'all';
if(!cats.some(function(c){return c[0]===cur}))cur='all';
function eur(n){return n.toFixed(2).replace('.',',')+' €'}
function img(p){return '../'+String(p.image).replace(/^\//,'')}
function draw(){
chips.innerHTML=cats.map(function(c){return '<button type="button" class="chip'+(c[0]===cur?' on':'')+'" data-c="'+c[0]+'">'+c[1]+'</button>'}).join('');
var items=P.filter(function(p){return cur==='all'||p.id.split('-')[0]===cur});
cnt.textContent='Товаров: '+items.length;
var f=SW.read(K.fav);
list.innerHTML=items.map(function(p){var on=f.indexOf(p.id)>-1;
return '<article class="card prod"><img src="'+img(p)+'" alt="'+p.name+'" loading="lazy"><h3>'+p.name+' <small style="color:var(--muted);font-weight:400">'+p.brand+'</small></h3><p class="muted">'+p.shortDescription+'</p><div class="price">'+eur(p.price)+(p.oldPrice?'<s>'+eur(p.oldPrice)+'</s>':'')+'</div><div class="row"><button class="btn" type="button" data-add="'+p.id+'"'+(p.inStock?'':' disabled')+'>'+(p.inStock?'В корзину':'Нет в наличии')+'</button><button class="fav" type="button" data-fav="'+p.id+'" aria-pressed="'+on+'" aria-label="В избранное">'+(on?'♥':'♡')+'</button></div></article>';}).join('');
}
chips.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cur=b.dataset.c;try{history.replaceState(null,'','?category='+cur)}catch(x){}draw()});
list.addEventListener('click',function(e){
var a=e.target.closest('[data-add]');
if(a&&!a.disabled){var c=SW.read(K.cart),it=c.filter(function(i){return i.id===a.dataset.add})[0];if(it){it.qty=(+it.qty||0)+1}else{c.push({id:a.dataset.add,qty:1})}SW.write(K.cart,c);a.textContent='Добавлено ✓';setTimeout(function(){a.textContent='В корзину'},1200);return}
var f=e.target.closest('[data-fav]');
if(f){var l=SW.read(K.fav),i=l.indexOf(f.dataset.fav);if(i>-1){l.splice(i,1)}else{l.push(f.dataset.fav)}SW.write(K.fav,l);var on=l.indexOf(f.dataset.fav)>-1;f.setAttribute('aria-pressed',on);f.textContent=on?'♥':'♡'}
});
draw();
})();
