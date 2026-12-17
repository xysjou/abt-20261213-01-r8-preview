
(function(){
  var lang = document.getElementById('f-lang');
  var art = document.getElementById('f-art');
  var kind = document.getElementById('f-kind');
  var q = document.getElementById('f-q');
  var count = document.getElementById('detail-count');
  var rows = Array.prototype.slice.call(document.querySelectorAll('#detail-rows tr'));
  function applyRows(){
    var lv = lang.value, av = art.value, kv = kind.value, qv = (q.value || '').trim().toLowerCase();
    var n = 0;
    rows.forEach(function(tr){
      var ok = (!lv || tr.dataset.lang === lv) &&
               (!av || tr.dataset.art === av) &&
               (!kv || tr.dataset.kind === kv) &&
               (!qv || (tr.dataset.search || '').indexOf(qv) !== -1);
      tr.style.display = ok ? '' : 'none';
      if (ok) n++;
    });
    if (count) count.textContent = n + ' / ' + rows.length;
  }
  [lang, art, kind].forEach(function(el){ if (el) el.addEventListener('change', applyRows); });
  if (q) q.addEventListener('input', applyRows);
  var reset = document.getElementById('f-reset');
  if (reset) reset.addEventListener('click', function(){
    if (lang) lang.value = ''; if (art) art.value = ''; if (kind) kind.value = ''; if (q) q.value = '';
    applyRows();
  });
  var gv = document.getElementById('g-view');
  var gk = document.getElementById('g-kind');
  var gcount = document.getElementById('gallery-count');
  var figs = Array.prototype.slice.call(document.querySelectorAll('#gallery-grid figure'));
  function applyGallery(){
    var vv = gv ? gv.value : '', kv = gk ? gk.value : '', n = 0;
    figs.forEach(function(f){
      var ok = (!vv || f.dataset.viewport === vv) && (!kv || f.dataset.kind === kv);
      f.style.display = ok ? '' : 'none';
      if (ok) n++;
    });
    if (gcount) gcount.textContent = n + ' / ' + figs.length;
  }
  [gv, gk].forEach(function(el){ if (el) el.addEventListener('change', applyGallery); });
  applyRows(); applyGallery();
})();
