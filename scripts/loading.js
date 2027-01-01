/* Boot screen, request bar, duplicate-submit guard and AI consent */
(() => {
  const css = document.createElement('style');
  css.textContent = `#boot{position:fixed;inset:0;z-index:999;display:grid;place-content:center;text-align:center;gap:8px;background:#111113;color:#f4f4f6;font:700 15px system-ui}
#boot b{color:#d4ff3f;font-size:30px}#net{position:fixed;top:0;left:0;right:0;height:3px;z-index:1000;background:linear-gradient(90deg,transparent,#d4ff3f,transparent) 0 0/40% 100% no-repeat;animation:net 1s linear infinite}
#net[hidden]{display:none}@keyframes net{from{background-position:-60% 0}to{background-position:160% 0}}button:disabled{opacity:.55;cursor:wait}
@media(prefers-reduced-motion:reduce){#net{animation:none;background:#d4ff3f}}`;
  document.head.append(css);
  const add = (id, html) => { const d = document.createElement('div'); d.id = id; d.innerHTML = html; document.body.append(d); return d; };
  const bar = add('net', ''); bar.hidden = true; bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', 'Loading');
  if (window === top) {
    const boot = add('boot', '<b>FORM</b>TRAIN LIKE YOU MEAN IT.');
    const done = () => boot.remove();
    addEventListener('DOMContentLoaded', done); setTimeout(done, 4000);
  }
  let active = 0;
  const real = window.fetch.bind(window);
  window.fetch = async (url, options = {}) => {
    if (String(url).includes('generativelanguage') && !localStorage.getItem('formAiConsent')) {
      if (!confirm('Send your message, profile details, workout log and any photo you chose to Google Gemini? On the free tier Google may use it to improve its products.')) throw new Error('AI consent declined');
      localStorage.setItem('formAiConsent', '1');
    }
    active++; bar.hidden = false;
    try { return await real(url, { signal: AbortSignal.timeout(30000), ...options }); }
    finally { if (!--active) bar.hidden = true; }
  };
})();
