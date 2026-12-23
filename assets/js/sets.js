(function(){
  var set = new URLSearchParams(location.search).get('set');
  var names = {sale:'Акции', new:'Новинки', collection:'Коллекция', pick:'Подборка'};
  if (!names[set] || !window.SW || !SW.products) return;
  var groups = {};
  SW.products.forEach(function(p){ (groups[p.category] = groups[p.category] || []).push(p); });
  function take(from, to){
    return Object.keys(groups).reduce(function(a, k){ return a.concat(groups[k].slice(from, to)); }, []);
  }
  if (set === 'sale') SW.products = SW.products.filter(function(p){ return p.oldPrice; });
  if (set === 'new') SW.products = take(-2);
  if (set === 'collection') SW.products = SW.products.filter(function(p){ return p.id.indexOf('wear-') === 0; });
  if (set === 'pick') SW.products = take(0, 2);
  document.addEventListener('DOMContentLoaded', function(){
    var h = document.querySelector('main h1');
    if (h) h.textContent = names[set];
  });
})();
