/* Tab switching and start-up */
$('bStart').onclick = startWk;
$('gExit').onclick = closeG;
function tab(t) {
  document.body.dataset.tab = t;
  document.querySelectorAll('.nb').forEach((b) => b.classList.toggle('on', b.dataset.t === t));
  try {
    const h = { home: 'home', work: 'workouts', prog: 'progress', prof: 'profile', body: 'body', ward: 'wardrobe' }[t];
    parent.setPlanRoute?.(h);
  } catch (e) {}
  window.scrollTo(0, 0);
}
const HM = { home: 'home', workouts: 'work', progress: 'prog', profile: 'prof', body: 'body', wardrobe: 'ward' };
window.showTab = (name) => {
  const t = HM[name];
  if (t && document.body.dataset.tab !== t) tab(t);
};
document.querySelectorAll('.nb').forEach((b) => {
  b.onclick = () => tab(b.dataset.t);
});
$('fab').onclick = () => {
  if (PL[sel].i.length) startWk();
  else tab('work');
};
$('bStart2').onclick = startWk;
function pf() {
  const p = S.prof;
  $('pf').innerHTML =
    '<h3>Your profile</h3>' +
    (p
      ? `<p>${p.sex}, ${p.age} years, ${p.h} cm, ${p.w} kg</p><p>Goal: ${p.goal}</p><p>${p.diet} · ${p.days} training days a week · ${p.exp}</p>`
      : '<p>No profile yet.</p>');
}
const _nut = nut;
nut = () => {
  _nut();
  pf2();
};
function cfg() {
  return Object.assign(
    { name: 'Vansh', rest: 30, sound: true, still: false, wake: true, spot: '', theme: 'dark' },
    S.set,
  );
}
function applyTheme() {
  const t = cfg().theme === 'light' ? 'light' : 'dark',
    b = $('thm');
  document.body.dataset.theme = t;
  b.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
  b.onclick = () => {
    setCfg({ theme: t === 'dark' ? 'light' : 'dark' });
    applyTheme();
    pf2();
  };
}
function setCfg(o) {
  S.set = Object.assign(cfg(), o);
  save();
}
const toApp = (u) => {
  u = String(u || '').trim();
  if (/^spotify:/.test(u)) return u;
  const m = u.match(
    /open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|artist|track|show|episode)\/([A-Za-z0-9]+)/,
  );
  return m ? 'spotify:' + m[1] + ':' + m[2] : null;
};
const spot = () => toApp(cfg().spot) || 'spotify:search:gym%20workout';
let LT = [],
  WL = null,
  AC = null;
function relWL() {
  if (WL) {
    WL.release().catch(() => {});
    WL = null;
  }
}
function beep(f) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.frequency.value = f;
    g.gain.value = 0.08;
    o.connect(g);
    g.connect(AC.destination);
    o.start();
    o.stop(AC.currentTime + 0.15);
  } catch (e) {}
}
function totW() {
  let t = 0;
  for (const k in S.weeks) for (let i = 0; i < 6; i++) if (full(k, i)) t++;
  return t;
}
function hdr() {
  applyTheme();
  const n = cfg().name || 'Vansh';
  $('gName').textContent = n;
  $('gAv').textContent = n[0].toUpperCase();
}
function pf2() {
  hdr();
  const c = cfg(),
    p = S.prof,
    b = S.body,
    tot = totW(),
    st = streak(),
    n = c.name || 'Vansh';
  const I = p
    ? [
        ['Age', p.age + ' yrs'],
        ['Sex', p.sex],
        ['Height', p.h + ' cm'],
        ['Weight', p.w + ' kg'],
        ['BMI', (p.w / (p.h / 100) ** 2).toFixed(1)],
        ['Waist', p.wa ? p.wa + ' cm' : 'Not set'],
        ['Goal', p.goal],
        ['Diet', p.diet],
        ['Activity', p.act.split(' (')[0]],
        ['Experience', p.exp],
        ['Training days', p.days + ' a week'],
        ['Sleep', p.slp ? p.slp + ' h' : 'Not set'],
        ['Arm focus', p.arms],
        ['Injury', p.inj],
      ]
    : [];
  const B = [
    ['First workout', tot >= 1],
    ['3-day streak', st >= 3],
    ['7-day streak', st >= 7],
    ['10 workouts', tot >= 10],
    ['25 workouts', tot >= 25],
    ['50 workouts', tot >= 50],
    ['Month 3 reached', month >= 3],
    ['Month 6 reached', month >= 6],
    ['Month 12 reached', month >= 12],
  ];
  const info = p
    ? `<div class=info>${I.map((x) => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`
    : '<p>Answer the profile questions to see your details here.</p>';
  const tg = LT.length
    ? `<div class=tg>${LT.map((t) => `<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div>`
    : '<p>Your targets appear once your profile is filled in.</p>';
  const bd = `<div class=bd>${B.map((x) => `<div class='${x[1] ? 'on' : ''}'><b>${x[1] ? 'Unlocked' : 'Locked'}</b><span>${x[0]}</span></div>`).join('')}</div>`;
  const f = b[0],
    l = b[b.length - 1];
  const bp = b.length
    ? `<p>Latest (${l.d}): ${l.w || '–'} kg, waist ${l.c || '–'} cm</p>${b.length > 1 ? `<p>Since you started: weight ${f.w && l.w ? (l.w - f.w).toFixed(1) + ' kg' : '–'}, waist ${f.c && l.c ? (l.c - f.c).toFixed(1) + ' cm' : '–'}</p>` : ''}<p class=note>${b
        .slice(-5)
        .reverse()
        .map((x) => x.d + ': ' + (x.w || '–') + ' kg, ' + (x.c || '–') + ' cm')
        .join('<br>')}</p>`
    : '<p>No check-ins yet. Log your weight and waist on the Progress tab.</p>';
  const sw = (id, t, s, v) =>
    `<label class=row><span>${t}<small>${s}</small></span><input type=checkbox class=sw id=${id}${v ? ' checked' : ''}></label>`;
  const chips = ['Gym workout', 'Hip-hop workout', 'EDM workout', 'Rock workout', 'Lo-fi beats']
    .map((q) => `<a class=chip2 href='spotify:search:${encodeURIComponent(q)}'>${q}</a>`)
    .join('');
  $('pf').innerHTML =
    `<div class='panel wide hd'><div class=big-av>${n[0].toUpperCase()}</div><div><h2>${n}</h2><p>Week ${Math.floor(days / 7) + 1} of 52 · Phase ${pi + 1}: ${P.n} · Started ${S.start}</p><span class=chip>${st} day streak</span><span class=chip>${tot} workouts</span></div><button id=pfEdit class='btn p'>Edit profile</button></div>
<div class='panel wide'><h3>Body and goals</h3>${info}</div>
<div class=panel><h3>Your daily targets</h3>${tg}</div>
<div class=panel><h3>Body progress</h3>${bp}</div>
<div class='panel wide'><h3>Achievements</h3>${bd}</div>
<div class=panel><h3>Music · Spotify</h3><p class=note>Paste a Spotify playlist link (use Share, then Copy link, in the desktop app). It opens in your Spotify desktop app from the workout screen. This page cannot control playback, so press play in Spotify.</p><input id=sSp placeholder='https://open.spotify.com/playlist/...'><div class=actions><button class='btn p' id=sSave>Save playlist</button><a class=btn href='${spot()}'>Open Spotify</a></div>${chips}</div>
<div class='panel'><h3>App settings</h3><label class=row><span>Theme<small>Dark or light</small></span><select id=thIn><option value=dark>Dark</option><option value=light>Light</option></select></label><label class=row><span>Display name</span><input type=text id=nmIn maxlength=20></label><label class=row><span>Rest between sets<small>Also used for the time estimate</small></span><select id=rsIn>${[20, 30, 45, 60].map((v) => `<option value=${v}${v === c.rest ? ' selected' : ''}>${v} sec</option>`).join('')}</select></label>${sw('sdIn', 'Countdown beeps', 'Beep in the last 3 seconds of rest', c.sound)}${sw('wkIn', 'Keep screen on', 'During a guided workout', c.wake)}${sw('stIn', 'Still demo figure', 'Turn off the movement animation', c.still)}</div>
<div class='panel wide'><h3>Your data</h3><div class=actions><button class=btn id=dPlan>Restart 12-month plan from today</button><button class=btn id=dWk>Clear this week</button><button class='btn danger' id=dAll>Reset everything</button></div><p class=note>Everything is stored only in this browser. Meal and calorie numbers are estimates, not medical advice.</p></div>`;
  $('sSp').value = c.spot;
  $('nmIn').value = n;
  $('thIn').value = c.theme === 'light' ? 'light' : 'dark';
  $('thIn').onchange = (e) => {
    setCfg({ theme: e.target.value });
    applyTheme();
  };
  $('pfEdit').onclick = openOb;
  $('nmIn').onchange = (e) => {
    setCfg({ name: e.target.value.trim() || 'Vansh' });
    pf2();
  };
  $('rsIn').onchange = (e) => {
    setCfg({ rest: +e.target.value });
    render();
  };
  $('sdIn').onchange = (e) => setCfg({ sound: e.target.checked });
  $('wkIn').onchange = (e) => setCfg({ wake: e.target.checked });
  $('stIn').onchange = (e) => setCfg({ still: e.target.checked });
  $('sSave').onclick = () => {
    const v = $('sSp').value.trim();
    if (v && !toApp(v)) {
      alert(
        'Please paste a Spotify playlist link (https://open.spotify.com/playlist/...) or a spotify: link',
      );
      return;
    }
    setCfg({ spot: v });
    pf2();
  };
  $('dPlan').onclick = () => {
    if (confirm('Restart the 12-month plan from today?')) {
      S.start = ds(now);
      save();
      location.reload();
    }
  };
  $('dWk').onclick = () => {
    if (confirm('Clear all ticks for this week?')) {
      S.weeks[wk] = {};
      save();
      render();
      pf2();
    }
  };
  $('dAll').onclick = () => {
    if (confirm('Delete ALL your data on this device?')) {
      try {
        localStorage.removeItem(KEY);
      } catch (e) {}
      location.reload();
    }
  };
}
const hr = new Date().getHours();
$('gHi').textContent = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
const W = parent.FORM_PROFILE;
if (W) {
  const injury =
    { Back: 'Lower back', Shoulder: 'Shoulder', Knee: 'Knee', Wrist: 'Wrist' }[W.injury] || 'None';
  const goals = { 'Lose fat': 'Lose fat and tone', Recomposition: 'Recomposition (slow, both)' };
  S.prof = {
    age: '—',
    sex: W.gender || '—',
    h: W.height,
    w: W.weight,
    wa: '',
    goal: goals[W.goal] || W.goal,
    act: 'Not set',
    diet: W.diet === 'Vegan' ? 'Vegetarian' : W.diet,
    exp: 'Beginner',
    days: String(Math.max(4, +W.days || 6)),
    arms: W.focus === 'Arms' ? 'Yes' : 'No',
    slp: W.sleep,
    inj: injury,
  };
  save();
  if (W.name) {
    $('gName').textContent = W.name;
    $('gAv').textContent = W.name[0].toUpperCase();
  }
}
applyProfile();
setPhase();
nut();
if (!S.prof) openOb();
if (W) {
  const notes = [];
  if (W.workout === 'Gym' || W.equipment === 'Without dumbbells')
    notes.push('This plan is for home dumbbell training. A plan for your setup is not ready yet.');
  if (W.diet === 'Vegan')
    notes.push('You chose vegan: swap any dairy for soy or other plant foods.');
  if (['Neck', 'Elbow', 'Hip', 'Ankle', 'Other'].includes(W.injury))
    notes.push(
      'This plan does not adjust for your injury. Check with a doctor or physiotherapist before training.',
    );
  if (+W.days < 4)
    notes.push(
      'This app plans 4 to 6 days a week, so you are seeing 4. Rest more if you chose fewer.',
    );
  if (notes.length) {
    const p = document.createElement('p');
    p.style.cssText = 'padding:12px;border:1px solid;border-radius:10px';
    p.textContent = notes.join(' ');
    $('nut').before(p);
  }
}
const h0 = HM[parent.PLAN_TAB];
if (h0) tab(h0);
render();
