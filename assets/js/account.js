(function(){
var box=document.getElementById('acc'),UK='sw_users',SK='sw_session',mode='in',msg='';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function users(){try{var v=JSON.parse(localStorage.getItem(UK));return Array.isArray(v)?v:[]}catch(e){return[]}}
function me(){try{return JSON.parse(localStorage.getItem(SK))}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var NOTE='<p class="note">Это демонстрационный магазин: данные хранятся только в этом браузере. Не вводите настоящий пароль.</p>';
function draw(){window.dispatchEvent(new Event("sw:update"));
var u=me();
if(u){
box.innerHTML='<h2>Здравствуйте, '+esc(u.name)+'!</h2><p class="muted">'+esc(u.email)+'</p><div class="links"><a href="favorites.html">Избранное</a><a href="cart.html">Корзина</a><button type="button" id="out">Выйти</button><button type="button" id="clr">Очистить демо-данные</button></div>'+NOTE;
return}
var up=mode==='up';
box.innerHTML='<div class="chips"><button type="button" class="chip'+(up?'':' on')+'" data-t="in">Вход</button><button type="button" class="chip'+(up?' on':'')+'" data-t="up">Регистрация</button></div><form id="'+(up?'f-up':'f-in')+'">'+(up?'<label>Имя<input name="name" type="text" autocomplete="name"></label>':'')+'<label>Почта<input name="email" type="email" autocomplete="email"></label><label>Пароль<input name="pw" type="password" autocomplete="'+(up?'new-password':'current-password')+'"></label><button class="btn" type="submit">'+(up?'Зарегистрироваться':'Войти')+'</button></form>'+(msg?'<p class="msg">'+msg+'</p>':'')+NOTE;
}
box.addEventListener('click',function(e){
var t=e.target.closest('[data-t]');
if(t){mode=t.dataset.t;msg='';draw();return}
if(e.target.id==='out'){try{localStorage.removeItem(SK)}catch(x){}draw();return}
if(e.target.id==='clr'&&confirm('Очистить корзину, избранное и сравнение?')){SW.clearDemoData()}
});
box.addEventListener('submit',function(e){
e.preventDefault();
var f=e.target,d=new FormData(f),email=String(d.get('email')||'').trim().toLowerCase(),pw=String(d.get('pw')||'');
if(f.id==='f-up'){
var name=String(d.get('name')||'').trim();
if(!name||!email||pw.length<6){msg='Заполните все поля. Пароль не короче 6 символов.';draw();return}
var us=users();
if(us.some(function(x){return x.email===email})){msg='Такая почта уже зарегистрирована. Войдите.';mode='in';draw();return}
us.push({name:name,email:email,pw:pw});put(UK,us);put(SK,{name:name,email:email});msg='';draw();
}else{
var u=users().filter(function(x){return x.email===email&&x.pw===pw})[0];
if(!u){msg='Неверная почта или пароль.';draw();return}
put(SK,{name:u.name,email:u.email});msg='';draw();
}
});
draw();
})();
