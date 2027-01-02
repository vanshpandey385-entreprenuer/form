/* Exercise viewer */
const SK = 'hg_ex';
let exSel = {};
try {
  exSel = JSON.parse(sessionStorage.getItem(SK)) || {};
} catch (e) {}
let shown = null,
  vt = 0;
function cur() {
  const L = PL[sel].i;
  let j = exSel[sel];
  if (!(j >= 0 && j < L.length)) {
    j = L.findIndex((x, k) => !arr(wk, sel)[k]);
    if (j < 0) j = 0;
  }
  return j;
}
function pick(j) {
  exSel[sel] = j;
  try {
    sessionStorage.setItem(SK, JSON.stringify(exSel));
  } catch (e) {}
  side();
}
function mark(j, v) {
  S.weeks[wk] = S.weeks[wk] || {};
  const r = arr(wk, sel).slice();
  r[j] = v;
  S.weeks[wk][sel] = r;
  save();
  render();
}
function side() {
  const L = PL[sel].i,
    info = $('info'),
    vp = $('vp');
  info.hidden = vp.hidden = !L.length;
  if (!L.length) {
    vp.textContent = '';
    shown = null;
    return;
  }
  const j = cur(),
    it = L[j],
    done = !!arr(wk, sel)[j];
  [...$('list').children].forEach((c) => c.classList.toggle('sel', +c.dataset.j === j));
  info.innerHTML =
    '<p class="note">Exercise ' +
    (j + 1) +
    ' of ' +
    L.length +
    (done ? ' · Completed' : '') +
    '</p><h3></h3><p></p><p></p><p class="note"></p><div class="actions"><button class="btn" id="xP">Previous</button><button class="btn p" id="xD">' +
    (done ? 'Undo complete' : 'Mark complete') +
    '</button><button class="btn" id="xN">Next</button></div>';
  const q = info.querySelectorAll('h3,p');
  q[1].textContent = it[0];
  q[2].textContent = spec(it) + ' · ' + loadTxt(it);
  q[3].textContent = 'Tempo: ' + P.tempo;
  q[4].textContent = P.tip;
  $('xP').disabled = !j;
  $('xN').disabled = j === L.length - 1;
  $('xP').onclick = () => pick(j - 1);
  $('xN').onclick = () => pick(j + 1);
  $('xD').onclick = () => mark(j, !done);
  const id = vidId(it[0]),
    on = document.body.dataset.tab === 'work' && !$('gw').classList.contains('on'),
    key = on ? it[0] + '|' + navigator.onLine : null;
  if (key === shown) return;
  shown = key;
  clearTimeout(vt);
  vp.textContent = '';
  if (!on) return;
  const fig = document.createElement('div');
  fig.className = 'f3d';
  fig.dataset.ex = it[0];
  fig.dataset.sex = S.me?.g === 'Female' ? 'Female' : 'Male';
  vp.appendChild(fig);
  const h = document.createElement('h3');
  h.textContent = it[0] + ' form video';
  vp.appendChild(h);
  const f = document.createElement('div');
  f.id = 'frame';
  f.innerHTML = '<div id="vmsg"></div>';
  vp.appendChild(f);
  const m = f.firstChild;
  if (!id) {
    m.textContent = 'No video has been added for this exercise yet.';
  } else if (!navigator.onLine) {
    m.textContent = 'You are offline. Connect to the internet to play this video.';
  } else {
    m.textContent = 'Loading video…';
    const i = document.createElement('iframe');
    i.title = it[0] + ' demonstration';
    i.referrerPolicy = 'strict-origin-when-cross-origin';
    i.allow = 'encrypted-media; picture-in-picture; fullscreen';
    i.allowFullscreen = true;
    i.onload = () => {
      clearTimeout(vt);
      m.hidden = true;
    };
    i.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1';
    f.appendChild(i);
    vt = setTimeout(() => {
      m.textContent = 'The video is taking too long to load. Check your connection.';
    }, 12000);
  }
  const p = document.createElement('p');
  p.className = 'note';
  if (location.protocol === 'file:') p.append('If the player shows Error 153, see README.txt. ');
  const a = document.createElement('a');
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.href = url(it[0]);
  a.style.color = 'var(--h)';
  a.textContent = id
    ? 'Video unavailable? Open the original'
    : 'Search for a demonstration on YouTube';
  p.appendChild(a);
  vp.appendChild(p);
}
function bars(t, d, max) {
  if (!d.some((x) => x[1]))
    return (
      '<h3>' +
      t +
      '</h3><p class="empty">No full workouts logged yet. Finish one and your chart starts here.</p>'
    );
  return (
    '<h3>' +
    t +
    '</h3><div class="bars" role="img" aria-label="' +
    t +
    ': ' +
    d.map((x) => x[0] + ' ' + x[1]).join(', ') +
    '">' +
    d
      .map(
        (x) =>
          '<div><b>' +
          x[1] +
          '</b><i style="height:' +
          (x[1] / max) * 75 +
          '%"></i>' +
          x[0] +
          '</div>',
      )
      .join('') +
    '</div>'
  );
}
function stats() {
  const log = [];
  for (const k in S.weeks)
    for (let i = 0; i < 7; i++) {
      const n = Math.min(cnt(k, i), PL[i].i.length);
      if (n)
        log.push({
          d: addD(new Date(k + 'T12:00:00'), i),
          n,
          f: full(k, i),
          t: PL[i].t,
          of: PL[i].i.length,
        });
    }
  log.sort((a, b) => b.d - a.d);
  const weeks = [...Array(8)].map((_, x) => {
    const m = addD(monOf(now), -7 * (7 - x)),
      k = ds(m);
    return [
      m.getDate() + '/' + (m.getMonth() + 1),
      PL.reduce((t, p, i) => t + (full(k, i) ? 1 : 0), 0),
    ];
  });
  const months = [...Array(6)].map((_, x) => {
    const m = new Date(now.getFullYear(), now.getMonth() - 5 + x, 1);
    return [
      m.toLocaleDateString(undefined, { month: 'short' }),
      log.filter(
        (l) => l.f && l.d.getMonth() === m.getMonth() && l.d.getFullYear() === m.getFullYear(),
      ).length,
    ];
  });
  let best = 0,
    run = 0;
  if (log.length)
    for (let d = new Date(log[log.length - 1].d); d <= now; d = addD(d, 1)) {
      const i = dow(d);
      if (!PL[i].i.length) continue;
      if (full(ds(monOf(d)), i)) best = Math.max(best, ++run);
      else if (ds(d) !== ds(now)) run = 0;
    }
  let nx = '';
  for (let k = 1; k < 8; k++) {
    const i = (dow(now) + k) % 7;
    if (PL[i].i.length) {
      nx = PL[i].day + ': ' + PL[i].t;
      break;
    }
  }
  $('dash').innerHTML =
    bars('Workouts completed per week', weeks, 7) + '<p><b>Next workout:</b> ' + nx + '</p>';
  $('hist').innerHTML =
    bars('Workouts completed per month', months, 31) +
    '<p><b>Longest streak:</b> ' +
    best +
    ' · <b>Exercises completed:</b> ' +
    log.reduce((t, l) => t + l.n, 0) +
    '</p><h3>Recent history</h3>' +
    (log.length
      ? log
          .slice(0, 10)
          .map(
            (l) =>
              '<p>' +
              l.d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) +
              ': ' +
              l.t +
              ', ' +
              l.n +
              ' of ' +
              l.of +
              '</p>',
          )
          .join('')
      : '<p>No workouts logged yet. Tick an exercise to start your history.</p>');
}
const _r = render;
render = function () {
  _r();
  side();
  stats();
};
new MutationObserver(side).observe(document.body, {
  attributes: true,
  attributeFilter: ['data-tab'],
});
new MutationObserver(side).observe($('gw'), { attributes: true, attributeFilter: ['class'] });
addEventListener('online', side);
addEventListener('offline', side);
render();
