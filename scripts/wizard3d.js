/* Step-by-step registration. Fills the original #f form, so the backend is unchanged. */
(() => {
  const f = document.querySelector('#f');
  if (!f) return;
  const F = (n) => f.elements[n];
  const STEPS = [['Choose your gender', ['gender']], ['What’s your goal?', ['goal']], ['Your current height', ['height']], ['Your current weight', ['weight']],
    ['Where do you train?', ['workout', 'equipment', 'dumbbell_type', 'dumbbell_kg']], ['How many days a week?', ['days']], ['Any extra focus?', ['focus']],
    ['Any painful or injured joints?', ['injury']], ['What do you eat?', ['diet']], ['Save your plan', ['name', 'email']]];
  const hide = [...f.children].filter((c) => c.id !== 'msg' && !c.querySelector?.('#msg'));
  const W = document.createElement('div'); W.className = 'wz';
  W.innerHTML = '<div class="wz-top"><button type="button" class="wz-back" aria-label="Back">‹</button><div class="wz-bar"><i></i></div></div><h3></h3><div class="wz-body"></div><p class="wz-err" role="alert"></p><button type="button" class="wz-next">Continue</button>';
  f.prepend(W); hide.forEach((c) => c.classList.add('wz-hide'));
  const $ = (s) => W.querySelector(s), body = $('.wz-body');
  let i = 0;
  const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstChild; };
  const set = (x, v) => { x.value = v; x.dispatchEvent(new Event('change', { bubbles: true })); };
  const live = () => STEPS[i][1].map(F).filter((x) => x && !x.disabled);
  const mark = () => body.querySelectorAll('.dot').forEach((d) => (d.style.display = d.dataset.j === F('injury').value ? 'block' : 'none'));
  function draw() {
    if (!F('gender').value) set(F('gender'), 'Male');
    const [title, names] = STEPS[i];
    $('h3').textContent = title; $('.wz-err').textContent = '';
    $('.wz-bar i').style.width = ((i + 1) / STEPS.length) * 100 + '%';
    $('.wz-back').style.visibility = i ? 'visible' : 'hidden';
    $('.wz-next').textContent = i === STEPS.length - 1 ? 'Create my plan' : 'Continue';
    body.textContent = '';
    if (names[0] === 'injury') body.append(el('<div>' + muscle(F('gender').value) + '</div>'));
    live().forEach((x) => {
      const n = x.name;
      if (x.tagName === 'SELECT') {
        const g = el(`<div class="wz-opts ${n === 'gender' ? 'two' : n === 'injury' ? 'chips' : ''}"></div>`);
        if (names.length > 1) body.append(el(`<small>${n.replace('_', ' ')}</small>`));
        [...x.options].filter((o) => o.value).forEach((o) => {
          const b = el(`<button type="button" aria-pressed="${x.value === o.value}">${n === 'gender' && o.value !== 'Other' ? muscle(o.value) : ''}<span></span></button>`);
          b.querySelector('span').textContent = o.text;
          b.onclick = () => { set(x, o.value);
            if (names.length > 1) return draw();
            g.querySelectorAll('button').forEach((c) => c.setAttribute('aria-pressed', c === b)); mark(); };
          g.append(b);
        });
        body.append(g);
      } else if (x.type === 'number') {
        const unit = n === 'height' ? 'cm' : 'kg', lo = +x.min || 1, hi = +x.max || 50;
        const v = x.value || (n === 'height' ? 165 : n === 'weight' ? 60 : lo);
        set(x, v);
        const d = el(`<div><label><input class="wz-num" type="number" value="${v}" min="${lo}" max="${hi}"> ${unit}</label><input class="wz-range" type="range" min="${lo}" max="${hi}" value="${v}" aria-label="${n}"></div>`);
        const [a, b] = d.querySelectorAll('input');
        a.oninput = () => { b.value = a.value; set(x, a.value); };
        b.oninput = () => { a.value = b.value; set(x, b.value); };
        body.append(d);
      } else {
        const a = el(`<input class="wz-text" type="${x.type}" placeholder="${n === 'name' ? 'Your name' : 'Email'}" autocomplete="${x.autocomplete}">`);
        a.value = x.value; a.oninput = () => (x.value = a.value); body.append(a);
      }
    });
    mark();
    const ok = f.querySelector('input[type=checkbox][required]');
    if (i === STEPS.length - 1 && ok) {
      const c = el('<label class="wz-ok"><input type="checkbox"> <span></span></label>');
      c.querySelector('span').textContent = ok.closest('label')?.textContent.trim() || 'I agree';
      c.firstChild.checked = ok.checked; c.firstChild.onchange = (e) => (ok.checked = e.target.checked); body.append(c);
    }
  }
  $('.wz-back').onclick = () => { i--; draw(); };
  $('.wz-next').onclick = () => {
    const bad = live().find((x) => !x.checkValidity()), ok = f.querySelector('input[type=checkbox][required]');
    if (bad || (i === STEPS.length - 1 && ok && !ok.checked)) return ($('.wz-err').textContent = bad ? 'Please fill in a valid ' + bad.name.replace('_', ' ') + '.' : 'Please tick the box to continue.');
    if (i < STEPS.length - 1) { i++; draw(); } else f.requestSubmit();
  };
  /* full screen while on the register page */
  const x = el('<button type="button" aria-label="Close">×</button>');
  x.onclick = () => window.navigate?.('/');
  $('.wz-top').append(x);
  setInterval(() => { const on = location.pathname === '/register'; W.classList.toggle('full', on); x.hidden = !on;
    /* move to <body> so no page section can paint over it */
    if (on && W.parentNode !== document.body) document.body.append(W);
    if (!on && W.parentNode !== f) f.prepend(W);
    document.documentElement.style.overflow = on ? 'hidden' : ''; }, 150);
  const msg = f.querySelector('#msg') || document.querySelector('#msg');
  if (msg) new MutationObserver(() => ($('.wz-err').textContent = msg.textContent)).observe(msg, { childList: true, characterData: true, subtree: true });
  draw();
})();
