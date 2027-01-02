/* Animates the character pictures: arm rig (front view) and mesh warp (bench press). */
(() => {
  const ARMS = {
    male: { c: 153, sh: [68, 165], el: [40, 265], up: [[36,158],[74,156],[82,195],[68,245],[60,278],[20,270],[26,212]], lo: [[15,258],[62,268],[58,320],[57,408],[10,408],[8,325]] },
    female: { c: 143, sh: [68, 165], el: [39, 262], up: [[46,158],[74,156],[76,198],[60,246],[53,274],[22,264],[30,212]], lo: [[20,254],[57,268],[44,330],[40,402],[0,402],[4,335]] },
  };
  const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src; });
  const path = (x, pts) => { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); };
  const loop = (cv, fn) => { let seen = false; (function t(ms = 0) { if (cv.isConnected) seen = true; else if (seen) return; requestAnimationFrame(t); fn(ms / 1000); })(); };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function front(cv, sex) {
    const a = ARMS[sex], im = await load(`/img/${sex}.webp`), PAD = 75, x = cv.getContext('2d');
    cv.width = im.width + PAD * 2; cv.height = im.height;
    const mir = (p) => p.map(([u, v]) => [2 * a.c - u, v]);
    const base = Object.assign(document.createElement('canvas'), { width: im.width, height: im.height }), b = base.getContext('2d');
    b.drawImage(im, 0, 0);
    const bg = `rgb(${b.getImageData(4, 300, 1, 1).data.slice(0, 3)})`;
    b.fillStyle = b.strokeStyle = bg; b.lineWidth = 9;
    [a.up, a.lo, mir(a.up), mir(a.lo)].forEach((p) => { path(b, p); b.fill(); b.stroke(); });
    const part = (pts) => { x.save(); path(x, pts); x.clip(); x.drawImage(im, 0, 0); x.restore(); };
    const turn = ([u, v], ang) => { x.translate(u, v); x.rotate(ang); x.translate(-u, -v); };
    let k = 0, last = 0;
    loop(cv, (t) => {
      const on = cv.closest('button[aria-pressed=true]'), dt = Math.min(t - last, 0.05); last = t;
      /* selected: raise, hold with a small pump, lower, repeat */
      const goal = on && (still || t % 5 < 3.8) ? 1 : 0;
      k += (goal - k) * Math.min(1, dt * 5);
      const pump = goal && !still ? Math.sin(t * 5) * 0.04 : 0, breathe = still ? 0 : Math.sin(t * 2) * 0.006;
      x.fillStyle = bg; x.fillRect(0, 0, cv.width, cv.height);
      x.save(); x.translate(PAD, 0);
      x.translate(a.c, cv.height); x.scale(1 + breathe, 1 + breathe); x.translate(-a.c, -cv.height);
      x.drawImage(base, 0, 0);
      [1, -1].forEach((s) => {
        x.save(); if (s < 0) { x.translate(2 * a.c, 0); x.scale(-1, 1); }
        turn(a.sh, (k + pump * 0.3) * 1.45); part(a.up);
        turn(a.el, (k + pump) * 1.85); part(a.lo);
        x.restore();
      });
      x.restore();
    });
  }

  async function bench(cv, sex) {
    const im = await load(`/img/bench_${sex}.webp`), x = cv.getContext('2d'), W = (cv.width = im.width), H = (cv.height = im.height);
    /* [x, y, how much this point follows the bar] */
    const A = [[200,90,1],[355,90,1],[265,80,1],[310,88,1],[395,102,1],[430,108,1],[465,115,1],[500,122,1],[535,128,1],[570,135,1],[605,142,1],[640,149,1],[675,157,1],[735,175,1],[840,215,1],[130,140,1],[890,290,1],[330,160,.65],[728,245,.65],
      [340,225,0],[715,340,0],[590,235,0],[470,260,0],[620,300,0],[505,10,0],[900,20,0],[30,300,0],[300,420,0],[600,450,0],[900,450,0],[30,10,0],[960,380,0]];
    const NX = 28, NY = 22, V = [];
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const u = (i * W) / NX, v = (j * H) / NY;
      let s = 0, w = 0;
      A.forEach(([p, q, m]) => { const d = ((u - p) ** 2 + (v - q) ** 2) ** 2 + 1; s += m / d; w += 1 / d; });
      V.push([u, v, s / w]);
    }
    const tri = (S, D) => {
      const [[a, b], [c, d], [e, f]] = S, det = a * (d - f) + c * (f - b) + e * (b - d);
      const co = (p, q, r) => [(p * (d - f) + q * (f - b) + r * (b - d)) / det, (p * (e - c) + q * (a - e) + r * (c - a)) / det, (p * (c * f - e * d) + q * (e * b - a * f) + r * (a * d - c * b)) / det];
      const X = co(D[0][0], D[1][0], D[2][0]), Y = co(D[0][1], D[1][1], D[2][1]);
      const mx = (D[0][0] + D[1][0] + D[2][0]) / 3, my = (D[0][1] + D[1][1] + D[2][1]) / 3;
      x.save(); path(x, D.map(([u, v]) => [u + Math.sign(u - mx), v + Math.sign(v - my)])); x.clip();
      x.transform(X[0], Y[0], X[1], Y[1], X[2], Y[2]); x.drawImage(im, 0, 0); x.restore();
    };
    loop(cv, (t) => {
      const k = still ? 0 : (1 - Math.cos(t * 2.4)) / 2;
      x.drawImage(im, 0, 0);
      const D = V.map(([u, v, w]) => [u + 6 * k * w, v + 55 * k * w]);
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const n = j * (NX + 1) + i;
        [[n, n + 1, n + NX + 1], [n + 1, n + NX + 2, n + NX + 1]].forEach((T) => tri(T.map((q) => V[q]), T.map((q) => D[q])));
      }
    });
  }

  window.Anim = { front, bench };
  const scan = () => document.querySelectorAll('canvas[data-front]:not([data-on])').forEach((c) => { c.dataset.on = 1; front(c, c.dataset.front); });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
