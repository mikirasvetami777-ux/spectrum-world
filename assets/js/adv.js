(function(){
  var row = document.querySelector('.adv');
  if (!row) return;
  var wrap = document.createElement('div');
  wrap.className = 'adv-wrap';
  row.parentNode.insertBefore(wrap, row);
  wrap.appendChild(row);
  var busy = false;
  function done(){ row.style.scrollSnapType = ''; busy = false; }
  function move(dir){
    if (busy) return;
    busy = true;
    var step = row.firstElementChild.offsetWidth + 16;
    row.style.scrollSnapType = 'none';
    if (dir > 0) {
      row.scrollTo({left: step, behavior: 'smooth'});
      setTimeout(function(){ row.appendChild(row.firstElementChild); row.scrollLeft = 0; done(); }, 500);
    } else {
      row.insertBefore(row.lastElementChild, row.firstElementChild);
      row.scrollLeft = step;
      row.scrollTo({left: 0, behavior: 'smooth'});
      setTimeout(done, 500);
    }
  }
  [['prev','‹',-1,'Назад'],['next','›',1,'Вперёд']].forEach(function(b){
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'adv-btn ' + b[0];
    btn.textContent = b[1];
    btn.setAttribute('aria-label', b[3]);
    btn.onclick = function(){ move(b[2]); };
    wrap.appendChild(btn);
  });
})();
