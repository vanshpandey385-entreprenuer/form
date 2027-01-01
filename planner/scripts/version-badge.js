/* Version label */
(() => {
  const b = document.querySelector('.top .brand');
  if (b) {
    const s = document.createElement('span');
    s.className = 'ver';
    s.textContent = 'v2.0';
    b.appendChild(s);
  }
})();
