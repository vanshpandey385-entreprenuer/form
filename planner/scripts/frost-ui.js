/* Frosted theme behaviour */
(() => {
  const el = (h) => {
    const t = document.createElement('template');
    t.innerHTML = h.trim();
    return t.content.firstChild;
  };
  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );

  /* header: brand, exercise search, profile chip */
  const top = document.querySelector('.top'),
    gr = top.querySelector('.gr'),
    date = top.querySelector('.date');
  top.prepend(
    el(
      '<div class="brand"><i><svg viewBox="0 0 24 24"><path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/></svg></i>Home Gym.</div>',
    ),
  );
  const find = el(
    '<div class="find"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" type="search" autocomplete="off" placeholder="Search exercises or products..." aria-label="Search exercises"><div id="hits"></div></div>',
  );
  top.insertBefore(find, date);
  date.append(gr);
  gr.tabIndex = 0;
  gr.title = 'Open profile';
  gr.onclick = () => tab('prof');
  gr.onkeydown = (e) => {
    if (e.key === 'Enter') tab('prof');
  };
  const q = $('q'),
    hits = $('hits');
  const go = (i, j) => {
    sel = i;
    render();
    tab('work');
    pick(j);
  };
  q.oninput = () => {
    const v = q.value.trim().toLowerCase();
    hits.innerHTML = '';
    if (!v) return;
    const out = [];
    PL.forEach((d, i) =>
      d.i.forEach((it, j) => {
        if (it[0].toLowerCase().includes(v)) out.push([i, j, it[0], d.s]);
      }),
    );
    out.slice(0, 10).forEach(([i, j, n, s]) => {
      const b = el(
        '<button type="button"><span>' + esc(n) + '</span><small>' + s + '</small></button>',
      );
      b.onclick = () => {
        q.value = '';
        hits.innerHTML = '';
        go(i, j);
      };
      hits.append(b);
    });
    if (!out.length) hits.innerHTML = '<p>No exercise matches that.</p>';
    const shop = el('<button type="button"><span>Compare prices: ' + esc(q.value) + '</span></button>');
    shop.onclick = () => {
      hits.innerHTML = '';
      window.findPrices(q.value);
      q.value = '';
    };
    hits.append(shop);
  };
  q.onkeydown = (e) => {
    if (e.key === 'Enter') {
      const b = hits.querySelector('button');
      if (b) b.click();
    }
    if (e.key === 'Escape') {
      q.value = '';
      hits.innerHTML = '';
    }
  };
  document.addEventListener('click', (e) => {
    if (!find.contains(e.target)) hits.innerHTML = '';
  });

  /* dashboard */
  const fr = el(
    '<div id="fr" class="t-home"><section id="map" aria-label="This week"><div id="pins"></div><div id="now" class="panel"></div></section><section id="ov" class="panel"></section><section id="job" class="panel"></section><section id="mix" class="panel"></section><section id="yr" class="panel"></section><section id="up" class="panel"></section></div>',
  );
  document.querySelector('.wrap .hero').before(fr);
  const PIN = [
    [4, 8],
    [30, 3],
    [57, 12],
    [78, 5],
    [12, 40],
    [40, 33],
    [5, 70],
  ];
  const line = (v, fill) => {
    const m = Math.max(1, ...v),
      p = v.map(
        (y, i) => ((i / (v.length - 1)) * 100).toFixed(1) + ',' + (56 - (y / m) * 46).toFixed(1),
      );
    return (
      '<svg viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">' +
      (fill ? '<path d="M0,62 L' + p.join(' L') + ' L100,62Z" style="fill:var(--soft)"/>' : '') +
      '<polyline class="draw" pathLength="1" points="' +
      p.join(' ') +
      '" fill="none" stroke="var(--c1)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'
    );
  };
  const group = (n) =>
    /squat|lunge|deadlift|calf|glute|plank|dead bug|wall sit|crunch|mountain|superman|skipping/i.test(
      n,
    )
      ? 2
      : /row|curl|reverse fly|rear delt|shrug|pullover/i.test(n)
        ? 1
        : 0;
  function figure(it) {
    const z = POSES[pat(it[0])],
      P0 = z.map((a) => (a.length < 18 ? a.concat(a.slice(10, 14)) : a));
    const pts = (a, ix) => ix.map((i) => a[i] + ',' + a[i + 1]).join(' '),
      move = !matchMedia('(prefers-reduced-motion: reduce)').matches && !cfg().still;
    const an = (n, v0, v1) =>
      move
        ? '<animate attributeName="' +
          n +
          '" values="' +
          v0 +
          ';' +
          v1 +
          ';' +
          v0 +
          '" dur="3.2s" repeatCount="indefinite"/>'
        : '';
    return (
      '<svg viewBox="0 0 240 150" aria-hidden="true">' +
      [
        [0, 2, 4],
        [2, 6, 8],
        [4, 10, 12],
        [4, 14, 16],
      ]
        .map(
          (ix) =>
            '<polyline points="' +
            pts(P0[0], ix) +
            '">' +
            an('points', pts(P0[0], ix), pts(P0[1], ix)) +
            '</polyline>',
        )
        .join('') +
      '<circle class="hd9" r="9" cx="' +
      P0[0][0] +
      '" cy="' +
      P0[0][1] +
      '">' +
      an('cx', P0[0][0], P0[1][0]) +
      an('cy', P0[0][1], P0[1][1]) +
      '</circle></svg>'
    );
  }
  function count() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    fr.querySelectorAll('[data-n]').forEach((e) => {
      const n = +e.dataset.n,
        s = e.dataset.s || '',
        t0 = performance.now();
      const step = (t) => {
        if (!e.isConnected) return;
        const k = Math.min(1, (t - t0) / 1100);
        e.firstChild.nodeValue = Math.round(n * (1 - Math.pow(1 - k, 3))) + s;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  let key = '';
  function draw() {
    const p = PL[sel],
      L = p.i,
      c = Math.min(cnt(wk, sel), L.length),
      today = dow(now);
    /* map pins: one per day */
    $('pins').innerHTML = '';
    PL.forEach((d, i) => {
      const state = !d.i.length
        ? 'Rest'
        : full(wk, i)
          ? 'Done'
          : i === today
            ? 'Today'
            : Math.min(cnt(wk, i), d.i.length) + '/' + d.i.length;
      const b = el(
        '<button type="button" class="pin' +
          (i === sel ? ' on' : '') +
          '" aria-pressed="' +
          (i === sel) +
          '" style="left:' +
          PIN[i][0] +
          '%;top:' +
          PIN[i][1] +
          '%">' +
          d.s +
          ' <span>' +
          state +
          '</span></button>',
      );
      b.onclick = () => {
        sel = i;
        render();
      };
      $('pins').append(b);
    });
    /* selected day card */
    const nj = L.length ? cur() : 0,
      it = L[nj];
    const k = sel + '|' + nj + '|' + c + '|' + P.n + '|' + cfg().rest + '|' + cfg().still;
    if (k !== key) {
      key = k;
      $('now').innerHTML =
        (it ? figure(it) : '') +
        '<h3>' +
        esc(p.t) +
        '</h3><p class="sub">' +
        p.day +
        ' · ' +
        esc(p.d) +
        '</p>' +
        (it
          ? '<p class="big">' +
            L.length +
            ' exercises · ~' +
            est(sel) +
            ' min</p><p class="sub">' +
            (c === L.length
              ? 'All done for this day.'
              : 'Next: ' + esc(it[0]) + ' · ' + esc(loadFor(it))) +
            '</p><button type="button" class="btn p" id="frGo">' +
            (c === L.length ? 'Do it again' : c ? 'Continue workout' : 'Start workout') +
            '</button>'
          : '<p class="sub" style="margin-top:10px">Rest day. Eat well and sleep 7 to 9 hours.</p>');
      if (it) $('frGo').onclick = startWk;
    }
    /* overview */
    const weeks = [...Array(8)].map((_, x) => ds(addD(monOf(now), -7 * (7 - x))));
    const wo = weeks.map((w) => PL.reduce((t, _, i) => t + (full(w, i) ? 1 : 0), 0));
    let done = 0,
      all = 0;
    PL.forEach((d, i) => {
      done += Math.min(cnt(wk, i), d.i.length);
      all += d.i.length;
    });
    const pc = all ? Math.round((done / all) * 100) : 0;
    const max = Math.max(1, ...PL.map((d) => d.i.length));
    const lol =
      '<svg viewBox="0 0 140 62" aria-label="Exercises done each day this week">' +
      PL.map((d, i) => {
        const n = Math.min(cnt(wk, i), d.i.length),
          x = 10 + i * 20,
          y = 48 - (n / max) * 40,
          cl = i === today ? 'var(--c1)' : 'var(--muted)';
        return (
          '<line x1="' +
          x +
          '" y1="48" x2="' +
          x +
          '" y2="' +
          y +
          '" style="stroke:' +
          cl +
          '" stroke-width="2"/><circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="3.5" style="fill:' +
          cl +
          '"/><text x="' +
          x +
          '" y="61" text-anchor="middle" font-size="9" style="fill:var(--muted)">' +
          d.s[0] +
          '</text>'
        );
      }).join('') +
      '</svg>';
    const dots =
      '<svg viewBox="0 0 140 62" aria-label="Last 7 days, filled when the workout was finished">' +
      [6, 5, 4, 3, 2, 1, 0]
        .map((b, x) => {
          const d = addD(now, -b),
            i = dow(d),
            ok = full(ds(monOf(d)), i);
          return (
            '<circle cx="' +
            (10 + x * 20) +
            '" cy="32" r="7" stroke-width="1.5" style="fill:' +
            (ok ? 'var(--c1)' : 'none') +
            ';stroke:' +
            (ok ? 'var(--c1)' : 'var(--muted)') +
            '"/><text x="' +
            (10 + x * 20) +
            '" y="57" text-anchor="middle" font-size="9" style="fill:var(--muted)">' +
            PL[i].s[0] +
            '</text>'
          );
        })
        .join('') +
      '</svg>';
    const arc = 'M15 56 A55 55 0 0 1 125 56';
    const gauge =
      '<svg viewBox="0 0 140 62" aria-hidden="true"><path d="' +
      arc +
      '" fill="none" style="stroke:var(--line)" stroke-width="8" stroke-linecap="round"/>' +
      (pc
        ? '<path d="' +
          arc +
          '" pathLength="100" fill="none" stroke="var(--c1)" stroke-width="8" stroke-linecap="round" stroke-dasharray="' +
          pc +
          ' 200"/>'
        : '') +
      '</svg>';
    const tile = (t, n, u, s, g) =>
      '<div class="tile"><p class="sub">' +
      t +
      '</p><b data-n="' +
      n +
      '" data-s="' +
      s +
      '">' +
      n +
      s +
      (u ? '<em>' + u + '</em>' : '') +
      '</b>' +
      g +
      '</div>';
    $('ov').innerHTML =
      '<h3>Season overview</h3><p class="sub">Week ' +
      (Math.floor(days / 7) + 1) +
      ' of 52 · ' +
      P.n +
      '</p><div class="tiles">' +
      tile('Workouts done', totW(), 'total', '', line(wo, true)) +
      tile('Day streak', streak(), 'days', '', dots) +
      tile('Exercises', done, 'this week', '', lol) +
      tile('Week complete', pc, '', '%', gauge) +
      '</div>';
    /* segmented progress */
    $('job').innerHTML =
      '<h3>' +
      esc(p.t) +
      '</h3><div class="line"><span>Exercises done ' +
      c +
      '/' +
      L.length +
      '</span><span>' +
      (L.length ? Math.round((c / L.length) * 100) + '%' : 'Rest') +
      '</span></div><div class="segs"></div>';
    L.forEach((x, j) => {
      const b = el(
        '<button type="button" class="' +
          (arr(wk, sel)[j] ? 'on' : '') +
          '" title="' +
          esc(x[0]) +
          '" aria-label="' +
          esc(x[0]) +
          (arr(wk, sel)[j] ? ', done' : '') +
          '"></button>',
      );
      b.onclick = () => go(sel, j);
      $('job').lastChild.append(b);
    });
    /* radial mix of planned sets */
    const sets = [0, 0, 0];
    PL.forEach((d) => d.i.forEach((x) => (sets[group(x[0])] += setsOf(x))));
    const tot = sets[0] + sets[1] + sets[2] || 1,
      col = ['var(--c1)', 'var(--c2)', 'var(--text)'],
      nm = ['Push', 'Pull', 'Legs and core'];
    $('mix').innerHTML =
      '<h3>Muscle mix</h3><p class="sub">Planned sets this week</p><div class="mixr"><svg viewBox="0 0 120 120" role="img" aria-label="' +
      nm.map((n, i) => n + ' ' + sets[i] + ' sets').join(', ') +
      '">' +
      sets
        .map((v, i) => {
          const r = 52 - i * 11,
            len = (v / tot) * 75 * 1.6;
          return (
            '<g transform="rotate(135 60 60)" fill="none" stroke-width="7" stroke-linecap="round"><circle cx="60" cy="60" r="' +
            r +
            '" pathLength="100" stroke-dasharray="75 100" style="stroke:var(--line)"/>' +
            (v
              ? '<circle cx="60" cy="60" r="' +
                r +
                '" pathLength="100" stroke-dasharray="' +
                Math.min(75, len) +
                ' 100" style="stroke:' +
                col[i] +
                '"/>'
              : '') +
            '</g>'
          );
        })
        .join('') +
      '<text x="60" y="62" text-anchor="middle" font-size="17" style="fill:var(--text)">' +
      (sets[0] + sets[1] + sets[2]) +
      '</text><text x="60" y="73" text-anchor="middle" font-size="8" style="fill:var(--muted)">SETS</text></svg><ul>' +
      sets
        .map(
          (v, i) =>
            '<li style="--k:' +
            col[i] +
            '">' +
            nm[i] +
            '<b>' +
            Math.round((v / tot) * 100) +
            '%</b></li>',
        )
        .join('') +
      '</ul></div>';
    /* 12 month plan */
    const s0 = new Date(S.start + 'T12:00:00'),
      per = Array(12).fill(0);
    for (const w in S.weeks)
      for (let i = 0; i < 7; i++)
        if (full(w, i)) {
          const n = Math.round((addD(new Date(w + 'T12:00:00'), i) - s0) / 864e5);
          if (n >= -6) per[Math.min(11, Math.floor(Math.max(0, n) / 30.4375))]++;
        }
    const top12 = Math.max(8, ...per);
    $('yr').innerHTML =
      '<h3>12-month plan</h3><p class="sub">Full workouts finished in each month of your plan</p><div class="caps">' +
      per
        .map((v, i) => {
          const on = i === month - 1;
          return (
            '<div class="cap' +
            (on ? ' cur' + (i < 2 ? ' first' : i > 9 ? ' last' : '') : '') +
            '" title="Month ' +
            (i + 1) +
            ': ' +
            v +
            ' workouts"><span><i style="height:' +
            (v / top12) * 100 +
            '%"></i>' +
            (on ? '<em>Month ' + (i + 1) + ' · ' + v + '</em>' : '') +
            '</span>M' +
            (i + 1) +
            '</div>'
          );
        })
        .join('') +
      '</div>';
    /* up next */
    const left = L.map((x, j) => [x, j])
      .filter((a) => !arr(wk, sel)[a[1]])
      .slice(0, 4);
    $('up').innerHTML =
      '<h3>Up next</h3>' +
      (left.length
        ? ''
        : '<p class="sub">' +
          (L.length ? 'Every exercise is ticked.' : 'Nothing planned today.') +
          '</p>');
    left.forEach(([x, j]) => {
      const b = el(
        '<button type="button" class="msg"><i>' +
          (j + 1) +
          '</i><span><b>' +
          esc(x[0]) +
          '</b><small>' +
          esc(spec(x)) +
          ' · ' +
          esc(loadFor(x)) +
          '</small></span></button>',
      );
      b.onclick = () => go(sel, j);
      $('up').append(b);
    });
  }
  const enter = () => {
    fr.classList.remove('in');
    void fr.offsetWidth;
    fr.classList.add('in');
    count();
    clearTimeout(enter.t);
    enter.t = setTimeout(() => fr.classList.remove('in'), 2000);
  };
  const prev = render;
  render = function () {
    prev();
    draw();
  };
  let was = document.body.dataset.tab;
  new MutationObserver(() => {
    const t = document.body.dataset.tab;
    if (t !== was) {
      was = t;
      if (t === 'home') {
        draw();
        enter();
      }
    }
  }).observe(document.body, { attributes: true, attributeFilter: ['data-tab'] });
  draw();
  if (document.body.dataset.tab === 'home') enter();
})();
