/* My Body, Wardrobe, body part progress and shop prices */
(() => {
  const K = KEY + ':closet', Q = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  let C = [];
  try { C = JSON.parse(localStorage.getItem(K)) || []; } catch (e) {}
  const keep = () => { try { localStorage.setItem(K, JSON.stringify(C)); return true; } catch (e) { return false; } };
  const W = parent.FORM_PROFILE || {};
  S.me = Object.assign({ g: W.gender || 'Male', h: +W.height || (S.prof && +S.prof.h) || '', log: [] }, S.me);

  const GROUPS = [['Shoulders', /shoulder press|arnold|lateral|front raise|upright|rear delt/i], ['Arms', /curl|triceps|skull|kickback/i],
    ['Back', /row|reverse fly|shrug|pullover|superman/i], ['Legs', /squat|lunge|calf|wall sit|skipping/i],
    ['Glutes', /bridge|deadlift/i], ['Core', /plank|dead bug|crunch|mountain/i], ['Chest', /press|fly|push/i]];
  function work() {
    const all = {}, month = {}, from = ds(addD(now, -28));
    GROUPS.forEach(([g]) => (all[g] = month[g] = 0));
    for (const k in S.weeks) for (const i in S.weeks[k]) (S.weeks[k][i] || []).forEach((done, j) => {
      const it = PL[i] && PL[i].i[j];
      if (!done || !it || it[2] === 'wu' || it[2] === 'cd') return;
      const g = GROUPS.find((x) => x[1].test(it[0]));
      if (!g) return;
      all[g[0]] += setsOf(it);
      if (ds(addD(new Date(k + 'T12:00:00'), +i)) >= from) month[g[0]] += setsOf(it);
    });
    return { all, month };
  }
  const level = (n) => (!n ? 'Not started' : n < 30 ? 'Starting' : n < 100 ? 'Building' : 'Strong base');
  function bars() {
    const { all, month } = work(), top = Math.max(1, ...Object.values(all));
    return Object.keys(all).map((g) => `<div class="part"><b>${g}</b><i><u style="width:${(all[g] / top) * 100}%"></u></i><small>${all[g]} sets in total, ${month[g]} in 28 days. ${level(all[g])}</small></div>`).join('');
  }
  function fat(m) {
    const h = +m.h, w = +m.waist, n = +m.neck, p = +m.hip, L = Math.log10;
    const male = w > n && n && h ? 495 / (1.0324 - 0.19077 * L(w - n) + 0.15456 * L(h)) - 450 : null;
    const fem = p && n && w + p > n && h ? 495 / (1.29579 - 0.35004 * L(w + p - n) + 0.221 * L(h)) - 450 : null;
    const v = m.g === 'Male' ? male : m.g === 'Female' ? fem : male && fem ? (male + fem) / 2 : null;
    return v > 2 && v < 70 ? +v.toFixed(1) : null;
  }
  function figure() {
    const { all } = work();
    const s = S.me.g === 'Female' ? 'female' : 'male';
    return `<img src="/img/${s}.webp" alt="Your body model" style="display:block;margin:auto;max-width:100%;height:420px;object-fit:contain;border-radius:12px"><p class="note">Sets done: ${Object.entries(all).map(([g, n]) => `${g} ${n}`).join(', ')}</p>`;
  }
  const shrink = (src, w, h, max) => {
    const c = document.createElement('canvas'), k = Math.min(1, max / Math.max(w, h));
    c.width = w * k; c.height = h * k;
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c;
  };
  const load = (file) => new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => { URL.revokeObjectURL(i.src); ok(i); };
    i.onerror = no;
    i.src = URL.createObjectURL(file);
  });

  let stream = null, timer = null;
  const stop = () => { clearInterval(timer); stream && stream.getTracks().forEach((t) => t.stop()); stream = null; };
  function scanned() {
    S.me.scanned = ds(now);
    delete S.me.scan;
    S.me.note = 'Photo taken.';
    save(); body();
  }
  async function camera() {
    stop();
    const v = Q('cam');
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      v.srcObject = stream; v.hidden = false; Q('snap').hidden = false; v.play();
    } catch (e) { Q('scanMsg').textContent = 'Camera is blocked or unavailable. Allow camera access, or upload a full body photo.'; }
  }
  function snap() {
    let n = 5;
    Q('snap').disabled = true;
    timer = setInterval(() => {
      Q('scanMsg').textContent = `Step back so your whole body shows. ${n}`;
      if (n--) return;
      const v = Q('cam'), c = shrink(v, v.videoWidth || 480, v.videoHeight || 640, 768);
      stop(); v.hidden = true; scanned(c);
    }, 1000);
  }
  const field = (id, label) => `<label>${label}<input type="number" id="m_${id}" min="20" max="250" value="${S.me[id] || ''}"></label>`;
  function body() {
    stop();
    const m = S.me, f = fat(m), first = m.log[0], last = m.log[m.log.length - 1];
    const change = m.log.length > 1 ? `${(last.bf - first.bf).toFixed(1)} points since ${first.d}` : 'Save again in a few weeks to see the change';
    const { all } = work(), total = Object.values(all).reduce((a, b) => a + b, 0), best = Object.keys(all).sort((a, b) => all[b] - all[a]);
    Q('bodyTab').innerHTML = `<div class="panel"><h3>1. Scan your body</h3><p class="note">Stand straight, full body in the frame, in fitted clothes. Your photo is not saved.</p>
      <video id="cam" playsinline muted hidden></video><div class="actions"><button class="btn p" id="open">Open camera</button><button class="btn" id="snap" hidden>Capture in 5 seconds</button><label class="btn">Upload photo<input type="file" id="pic" accept="image/*" hidden></label></div>
      <p class="note" id="scanMsg">${esc(m.note || (m.scanned ? 'Last scan: ' + m.scanned : ''))}</p></div>
      <div class="panel"><h3>2. Your measurements (cm)</h3><div class="fields"><label>Gender<select id="m_g">${['Male', 'Female', 'Other'].map((o) => `<option${o === m.g ? ' selected' : ''}>${o}</option>`).join('')}</select></label>${field('h', 'Height')}${field('neck', 'Neck')}${field('chest', 'Chest')}${field('waist', 'Waist')}${field('hip', 'Hip')}</div><button class="btn p" id="saveMe">Save measurements</button></div>
      <div class="panel"><h3>Your body model</h3><p class="note">Training done per muscle group is listed below. The character is an illustration, not a medical scan.</p>${figure()}</div>
      <div class="panel"><h3>Your progress in words</h3><p><b>Body fat:</b> ${f ? `about ${f}% (tape measure estimate). ${change}.` : 'add height, neck, waist and hip to get an estimate.'}</p>
      <p><b>Muscle work:</b> ${total ? `${total} sets done. Most trained: ${best[0]}. Needs attention: ${best[best.length - 1]}.` : 'no exercises ticked yet. Finish a workout and this updates.'}</p><p class="note">Sets show training done. They do not measure kilos of muscle gained.</p>${bars()}</div>`;
    Q('open').onclick = camera;
    Q('snap').onclick = snap;
    Q('pic').onchange = async (e) => { try { const i = await load(e.target.files[0]); scanned(shrink(i, i.width, i.height, 768)); } catch (x) { Q('scanMsg').textContent = 'That photo could not be opened.'; } };
    Q('saveMe').onclick = () => {
      ['g', 'h', 'neck', 'chest', 'waist', 'hip'].forEach((k) => (S.me[k] = k === 'g' ? Q('m_g').value : +Q('m_' + k).value || ''));
      const bf = fat(S.me);
      if (bf) S.me.log = S.me.log.filter((x) => x.d !== ds(now)).concat({ d: ds(now), bf });
      save(); body(); ward();
    };
  }

  function colour(c) {
    const { width: w, height: h } = c, d = c.getContext('2d').getImageData(w * 0.3, h * 0.3, w * 0.4 || 1, h * 0.4 || 1).data;
    let r = 0, g = 0, b = 0, n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { r += d[i] / 255; g += d[i + 1] / 255; b += d[i + 2] / 255; }
    r /= n; g /= n; b /= n;
    const hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, x = hi - lo, s = x ? x / (1 - Math.abs(2 * l - 1)) : 0;
    const hue = !x ? 0 : ((hi === r ? (g - b) / x + 6 : hi === g ? (b - r) / x + 2 : (r - g) / x + 4) * 60) % 360;
    const name = l < 0.18 ? 'black' : l > 0.82 ? 'white' : s < 0.18 ? 'grey' : ['red', 'orange', 'yellow', 'green', 'green', 'teal', 'blue', 'blue', 'purple', 'pink', 'pink', 'red'][Math.floor(hue / 30)];
    return { hue, name, plain: ['black', 'white', 'grey'].includes(name) || (name === 'blue' && l < 0.45) };
  }
  function match(a, b) {
    if (a.plain || b.plain) return [3, 'a neutral goes with the other colour'];
    const d = Math.min(Math.abs(a.hue - b.hue), 360 - Math.abs(a.hue - b.hue));
    return d < 35 ? [2, 'tones of one colour family'] : d > 150 ? [2, 'opposite colours, bold contrast'] : [0, ''];
  }
  function sizes() {
    const m = S.me, cut = m.g === 'Female' ? [83, 89, 95, 101, 107] : [86, 94, 102, 110, 118], i = cut.findIndex((x) => m.chest < x);
    return { top: m.chest ? ['XS', 'S', 'M', 'L', 'XL', 'XXL'][i < 0 ? 5 : i] : '', waist: m.waist ? Math.round(m.waist / 2.54) : '' };
  }
  function ward() {
    const by = (t) => C.filter((x) => x.type === t), s = sizes(), looks = [];
    by('Top').forEach((t) => by('Bottom').forEach((b) => {
      const [score, why] = match(t.col, b.col);
      if (score) looks.push({ score, why, items: [t, b, by('Shoes')[looks.length % (by('Shoes').length || 1)], by('Jacket')[looks.length % (by('Jacket').length || 1)]].filter(Boolean) });
    }));
    looks.sort((a, b) => b.score - a.score);
    const img = (x) => `<img src="${x.img}" alt="${x.col.name} ${x.type}">`;
    Q('wardTab').innerHTML = `<div class="panel"><h3>Scan your wardrobe</h3><p class="note">Photograph one item at a time on a plain background. Choose the type first. Photos stay in this browser.</p>
      <div class="actions"><select id="kind">${['Top', 'Bottom', 'Shoes', 'Jacket'].map((t) => `<option>${t}</option>`).join('')}</select><label class="btn p">Take or add photos<input type="file" id="cloth" accept="image/*" multiple hidden></label></div><p class="note" id="wMsg"></p>
      <div class="rack">${C.map((x, i) => `<figure>${img(x)}<figcaption>${x.col.name} ${x.type}<button data-del="${i}" aria-label="Remove">✕</button></figcaption></figure>`).join('')}</div></div>
      <div class="panel"><h3>Outfit ideas</h3>${looks.length ? looks.slice(0, 8).map((l) => `<div class="look">${l.items.map(img).join('')}<small>${l.why}</small></div>`).join('') : '<p class="note">Add at least one top and one bottom whose colours work together.</p>'}</div>
      <div class="panel"><h3>Your size</h3>${s.top || s.waist ? `<p>Top: <b>${s.top || 'add chest'}</b>. Trouser waist: <b>${s.waist || 'add waist'}</b>.</p>` : '<p>Add chest and waist in My body to get your size.</p>'}<p class="note">This is a general chart. Brands differ, so check the size chart on each site before buying.</p></div>
      <div class="panel"><h3>Compare prices</h3><div class="actions"><input id="pq" placeholder="dumbbells 10 kg, black t-shirt…" aria-label="Product"><select id="pk"><option>Gym gear</option><option>Clothes</option></select><button class="btn p" id="pgo">Search</button></div><div id="pr" aria-live="polite"></div></div>`;
    Q('cloth').onchange = async (e) => {
      const type = Q('kind').value;
      for (const f of e.target.files) {
        try {
          const i = await load(f), c = shrink(i, i.width, i.height, 220);
          C.push({ type, img: c.toDataURL('image/jpeg', 0.7), col: colour(c) });
          if (!keep()) { C.pop(); Q('wMsg').textContent = 'Storage is full. Remove some items.'; return; }
        } catch (x) {}
      }
      ward();
    };
    Q('wardTab').querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => { C.splice(+b.dataset.del, 1); keep(); ward(); }));
    Q('pgo').onclick = prices;
    Q('pq').onkeydown = (e) => { if (e.key === 'Enter') prices(); };
  }
  async function prices() {
    const q = Q('pq').value.trim(), out = Q('pr'), clothes = Q('pk').value === 'Clothes';
    if (!q) return;
    const s = sizes(), size = /jean|trouser|pant|short|jogger/i.test(q) ? s.waist : s.top;
    const note = clothes ? `<p><b>Suggested size: ${size || 'add your measurements in My body'}</b>. Check each site’s size chart.</p>` : '';
    const e = encodeURIComponent(q);
    const sites = [['Amazon', 'https://www.amazon.in/s?k='], ['Flipkart', 'https://www.flipkart.com/search?q='], clothes ? ['Myntra', 'https://www.myntra.com/'] : ['Decathlon', 'https://www.decathlon.in/search?query=']];
    const links = '<div class="actions">' + sites.map(([n, u]) => `<a class="btn" target="_blank" rel="noopener" href="${u + e}">Open ${n}</a>`).join('') + '</div>';
    out.innerHTML = '<p>Searching…</p>';
    try {
      const d = await (await fetch('/api/prices?q=' + e)).json();
      if (!d.items || !d.items.length) throw 0;
      out.innerHTML = note + d.items.map((x) => `<a class="deal" target="_blank" rel="noopener" href="${/^https:/.test(x.link) ? esc(x.link) : '#'}"><span>${esc(x.title)}<small>${esc(x.store)}</small></span><b>${esc(x.price)}</b></a>`).join('') + '<p class="note">Prices come from Google Shopping and can change. Confirm on the store page.</p>' + links;
    } catch (x) {
      out.innerHTML = note + '<p class="note">Live prices are not connected here. Open a store to see its current price.</p>' + links;
    }
  }
  window.findPrices = (q) => { tab('ward'); Q('pq').value = q; Q('pq').scrollIntoView({ block: 'center' }); prices(); };
  const parts = () => (Q('parts').innerHTML = '<h3>Body part progress</h3>' + bars());
  const prev = render;
  render = function () { prev(); parts(); };
  new MutationObserver(() => {
    const t = document.body.dataset.tab;
    if (t === 'body') body(); else stop();
    if (t === 'ward') ward();
    if (t === 'prog') parts();
  }).observe(document.body, { attributes: true, attributeFilter: ['data-tab'] });
  parts(); body(); ward();
})();
