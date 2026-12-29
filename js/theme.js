(function(){
  var els = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold: .12});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }
  var strip = document.querySelector('.clients');
  if (strip && !strip.dataset.looped) {
    strip.dataset.looped = '1';
    var track = document.createElement('div'); track.className = 'track';
    while (strip.firstChild) track.appendChild(strip.firstChild);
    var copy = track.cloneNode(true); copy.setAttribute('aria-hidden','true');
    strip.appendChild(track); strip.appendChild(copy);
  }
})();
