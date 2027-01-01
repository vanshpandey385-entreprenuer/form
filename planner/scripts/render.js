/* Draws the selected day, progress and body log */
function render() {
  const p = PL[sel],
    n = p.i.length,
    c = cnt(wk, sel),
    mon = monOf(now);
  $('week').innerHTML = '';
  PL.forEach((d, i) => {
    const b = document.createElement('button');
    b.className = 'day' + (i === sel ? ' active' : '') + (full(wk, i) ? ' ok' : '');
    b.innerHTML =
      '<strong>' +
      d.s +
      '</strong><span>' +
      (!PL[i].i.length ? 'Rest' : full(wk, i) ? 'Done' : cnt(wk, i) + '/' + d.i.length) +
      '</span>';
    b.onclick = () => {
      sel = i;
      render();
    };
    $('week').appendChild(b);
  });
  $('dT').textContent = p.t;
  $('dD').textContent = p.day + ' · ' + p.d;
  $('hT').textContent = p.t;
  $('hS').textContent = p.day + ' · ' + (!n ? 'Recovery' : 'Adjustable dumbbells and bodyweight');
  $('hC').textContent = !n ? 'Rest and recover' : c + ' of ' + n + ' done';
  $('hP').textContent = 'Phase ' + (pi + 1) + ' · ' + P.n;
  const st = $('st');
  st.textContent = !n
    ? 'Rest day'
    : full(wk, sel)
      ? 'Completed'
      : c
        ? 'In progress'
        : 'Not started';
  st.className = 'status' + (full(wk, sel) ? ' ok' : '');
  const L = $('list');
  L.innerHTML = '';
  if (!n)
    L.innerHTML =
      '<div class="rest"><strong>Take the day off from workouts.</strong><br>Eat enough protein, sleep 7–9 hours, and walk gently if you feel like it. Muscle grows during recovery.</div>';
  p.i.forEach((it, j) => {
    const ck = !!arr(wk, sel)[j],
      cd = document.createElement('div');
    cd.className = 'card' + (ck ? ' checked' : '');
    cd.innerHTML =
      '<label class="ex"><input type="checkbox"' +
      (ck ? ' checked' : '') +
      '><div><div class="nm"></div><div class="mt"></div></div><span class="load"></span></label><button type="button" class="vid"><span class="play"></span><span><b>Watch correct form</b><small></small></span></button>';
    cd.querySelector('.nm').textContent = it[0];
    cd.querySelector('.mt').textContent = spec(it);
    cd.querySelector('.load').textContent = loadFor(it);
    const a = cd.querySelector('.vid');
    a.querySelector('small').textContent = vidId(it[0])
      ? 'Plays here (needs internet)'
      : 'No video added yet';
    cd.dataset.j = j;
    cd.onclick = (e) => {
      if (e.target.tagName === 'INPUT') return;
      e.preventDefault();
      pick(j);
      if (innerWidth < 1100) $('vp').scrollIntoView({ block: 'nearest' });
    };
    cd.tabIndex = 0;
    cd.onkeydown = (e) => {
      if (e.target === cd && e.key === 'Enter') cd.click();
    };
    cd.querySelector('input').onchange = (e) => {
      S.weeks[wk] = S.weeks[wk] || {};
      const r = (S.weeks[wk][sel] = arr(wk, sel).slice());
      r[j] = e.target.checked;
      save();
      render();
    };
    L.appendChild(cd);
  });
  const ls = [...new Set(p.i.map(loadFor).filter((x) => / kg$/.test(x)))].sort(
    (a, b) => parseFloat(a) - parseFloat(b),
  );
  $('setup').textContent =
    (ls.length ? 'Dumbbell setups today: ' + ls.join(' · ') + ' each. ' : '') +
    (n ? 'Estimated workout: about ' + est(sel) + ' min with ' + cfg().rest + ' sec rests.' : '');
  $('bDone').style.display = !n ? 'none' : 'inline-block';
  $('bStart').style.display = !n ? 'none' : 'inline-block';
  $('bStart2').style.display = !n ? 'none' : 'block';
  let d = 0,
    t = 0;
  for (let i = 0; i < 6; i++) {
    d += Math.min(cnt(wk, i), PL[i].i.length);
    t += PL[i].i.length;
  }
  const pc = Math.round((d / t) * 100);
  $('pct').textContent = pc + '%';
  $('arc').setAttribute('stroke-dashoffset', (345.6 * (1 - pc / 100)).toFixed(1));
  $('sSt').textContent = streak();
  let tot = 0;
  for (const k in S.weeks) for (let i = 0; i < 6; i++) if (full(k, i)) tot++;
  $('sTot').textContent = tot;
  $('sWk').textContent = 'Week ' + (Math.floor(days / 7) + 1) + '/52';
  $('phase').innerHTML =
    '<h3>Your current phase</h3><h4>Phase ' +
    (pi + 1) +
    ' · ' +
    P.n +
    '</h4><p class="k">' +
    P.m +
    ' · Month ' +
    month +
    ' of 12</p><p><span class="k">Tempo:</span> ' +
    P.tempo +
    '</p><p><span class="k">Targets:</span> ' +
    P.sets +
    ' sets of ' +
    P.reps +
    ' reps per dumbbell exercise.</p>' +
    (month <= 2
      ? '<p><span class="k">Starter loads:</span> your first 2 months use lighter dumbbells (4 kg, 4 kg and 6 kg in place of 4, 6 and 10 kg) so form comes first. Loads step up from month 3.</p>'
      : month <= 4
        ? '<p><span class="k">Loads stepping up:</span> the 10 kg exercises stay at 6 kg until month 5.</p>'
        : '') +
    '<p>' +
    P.tip +
    '</p>';
  $('road').innerHTML = '';
  for (let m = 1; m <= 12; m++) {
    const e = document.createElement('div');
    e.className = 'm' + (m < month ? ' past' : m === month ? ' now' : '');
    e.textContent = m;
    $('road').appendChild(e);
  }
  const b = S.body;
  $('last').textContent = b.length
    ? 'Latest (' +
      b[b.length - 1].d +
      '): ' +
      (b[b.length - 1].w || '–') +
      ' kg, waist ' +
      (b[b.length - 1].c || '–') +
      ' cm' +
      (b.length > 1 && b[0].w && b[b.length - 1].w
        ? '. Weight change since start: ' + (b[b.length - 1].w - b[0].w).toFixed(1) + ' kg.'
        : '.')
    : 'Log your weight and waist once a week to see real progress.';
}
$('bDone').onclick = () => {
  S.weeks[wk] = S.weeks[wk] || {};
  S.weeks[wk][sel] = PL[sel].i.map(() => true);
  save();
  render();
};
$('bDay').onclick = () => {
  S.weeks[wk] = S.weeks[wk] || {};
  S.weeks[wk][sel] = [];
  save();
  render();
};
$('bWeek').onclick = () => {
  if (confirm('Clear all ticks for this week?')) {
    S.weeks[wk] = {};
    save();
    render();
  }
};
$('bBody').onclick = () => {
  const w = parseFloat($('iW').value),
    c = parseFloat($('iC').value);
  if (isNaN(w) && isNaN(c)) return;
  S.body.push({ d: ds(now), w: isNaN(w) ? null : w, c: isNaN(c) ? null : c });
  save();
  $('iW').value = '';
  $('iC').value = '';
  render();
};
$('today').textContent = now.toLocaleDateString(undefined, {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});
