const ENDPOINT = '/api/register';
const q = s => document.querySelector(s),
  all = s => document.querySelectorAll(s);
const fw = q('[name=workout]'),
  fe = q('[name=equipment]');
const eqf = () => {
  const h = fw.value === 'Home';
  q('#eqf').hidden = !h;
  fe.disabled = !h
};
const pick = () => {
  const h = q('#pick').value === 'hm',
    w = q('[name=eq]:checked').value,
    id = h ? (w === 'With dumbbells' ? 'hmd' : 'hm') : 'gym';
  q('#eq').hidden = !h;
  all('.wp').forEach(p => p.classList.toggle('on', p.id === id))
};
q('#pick').onchange = () => {
  fw.value = q('#pick').value === 'hm' ? 'Home' : 'Gym';
  eqf();
  pick()
};
all('[name=eq]').forEach(r => r.onchange = () => {
  fe.value = r.value;
  pick()
});
fw.onchange = eqf;
eqf();
pick();
q('#f').onsubmit = async e => {
  e.preventDefault();
  const m = q('#msg'),
    b = e.target.querySelector('button');
  if (!ENDPOINT) {
    m.textContent = "Registration isn't open yet, so nothing was sent.";
    return
  }
  b.disabled = true;
  m.textContent = "Sending…";
  try {
    const r = await (await fetch(ENDPOINT, {
      method: 'POST',
      body: new URLSearchParams(new FormData(e.target))
    })).json();
    if (!r.ok) throw 0;
    m.textContent = "Check your email (and spam folder) to confirm."
  } catch (x) {
    m.textContent = "We couldn't register you. Please try again."
  }
  b.disabled = false
};
const nav = q('header nav'),
  bar = document.createElement('span');
bar.id = 'bar';
nav.prepend(bar);

function move(a) {
  a = a || q('nav a.on');
  if (!a) {
    bar.style.opacity = 0;
    return
  }
  bar.style.cssText = `opacity:1;width:${a.offsetWidth}px;height:${a.offsetHeight}px;transform:translate(${a.offsetLeft}px,${a.offsetTop}px)`
}
const links = [...all('nav a:not(.btn)')],
  db = q('#db');
let cur = links[0],
  tick = 0;
links.forEach(l => {
  l.onmouseenter = l.onfocus = () => move(l);
  l.onblur = () => move()
});
nav.onmouseleave = () => move();
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

function onScroll() {
  tick = 0;
  const p = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  q('#prog').style.transform = `scaleX(${p})`;
  if (!still) {
    all('[data-speed]').forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      let d = (r.top + r.height / 2 - innerHeight / 2) * el.dataset.speed;
      if (el.classList.contains('ghost-w')) d = Math.max(-40, Math.min(40, d * .4));
      el.style.translate = el.dataset.x ? `${d}px 0` : `0 ${d}px`
    });
    all('.hero,.banner').forEach(el => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--py', (-(r.top + r.height / 2 - innerHeight / 2) * .22) + 'px')
    })
  }
  let now = links[0];
  for (const l of links)
    if (q(l.getAttribute('href')).getBoundingClientRect().top < innerHeight * .4) now = l;
  if (p > .995) now = links.at(-1);
  if (now !== cur || !now.classList.contains('on')) {
    cur = now;
    links.forEach(l => l.classList.toggle('on', l === now));
    move()
  }
}
const req = () => {
  if (!tick) tick = requestAnimationFrame(onScroll)
};
addEventListener('scroll', req, {
  passive: true
});
addEventListener('resize', () => {
  move();
  req()
});
document.fonts.ready.then(() => move());
onScroll();
move();
document.addEventListener('click', e => {
  const l = e.target.closest('a[href^="#"]');
  if (l) {
    e.preventDefault();
    q(l.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    })
  }
});
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    io.unobserve(e.target)
  }
}), {
  threshold: .12
});
if (!still) all('article,details,.phone,form,.cols>div').forEach(el => {
  el.classList.add('rv');
  io.observe(el)
});