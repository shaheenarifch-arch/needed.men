/* Home page drawers. 1) Links such as /#watches or /#nm-belts open the right drawer and scroll to it.
   2) The arrow buttons scroll a product row. Without JavaScript the drawers still open and rows still swipe. */
(function () {
  /* Put an element just under the sticky header at once, with no scrolling animation. */
  function showAt(el) {
    var head = document.querySelector('.site-header'), gap = (head ? head.offsetHeight : 0) + 10;
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - gap), behavior: 'instant' });
  }
  /* Opening a drawer closes the one above it, which would move the page. Do both together,
     then hold the chosen drawer in view. */
  document.querySelectorAll('.drawer > summary').forEach(function (bar) {
    bar.addEventListener('click', function (e) {
      var d = bar.parentElement;
      if (d.open) return;
      e.preventDefault();
      document.querySelectorAll('.drawer[open]').forEach(function (o) { o.open = false; });
      d.open = true;
      showAt(d);
    });
  });
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1)), el = id && document.getElementById(id);
    if (!el) return;
    var d = el.closest('details.drawer');
    if (d) d.open = true;
    showAt(el); requestAnimationFrame(function () { showAt(el); });
  }
  window.addEventListener('hashchange', openFromHash);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="/#"]');
    if (a && location.pathname === '/' && a.hash === location.hash) openFromHash();
  });
  document.querySelectorAll('.row').forEach(function (row) {
    var ul = row.querySelector('ul'), b = row.querySelectorAll('.ar button');
    function update() {
      b[0].disabled = ul.scrollLeft < 3;
      b[1].disabled = ul.scrollLeft > ul.scrollWidth - ul.clientWidth - 3;
    }
    b.forEach(function (x) {
      x.addEventListener('click', function () {
        var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        ul.scrollBy({ left: Number(x.dataset.s) * ul.clientWidth * 0.85, behavior: calm ? 'auto' : 'smooth' });
      });
    });
    ul.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    var d = row.closest('details');
    if (d) d.addEventListener('toggle', update);
    update();
  });
  openFromHash();
})();
