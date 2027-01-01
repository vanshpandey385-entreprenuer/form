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

  /* background: a gym floor seen from above, drawn here so it works offline */
  const cv = el('<canvas id="forest" aria-hidden="true"></canvas>');
  document.body.prepend(cv);
  function forest() {
    const W = innerWidth,
      H = Math.max(innerHeight, screen.height || 0),
      r = Math.min(devicePixelRatio || 1, 1.5),
      light = document.body.dataset.theme === 'light';
    cv.width = W * r;
    cv.height = H * r;
    cv.style.height = H + 'px';
    const g = cv.getContext('2d');
    g.scale(r, r);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.fillStyle = light ? '#d6d6d8' : '#131315';
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < (W * H) / 90; i++) {
      g.fillStyle =
        rnd() < 0.5
          ? light
            ? 'rgba(255,255,255,.55)'
            : 'rgba(255,255,255,.07)'
          : 'rgba(0,0,0,' + (light ? 0.09 : 0.35) + ')';
      g.fillRect(rnd() * W, rnd() * H, 1.6, 1.6);
    }
    g.strokeStyle = light ? 'rgba(0,0,0,.09)' : 'rgba(0,0,0,.55)';
    g.lineWidth = 2;
    g.beginPath();
    for (let x = 0; x < W; x += 240) {
      g.moveTo(x, 0);
      g.lineTo(x, H);
    }
    for (let y = 0; y < H; y += 240) {
      g.moveTo(0, y);
      g.lineTo(W, y);
    }
    g.stroke();
    const steel = (x0, y0, x1, y1) => {
      const s = g.createLinearGradient(x0, y0, x1, y1);
      [
        [0, '#3a3b3f'],
        [0.35, '#d9dadd'],
        [0.55, '#8b8d93'],
        [1, '#2b2c30'],
      ].forEach((c) => s.addColorStop(c[0], c[1]));
      return s;
    };
    const iron = (y0, y1) => {
      const s = g.createLinearGradient(0, y0, 0, y1);
      [
        [0, '#26272b'],
        [0.3, '#74767d'],
        [0.55, '#3b3c41'],
        [1, '#151619'],
      ].forEach((c) => s.addColorStop(c[0], c[1]));
      return s;
    };
    const shadow = () => {
      g.shadowColor = 'rgba(0,0,0,' + (light ? 0.35 : 0.75) + ')';
      g.shadowBlur = 22 * r;
      g.shadowOffsetX = 10 * r;
      g.shadowOffsetY = 16 * r;
    };
    const box = (x, y, w, h, rad, fill) => {
      g.fillStyle = fill;
      g.beginPath();
      g.roundRect ? g.roundRect(x, y, w, h, rad) : g.rect(x, y, w, h);
      g.fill();
    };
    const flat = () => {
      g.shadowColor = 'transparent';
    };
    const disc = (x, y, R, fill) => {
      g.fillStyle = fill;
      g.beginPath();
      g.arc(x, y, R, 0, 7);
      g.fill();
    };
    const ring = (x, y, R, w, col) => {
      g.strokeStyle = col;
      g.lineWidth = w;
      g.beginPath();
      g.arc(x, y, R, 0, 7);
      g.stroke();
    };
    const dumbbell = () => {
      shadow();
      box(-62, -8, 124, 16, 6, steel(0, -8, 0, 8));
      [-1, 1].forEach((d) =>
        [
          [34, 58, 16],
          [52, 76, 18],
          [72, 54, 12],
        ].forEach(([at, h, w]) => {
          box(d * at - w / 2, -h / 2, w, h, 6, iron(-h / 2, h / 2));
          flat();
        }),
      );
      g.strokeStyle = 'rgba(0,0,0,.45)';
      g.lineWidth = 1;
      g.beginPath();
      for (let x = -22; x <= 22; x += 4) {
        g.moveTo(x, -7);
        g.lineTo(x + 3, 7);
      }
      g.stroke();
    };
    const plate = (R, kg) => {
      shadow();
      const s = g.createRadialGradient(-R * 0.4, -R * 0.4, R * 0.1, 0, 0, R * 1.1);
      s.addColorStop(0, '#66686e');
      s.addColorStop(1, '#1b1c1f');
      disc(0, 0, R, s);
      flat();
      ring(0, 0, R - 3, 3, 'rgba(255,255,255,.2)');
      ring(0, 0, R * 0.72, 2, 'rgba(0,0,0,.6)');
      ring(0, 0, R * 0.72 - 2, 1, 'rgba(255,255,255,.18)');
      disc(0, 0, R * 0.24, steel(-R * 0.24, -R * 0.24, R * 0.24, R * 0.24));
      disc(0, 0, R * 0.11, '#0b0b0d');
      g.fillStyle = 'rgba(255,255,255,.55)';
      g.font = '700 ' + R * 0.2 + 'px Inter,sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(kg + ' KG', 0, -R * 0.48);
      g.fillText(kg + ' KG', 0, R * 0.48);
    };
    const barbell = () => {
      shadow();
      box(-185, -5, 370, 10, 5, steel(0, -5, 0, 5));
      [-1, 1].forEach((d) => {
        [
          [118, 104, 16],
          [136, 92, 14],
          [152, 72, 12],
        ].forEach(([at, h, w]) => {
          box(d * at - w / 2, -h / 2, w, h, 5, iron(-h / 2, h / 2));
          flat();
        });
        box(d * 106 - 4, -13, 8, 26, 3, steel(0, -13, 0, 13));
        box(d * 173 - 16, -8, 32, 16, 4, steel(0, -8, 0, 8));
      });
    };
    const kettlebell = () => {
      shadow();
      g.strokeStyle = '#54565c';
      g.lineWidth = 15;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-28, -8);
      g.bezierCurveTo(-44, -72, 44, -72, 28, -8);
      g.stroke();
      const s = g.createRadialGradient(-16, -2, 4, 0, 16, 54);
      s.addColorStop(0, '#7b7d84');
      s.addColorStop(0.5, '#34353a');
      s.addColorStop(1, '#121316');
      disc(0, 16, 46, s);
      flat();
      ring(0, 16, 24, 1.5, 'rgba(255,255,255,.16)');
    };
    const rope = () => {
      g.lineCap = 'round';
      shadow();
      g.strokeStyle = light ? '#3c3d42' : '#5a5c63';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(-70, 40);
      g.bezierCurveTo(-150, -90, 30, -100, 20, -10);
      g.bezierCurveTo(10, 70, 150, 70, 90, -30);
      g.stroke();
      [
        [-70, 40, 0.9],
        [90, -30, -2.1],
      ].forEach(([x, y, a]) => {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        box(0, -8, 54, 16, 7, iron(-8, 8));
        g.restore();
      });
    };
    const kit = [
      dumbbell,
      () => plate(58, 10),
      barbell,
      kettlebell,
      dumbbell,
      () => plate(42, 3),
      rope,
      () => plate(36, 2),
      dumbbell,
      kettlebell,
    ];
    const step = W < 700 ? 170 : 250;
    let n = 0;
    for (let row = 0, y = 70; y < H + 80; y += step * 0.82, row++)
      for (let x = row % 2 ? step * 0.55 : 30; x < W + 80; x += step) {
        g.save();
        g.translate(x + (rnd() - 0.5) * step * 0.22, y + (rnd() - 0.5) * step * 0.2);
        g.rotate((rnd() - 0.5) * 2.2);
        const s = (W < 700 ? 0.62 : 0.82) + rnd() * 0.16;
        g.scale(s, s);
        kit[(n++ * 3 + row) % kit.length]();
        g.restore();
      }
    const sh = g.createLinearGradient(0, 0, 0, H);
    sh.addColorStop(0, light ? 'rgba(222,222,224,.3)' : 'rgba(10,10,12,.22)');
    sh.addColorStop(1, light ? 'rgba(222,222,224,.65)' : 'rgba(10,10,12,.66)');
    g.fillStyle = sh;
    g.fillRect(0, 0, W, H);
  }
  let rt,
    lw = innerWidth,
    lt = document.body.dataset.theme;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (innerWidth !== lw) {
        lw = innerWidth;
        forest();
      }
    }, 200);
  });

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
    '<div class="find"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" type="search" autocomplete="off" placeholder="Search exercises..." aria-label="Search exercises"><div id="hits"></div></div>',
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
  new MutationObserver(() => {
    const t = document.body.dataset.theme;
    if (t !== lt) {
      lt = t;
      forest();
    }
  }).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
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
  forest();
  draw();
  if (document.body.dataset.tab === 'home') enter();
})();
