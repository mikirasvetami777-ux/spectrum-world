(function(){
var slot=document.querySelector('.zone-slot');
if(!slot)return;
var items=[].slice.call(slot.querySelectorAll('.zone'));
var n=items.length,idx=0,busy=false;
function vid(z){return z.querySelector('video')}
function play(z){var v=vid(z);v.currentTime=0;var p=v.play();if(p&&p.catch)p.catch(function(){});}
items.forEach(function(z,i){
var v=vid(z);
v.muted=true;
v.loop=(n<2);
z.style.transition='none';
z.style.transform='none';
z.style.opacity=i===0?'1':'0';
z.style.zIndex=i===0?'2':'0';
v.addEventListener('timeupdate',function(){if(z===items[idx]&&v.duration&&v.duration-v.currentTime<=2.4)next();});
});
function next(){
if(busy||n<2)return;
busy=true;
var cur=items[idx],nxt=items[(idx+1)%n];
nxt.style.transition='none';
nxt.style.transform='none';
nxt.style.opacity='1';
nxt.style.zIndex='2';
cur.style.zIndex='3';
void cur.offsetHeight;
cur.style.transition='opacity 2s ease, transform 2.2s ease';
cur.style.opacity='0';
cur.style.transform='scale(1.08)';
play(nxt);
setTimeout(function(){
cur.style.transition='none';
cur.style.transform='none';
cur.style.opacity='0';
cur.style.zIndex='0';
vid(cur).pause();
idx=(idx+1)%n;
busy=false;
},2400);
}
play(items[0]);
})();
