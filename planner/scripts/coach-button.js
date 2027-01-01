/* Moves the coach button by screen size */
(() => {
  const c = document.getElementById('cBtn'),
    n = document.getElementById('nav'),
    home = c && c.parentNode,
    q = matchMedia('(min-width:1024px)');
  if (!c || !n) return;
  const f = () => (q.matches ? n : home).appendChild(c);
  q.addEventListener('change', f);
  f();
})();
