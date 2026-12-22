(function(){
const SW=window.SW=window.SW||{};
const K=SW.keys={cart:'sw_cart',fav:'sw_favorites',cmp:'sw_compare'};
SW.read=k=>{try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:[]}catch(e){return[]}};
SW.write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}window.dispatchEvent(new Event('sw:update'))};
SW.count=n=>n==='cart'?SW.read(K.cart).reduce((s,i)=>s+(+i.qty||0),0):SW.read(n==='fav'?K.fav:K.cmp).length;
SW.clearDemoData=()=>{Object.values(K).forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});window.dispatchEvent(new Event('sw:update'))};
})();
