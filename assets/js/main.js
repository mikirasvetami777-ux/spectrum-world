(function(){
const SW=window.SW=window.SW||{};
const root=document.body.dataset.root||'';
const u=p=>root+p;
const L=(p,t)=>`<a href="${u('pages/'+p+'.html')}">${t}</a>`;
SW.cats=[['tent','Палатки и кемпинг'],['bag','Рюкзаки и сумки'],['wear','Одежда и обувь'],['gear','Туристическое снаряжение'],['active','Активный отдых']];
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={search:svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),heart:svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),cart:svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h3l2.5 11h9.5l2-8H7"/>'),user:svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),menu:svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),chev:svg('<path d="m6 9 6 6 6-6"/>')};
const cat=SW.cats.map(([k,n])=>`<li><a href="${u('pages/catalog.html')}?category=${k}">${n}</a></li>`).join('');
const header=`<header class="site-header"><div class="container hd">
<a class="logo" href="${u('index.html')}" aria-label="SPECTRUM WORLD"><img class="logo-img" src="${u('images/logo.png')}" alt="SPECTRUM WORLD"></a>
<nav class="nav" aria-label="Основное меню">
<div class="dd"><button type="button" aria-haspopup="true" aria-expanded="false">Каталог ${I.chev}</button><ul>${cat}<li>${L('catalog','Все товары')}</li></ul></div>
${L('about','О магазине')}${L('delivery','Доставка')}${L('contacts','Контакты')}</nav>
<form class="search" role="search" action="${u('pages/catalog.html')}"><label class="vh" for="sq">Поиск товаров</label><input id="sq" type="search" name="q" placeholder="Поиск товаров" autocomplete="off"><button type="submit" aria-label="Умный поиск">${I.search}<span>Умный поиск</span></button></form>
<div class="acts">
<button class="ic js-search" type="button" aria-label="Поиск">${I.search}</button>
<a class="ic" href="${u('pages/favorites.html')}" aria-label="Избранное" title="Избранное">${I.heart}<span class="cnt" data-cnt="fav" hidden>0</span></a>
<a class="ic" href="${u('pages/compare.html')}" aria-label="Сравнение" title="Сравнение"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg><span class="cnt" data-cnt="cmp" hidden>0</span></a>
<a class="ic" href="${u('pages/cart.html')}" aria-label="Корзина" title="Корзина">${I.cart}<span class="cnt" data-cnt="cart" hidden>0</span></a>
<a class="ic" href="${u('pages/account.html')}" aria-label="Личный кабинет" title="Личный кабинет">${I.user}</a>
<button class="ic js-menu" type="button" aria-label="Меню" aria-expanded="false">${I.menu}</button></div></div>
<div class="mob"><div class="container"><h3>Каталог</h3><ul style="list-style:none;margin:0;padding:0">${cat}</ul>${L('about','О магазине')}${L('delivery','Доставка')}${L('contacts','Контакты')}${L('account','Личный кабинет')}</div></div></header>`;
const c='<li><a href="mailto:mikisvetamia@gmail.com">Email</a></li><li><a href="https://t.me/ZaslavlMakar" target="_blank" rel="noopener">Telegram</a></li><li><a href="https://wa.me/375293221666" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="tel:+375293221666">+375 29 322 1666</a></li>';
const footer=`<footer class="ft"><div class="container"><div class="ft-grid">
<div class="ft-brand"><a class="logo" href="${u('index.html')}">SPECTRUM <span>WORLD</span></a><p><span class=foot-phrase>Взаимопонимание мира<br>с людьми.</span></p></div>
<div><h3>Покупателям</h3><ul><li>${L('delivery','Доставка и оплата')}</li><li>${L('returns','Возврат и обмен')}</li><li>${L('faq','Вопросы и ответы')}</li><li>${L('contacts','Контакты')}</li></ul></div>
<div><h3>Каталог</h3><ul>${cat}</ul></div>
<div><h3>О магазине</h3><ul><li>${L('about','О магазине')}</li></ul></div>
<div><h3>Связаться с нами</h3><ul>${c}</ul></div>
<div><h3>Документы</h3><ul><li>${L('privacy','Политика конфиденциальности')}</li><li>${L('terms','Пользовательское соглашение')}</li><li>${L('returns','Возврат и обмен товаров')}</li></ul></div></div>
<div class="ft-bot"><span>© ${new Date().getFullYear()} SPECTRUM WORLD</span><span>Демонстрационный интернет-магазин</span><button class="btn btn--ghost js-top" type="button">Наверх</button></div></div></footer>`;
SW.updateCounts=()=>document.querySelectorAll('[data-cnt]').forEach(e=>{const n=SW.count(e.dataset.cnt);e.textContent=n>99?'99+':n;e.hidden=!n});
SW.toast=m=>{const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)};
document.addEventListener('DOMContentLoaded',()=>{
const h=document.getElementById('site-header'),f=document.getElementById('site-footer');
if(h)h.innerHTML=header;if(f)f.innerHTML=footer;
const hd=document.querySelector('.site-header');
document.querySelectorAll('.nav a,.mob a').forEach(a=>{if(a.pathname===location.pathname&&!a.search)a.setAttribute('aria-current','page')});
const tg=(cls,btn)=>{const on=hd.classList.toggle(cls);btn.setAttribute('aria-expanded',on);return on};
document.querySelector('.js-menu')?.addEventListener('click',e=>tg('m-open',e.currentTarget));
document.querySelector('.js-search')?.addEventListener('click',e=>{if(tg('s-open',e.currentTarget))document.getElementById('sq').focus()});
const dd=document.querySelector('.dd'),db=dd?.querySelector('button');
db?.addEventListener('click',()=>{const o=dd.classList.toggle('open');db.setAttribute('aria-expanded',o)});
document.addEventListener('click',e=>{if(dd&&!dd.contains(e.target)){dd.classList.remove('open');db.setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){dd?.classList.remove('open');hd.classList.remove('m-open','s-open')}});
document.querySelector('.js-top')?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
SW.updateCounts();
});
window.addEventListener('sw:update',SW.updateCounts);
window.addEventListener('storage',SW.updateCounts);
})();

(function(){var r=document.body.dataset.root||'';document.addEventListener('click',function(e){var c=e.target.closest('.prod');if(!c||e.target.closest('button,a'))return;var b=c.querySelector('[data-add]');if(b)location.href=r+'pages/product.html?id='+b.dataset.add})})();

(function(){
function user(){try{return JSON.parse(localStorage.getItem('sw_session'))}catch(e){return null}}
function apply(){
var h=document.getElementById('site-header');if(!h)return;
var u=user(),l=u&&u.name?String(u.name).trim().charAt(0).toUpperCase():'';
h.querySelectorAll('a[href*="account.html"]').forEach(function(a){
if(l){
if(a.dataset.av===l)return;
if(!a.dataset.orig){if(!a.querySelector('svg,img'))return;a.dataset.orig=a.innerHTML}
var s=document.createElement('span');s.className='av';s.textContent=l;
a.innerHTML='';a.appendChild(s);a.dataset.av=l;a.title=u.name;
}else if(a.dataset.orig){
a.innerHTML=a.dataset.orig;delete a.dataset.orig;delete a.dataset.av;a.removeAttribute('title');
}
});
}
apply();
document.addEventListener('DOMContentLoaded',apply);
window.addEventListener('sw:update',apply);
window.addEventListener('storage',apply);
var hd=document.getElementById('site-header');
if(hd)new MutationObserver(apply).observe(hd,{childList:true,subtree:true});
})();

(function(){
var K=SW.keys;
function label(b,on){b.setAttribute('aria-pressed',on);b.textContent=on?'✓ В сравнении':'⇄ Сравнить'}
function sync(){var l=SW.read(K.cmp);document.querySelectorAll('.cmp-link').forEach(function(b){label(b,l.indexOf(b.dataset.cmp)>-1)})}
function inject(){
document.querySelectorAll('.prod .row,.pdp-grid .row').forEach(function(r){
if(r.nextElementSibling&&r.nextElementSibling.classList.contains('cmp-link'))return;
var a=r.querySelector('[data-add]');if(!a)return;
var b=document.createElement('button');b.type='button';b.className='cmp-link';b.dataset.cmp=a.dataset.add;
label(b,SW.read(K.cmp).indexOf(a.dataset.add)>-1);
r.insertAdjacentElement('afterend',b);
});
}
document.addEventListener('click',function(e){
var b=e.target.closest('.cmp-link');if(!b)return;
var l=SW.read(K.cmp),i=l.indexOf(b.dataset.cmp);
if(i>-1){l.splice(i,1)}else{if(l.length>=4){b.textContent='Максимум 4 товара';setTimeout(sync,1500);return}l.push(b.dataset.cmp)}
SW.write(K.cmp,l);
});
window.addEventListener('sw:update',sync);
inject();
document.addEventListener('DOMContentLoaded',inject);
new MutationObserver(inject).observe(document.documentElement,{childList:true,subtree:true});
})();


;(function(){
  var head = Array.prototype.find.call(document.querySelectorAll('#site-footer *'), function(e){
    return !e.children.length && e.textContent.trim() === 'Покупателям';
  });
  if (!head) return;
  var grid = head.parentElement.parentElement;
  grid.classList.add('fgrid');
  var phrase = grid.querySelector('.foot-phrase');
  Array.prototype.forEach.call(grid.children, function(c){
    if (phrase && c.contains(phrase)) c.classList.add('fbrand');
    if (c.textContent.indexOf('Документы') > -1) c.classList.add('fdocs');
  });
})();


window.addEventListener('load',function(){document.querySelectorAll('#site-header a[href*="compare"]').forEach(function(a){a.title='Сравнение';});});
