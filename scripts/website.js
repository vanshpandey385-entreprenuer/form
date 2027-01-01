/* Registration form, header and scrolling */
const ENDPOINT = '/api/register';
const q = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
const fw = q('[name=workout]'),
  fe = q('[name=equipment]');
const eqf = () => {
  const h = fw.value === 'Home',
    d = h && fe.value === 'With dumbbells';
  q('#eqf').hidden = !h;
  fe.disabled = !h;
  q('#kgf').hidden = !d;
  q('[name=dumbbell_kg]').disabled = !d;
  q('#dtf').hidden = !d;
  q('[name=dumbbell_type]').disabled = !d;
};
fe.onchange = eqf;
const pick = () => {
  const h = q('#pick').value === 'hm',
    w = q('[name=eq]:checked').value,
    id = h ? (w === 'With dumbbells' ? 'hmd' : 'hm') : 'gym';
  q('#eq').hidden = !h;
  all('.wp').forEach((p) => p.classList.toggle('on', p.id === id));
};
q('#pick').onchange = () => {
  fw.value = q('#pick').value === 'hm' ? 'Home' : 'Gym';
  eqf();
  pick();
};
all('[name=eq]').forEach(
  (r) =>
    (r.onchange = () => {
      fe.value = r.value;
      eqf();
      pick();
    }),
);
fw.onchange = eqf;
eqf();
pick();
q('#f').onsubmit = async (e) => {
  e.preventDefault();
  const m = q('#msg'),
    b = e.target.querySelector('button');
  const prof = Object.fromEntries(new FormData(e.target)),
    keep = () => {
      try {
        localStorage.setItem('formProfile', JSON.stringify(prof));
        const d = JSON.parse(localStorage.getItem('formApp_v1')) || { log: {} };
        d.p = prof;
        localStorage.setItem('formApp_v1', JSON.stringify(d));
      } catch (x) {}
    };
  if (!ENDPOINT) {
    keep();
    m.textContent =
      "Email isn't connected yet, so none was sent. Your plan is saved on this device.";
    setTimeout(() => window.openPlan(), 1200);
    return;
  }
  b.disabled = true;
  m.textContent = 'Sending…';
  try {
    const r = await (
      await fetch(ENDPOINT, { method: 'POST', body: new URLSearchParams(new FormData(e.target)) })
    ).json();
    if (!r.ok) throw 0;
    keep();
    m.textContent = 'Check your email (and spam folder) to continue.';
  } catch (x) {
    m.textContent = "We couldn't register you. Please try again.";
  }
  b.disabled = false;
};
const nav = q('header nav'),
  bar = document.createElement('span');
bar.id = 'bar';
nav.prepend(bar);
function move(a) {
  a = a || q('nav a.on');
  if (!a) {
    bar.style.opacity = 0;
    return;
  }
  bar.style.cssText = `opacity:1;width:${a.offsetWidth}px;height:${a.offsetHeight}px;transform:translate(${a.offsetLeft}px,${a.offsetTop}px)`;
}
const links = [...all('nav a:not(.btn)')],
  db = q('#db');
let cur = links[0],
  tick = 0;
links.forEach((l) => {
  l.onmouseenter = l.onfocus = () => move(l);
  l.onblur = () => move();
});
nav.onmouseleave = () => move();
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
function onScroll() {
  tick = 0;
  const p = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  q('#prog').style.transform = `scaleX(${p})`;
  if (!still) {
    all('[data-speed]').forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      let d = (r.top + r.height / 2 - innerHeight / 2) * el.dataset.speed;
      if (el.classList.contains('ghost-w')) d = Math.max(-40, Math.min(40, d * 0.4));
      el.style.translate = el.dataset.x ? `${d}px 0` : `0 ${d}px`;
    });
    all('.hero,.banner').forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--py', -(r.top + r.height / 2 - innerHeight / 2) * 0.22 + 'px');
    });
  }
  const h = sectionOf(location.pathname);
  let now = links[0];
  if (h === 'register') now = null;
  else if (h === 'login') now = q('header a[href="/login"]');
  else
    for (const l of links) {
      const t = q('#' + sectionOf(l.getAttribute('href')));
      if (!t.hidden && t.getBoundingClientRect().top < innerHeight * 0.4) now = l;
    }
  links.forEach((l) => l.classList.toggle('on', l === now));
  move();
}
const req = () => {
  if (!tick) tick = requestAnimationFrame(onScroll);
};
addEventListener('scroll', req, { passive: true });
addEventListener('resize', () => {
  move();
  req();
});
document.fonts.ready.then(() => move());
onScroll();
move();
const SOLO = ['register', 'login'];
function sectionOf(path) {
  return path.slice(1) || 'home';
}
function view() {
  let h = sectionOf(location.pathname);
  if (!document.querySelector(`main .page#${CSS.escape(h)}`)) h = 'home';
  all('main .page').forEach((p) => (p.hidden = p.id !== h));
  q('main>.run') && (q('main>.run').hidden = h !== 'home');
  q('#ft').hidden = h === 'login' || h === 'register';
  document.title = h === 'home' ? 'FORM · Gym and home workouts' : `FORM · ${h[0].toUpperCase() + h.slice(1)}`;
  req();
  return true;
}
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
if (!still)
  all('article,details,.phone,form,.cols>div').forEach((el) => {
    el.classList.add('rv');
    io.observe(el);
  });
