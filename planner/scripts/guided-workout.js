/* Animated guided workout */
const POSES = {
  curl: [
    [120, 28, 120, 46, 120, 84, 122, 66, 122, 88, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 122, 66, 138, 52, 120, 108, 120, 130],
  ],
  wrist: [
    [120, 28, 120, 46, 120, 84, 134, 60, 152, 66, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 134, 60, 152, 52, 120, 108, 120, 130],
  ],
  tri: [
    [120, 28, 120, 46, 120, 84, 126, 26, 112, 38, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 126, 26, 126, 6, 120, 108, 120, 130],
  ],
  ohp: [
    [120, 28, 120, 46, 120, 84, 128, 62, 130, 44, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 124, 28, 124, 8, 120, 108, 120, 130],
  ],
  raise: [
    [120, 28, 120, 46, 120, 84, 122, 66, 122, 88, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 136, 47, 152, 48, 120, 108, 120, 130],
  ],
  shrug: [
    [120, 28, 120, 46, 120, 84, 121, 66, 121, 88, 120, 108, 120, 130],
    [120, 22, 120, 40, 120, 84, 121, 64, 121, 86, 120, 108, 120, 130],
  ],
  row: [
    [160, 52, 148, 62, 100, 84, 148, 86, 148, 108, 105, 108, 108, 130],
    [160, 52, 148, 62, 100, 84, 126, 74, 142, 90, 105, 108, 108, 130],
  ],
  kick: [
    [160, 52, 148, 62, 100, 84, 132, 72, 134, 94, 105, 108, 108, 130],
    [160, 52, 148, 62, 100, 84, 132, 72, 112, 74, 105, 108, 108, 130],
  ],
  hinge: [
    [120, 28, 120, 46, 120, 84, 121, 66, 122, 88, 121, 108, 120, 130],
    [158, 56, 146, 66, 100, 84, 146, 88, 146, 108, 110, 108, 110, 130],
  ],
  squat: [
    [120, 28, 120, 46, 120, 84, 128, 64, 132, 54, 122, 108, 120, 130],
    [124, 42, 122, 60, 98, 102, 134, 76, 140, 64, 142, 104, 122, 130],
  ],
  lunge: [
    [120, 28, 120, 46, 120, 84, 120, 66, 120, 88, 120, 108, 120, 130, 120, 108, 120, 130],
    [120, 36, 120, 54, 120, 92, 120, 72, 120, 94, 148, 96, 148, 130, 112, 122, 90, 130],
  ],
  calf: [
    [120, 28, 120, 46, 120, 84, 121, 66, 122, 88, 121, 108, 120, 130],
    [120, 18, 120, 36, 120, 74, 121, 56, 122, 78, 121, 98, 120, 120],
  ],
  push: [
    [36, 66, 52, 72, 118, 95, 52, 100, 52, 128, 150, 106, 184, 118],
    [36, 102, 52, 108, 118, 112, 78, 120, 52, 128, 150, 118, 184, 124],
  ],
  lpress: [
    [40, 114, 60, 116, 120, 118, 76, 122, 76, 98, 152, 96, 176, 121],
    [40, 114, 60, 116, 120, 118, 62, 90, 62, 64, 152, 96, 176, 121],
  ],
  skull: [
    [40, 114, 60, 116, 120, 118, 62, 90, 48, 102, 152, 96, 176, 121],
    [40, 114, 60, 116, 120, 118, 62, 90, 62, 64, 152, 96, 176, 121],
  ],
  pull: [
    [40, 114, 60, 116, 120, 118, 48, 110, 30, 116, 152, 96, 176, 121],
    [40, 114, 60, 116, 120, 118, 60, 90, 62, 64, 152, 96, 176, 121],
  ],
  plank: [
    [36, 84, 54, 90, 120, 104, 56, 118, 76, 122, 152, 111, 184, 118],
    [36, 86, 54, 92, 120, 106, 56, 118, 76, 122, 152, 113, 184, 119],
  ],
  bridge: [
    [40, 118, 60, 118, 112, 118, 80, 121, 102, 122, 150, 96, 172, 122],
    [40, 118, 60, 118, 112, 92, 80, 121, 102, 122, 152, 94, 172, 122],
  ],
  dead: [
    [40, 114, 60, 116, 110, 118, 62, 92, 62, 66, 112, 92, 140, 92, 140, 116, 172, 121],
    [40, 114, 60, 116, 110, 118, 44, 106, 26, 116, 140, 116, 172, 121, 112, 92, 140, 92],
  ],
  super: [
    [170, 112, 150, 114, 80, 116, 168, 112, 186, 110, 56, 118, 32, 120],
    [172, 98, 150, 106, 80, 114, 170, 98, 188, 90, 56, 108, 32, 100],
  ],
  skip: [
    [120, 28, 120, 46, 120, 84, 128, 66, 138, 76, 120, 108, 120, 130],
    [120, 14, 120, 32, 120, 70, 128, 52, 138, 62, 118, 92, 114, 112],
  ],
};
const PR = [
  [/warm|jumping|skipping/, 'skip'],
  [/wrist/, 'wrist'],
  [/upright|lateral|front raise/, 'raise'],
  [/overhead dumbbell triceps/, 'tri'],
  [/shoulder press|arnold|cool-down/, 'ohp'],
  [/kickback/, 'kick'],
  [/shrug/, 'shrug'],
  [/row|reverse fly|rear delt/, 'row'],
  [/curl/, 'curl'],
  [/lunge|split squat/, 'lunge'],
  [/deadlift/, 'hinge'],
  [/squat|wall sit/, 'squat'],
  [/calf/, 'calf'],
  [/push-up/, 'push'],
  [/skull/, 'skull'],
  [/pullover/, 'pull'],
  [/press|floor fly/, 'lpress'],
  [/plank|mountain/, 'plank'],
  [/bridge/, 'bridge'],
  [/dead bug|bicycle/, 'dead'],
  [/superman/, 'super'],
];
const pat = (n) => {
  n = n.toLowerCase();
  for (const r of PR) if (r[0].test(n)) return r[1];
  return 'ohp';
};
const secs = (it) =>
  ({ pl: +(String(P.pl).match(/[0-9]+/g) || [30]).pop(), wu: 60, cd: 60, sk: 30 })[it[2]] || 0;
const mid = (s) => {
  const m = String(s).match(/[0-9]+/g) || [10];
  return m.reduce((a, b) => +a + +b, 0) / m.length;
};
const est = (i) =>
  Math.round(
    PL[i].i.reduce(
      (t, it) =>
        t + setsOf(it) * ((secs(it) || mid(it[2] === 'db' ? P.reps : P.bw) * 4.5) + cfg().rest),
      0,
    ) / 60,
  );
const repTxt = (it) => {
  const k = it[2],
    x = it[3] || '';
  return k === 'db'
    ? P.reps + ' reps' + x
    : k === 'bw'
      ? P.bw + ' reps' + x
      : secs(it) +
        ' sec' +
        (k === 'pl'
          ? ' hold'
          : k === 'sk'
            ? ' easy skipping'
            : k === 'wu'
              ? ' warm-up'
              : ' stretch');
};
const loadTxt = (it) => {
  if (it[2] !== 'db') return it[1] === 'Rope' ? 'Skipping rope' : 'Bodyweight';
  const l = loadFor(it);
  return /each|goblet|sumo|overhead|pullover/i.test((it[3] || '') + it[0])
    ? 'One ' + l + ' dumbbell'
    : l + ' dumbbell in each hand';
};
let G = null,
  TM = 0,
  FIG = null;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(ts) {
  requestAnimationFrame(frame);
  if (!FIG || !$('fT')) return;
  const pd = FIG.key === 'skip' ? 900 : 3200,
    e = RM || cfg().still ? 1 : (1 - Math.cos((ts / pd) * 2 * Math.PI)) / 2,
    z = POSES[FIG.key],
    q = z[0].map((v, i) => v + (z[1][i] - v) * e);
  if (q.length < 18) q.push(q[10], q[11], q[12], q[13]);
  const pt = (...i) => i.map((a) => q[a] + ',' + q[a + 1]).join(' ');
  $('fT').setAttribute('points', pt(0, 2, 4));
  $('fA').setAttribute('points', pt(2, 6, 8));
  $('fL').setAttribute('points', pt(4, 10, 12));
  $('fL2').setAttribute('points', pt(4, 14, 16));
  $('fH').setAttribute('cx', q[0]);
  $('fH').setAttribute('cy', q[1]);
  const d = $('fD');
  d.setAttribute('cx', q[8]);
  d.setAttribute('cy', q[9]);
  d.style.display = FIG.db ? 'block' : 'none';
}
requestAnimationFrame(frame);
function startWk() {
  const L = PL[sel].i;
  if (!L.length) return;
  const st = [];
  L.forEach((it, j) => {
    const n = setsOf(it);
    for (let s = 1; s <= n; s++) {
      st.push({ t: 'w', j, s, n });
      st.push({ t: 'r', j, s });
    }
  });
  st.pop();
  G = { L, st, k: 0, c: 0 };
  if (cfg().wake && navigator.wakeLock)
    navigator.wakeLock
      .request('screen')
      .then((l) => {
        WL = l;
      })
      .catch(() => {});
  $('gw').classList.add('on');
  showStep();
}
function next() {
  G.k++;
  G.k >= G.st.length ? finish() : showStep();
}
function showStep() {
  clearInterval(TM);
  const q = G.st[G.k],
    R = q.t === 'r',
    w = R ? G.st[G.k + 1] : q,
    it = G.L[w.j];
  FIG = { key: pat(it[0]), db: it[2] === 'db' };
  $('gFill').style.width = (G.k / G.st.length) * 100 + '%';
  $('gProg').textContent =
    'Exercise ' + (w.j + 1) + ' of ' + G.L.length + ' · Set ' + w.s + ' of ' + w.n;
  const fig = `<div class=stage><svg id=fig viewBox='0 0 240 150'><line class=fl x1=10 y1=134 x2=230 y2=134 /><polyline id=fT /><polyline id=fA /><polyline id=fL /><polyline id=fL2 /><circle id=fH r=9 /><circle id=fD r=6 /></svg></div>`;
  $('gBody').innerHTML = R
    ? `${fig}<h2 class=gname>Rest</h2><div class=gbig id=gC>${cfg().rest}</div><p class=gt>Next: <b>${it[0]}</b>, set ${w.s} of ${w.n}. ${repTxt(it)}, ${loadTxt(it)}.</p><div class=actions><button class='btn p' id=gSkip>Skip rest</button><button class=btn id=gMore>+10 sec</button></div>`
    : `${fig}<h2 class=gname>${it[0]}</h2><div class=gbig id=gC>${repTxt(it)}</div><div class=gload>${loadTxt(it)}</div><p class=gt>Tempo: ${P.tempo}</p><button class='btn p big' id=gDone>${secs(it) ? 'Skip timer' : 'Set done'}</button><a class=gl target=_blank rel=noopener href='${url(it[0])}'>Watch the form Short</a><a class=gl href='${spot()}'>Open Spotify for music</a>`;
  const T = R ? cfg().rest : secs(it);
  if (T) {
    G.c = T;
    if (!R) $('gC').textContent = T + ' sec left';
    TM = setInterval(() => {
      G.c--;
      const c = $('gC');
      if (c) c.textContent = R ? G.c : G.c + ' sec left';
      if (R && cfg().sound && G.c <= 3) beep(G.c <= 0 ? 880 : 520);
      if (G.c <= 0) next();
    }, 1000);
  }
  const b = (id, f) => {
    const e = $(id);
    if (e) e.onclick = f;
  };
  b('gDone', next);
  b('gSkip', next);
  b('gMore', () => {
    G.c += 10;
  });
}
function closeG() {
  relWL();
  clearInterval(TM);
  G = null;
  FIG = null;
  $('gw').classList.remove('on');
  render();
}
function finish() {
  relWL();
  clearInterval(TM);
  FIG = null;
  S.weeks[wk] = S.weeks[wk] || {};
  S.weeks[wk][sel] = G.L.map(() => true);
  save();
  const n = G.L.length;
  G = null;
  $('gFill').style.width = '100%';
  $('gProg').textContent = 'Workout complete';
  $('gBody').innerHTML =
    `<div class=gdone><h2 class=gname>Great work!</h2><p class=gt>You finished all ${n} exercises. Eat a protein-rich meal and drink water.</p><button class='btn p big' id=gClose>Back to dashboard</button></div>`;
  $('gClose').onclick = closeG;
}
