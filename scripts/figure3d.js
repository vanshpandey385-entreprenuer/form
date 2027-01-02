/* 3D mannequin: <div class="f3d" data-ex="name"> mounts itself. Drag to turn. */
(() => {
  if (!window.THREE) return;
  const T = THREE, V = (a, s = 1) => new T.Vector3(a[0] * s, a[1], a[2]);
  /* joints: head, neck, pelvis, elbow, hand, knee, foot (left side, right is mirrored) */
  const P = (s) => s.split(' ').map((p) => p.split(',').map(Number));
  const ST = P('0,3.25,0 0,2.85,0 0,1.75,0 .62,2.2,0 .68,1.55,0 .3,.95,0 .32,.1,0');
  const mod = (o, b = ST) => b.map((p, i) => (o[i] ? P(o[i])[0] : p));
  const lie = (e, h, y = 0) => [[0,.3+y,-1.5],[0,.3+y,-1.1],[0,.3+y,0],[e[0],e[1]+y,e[2]],[h[0],h[1]+y,h[2]],[.35,.85+y,.55],[.35,.1,1]];
  const pr = (hy, ey, ex) => [[0,hy+.25,1.35],[0,hy,.95],[0,hy*.75,-.1],[ex,ey,.8],[.55,.08,.95],[.2,hy*.45,-.9],[.2,.08,-1.6]];
  const sq = mod({0:'0,2.4,.45',1:'0,2.05,.3',2:'0,1,-.4',3:'.55,1.5,.4',4:'.4,1.6,.8',5:'.45,.9,.35'});
  const hinge = (e, h) => [[0,2.4,1.25],[0,2.15,.9],[0,1.65,-.15],e,h,[.3,.9,.1],[.32,.1,0]];
  const EX = [
    [/jumping|warm|circle/i, [ST, mod({3:'.8,3,0',4:'.4,3.6,0',5:'.55,.95,0',6:'.8,.1,0'})]],
    [/plank/i, [pr(.75,.1,.55), pr(.8,.1,.55)]],
    [/push-?up/i, [pr(1.15,.65,.6), pr(.5,.6,1)], {}],
    [/fly(?!.*rear)/i, [lie([1,.35,-1],[1.5,.5,-1]), lie([.55,1,-1],[.12,1.55,-1])], {db:1}],
    [/skull|pullover|extension.*floor/i, [lie([.3,1,-1.15],[.2,1.65,-1.2]), lie([.3,1,-1.3],[.2,.55,-1.9])], {db:1}],
    [/floor press|squeeze press|close-grip|bench press|chest press/i, [lie([.9,.2,-.8],[.55,.85,-.85]), lie([.5,.9,-1],[.3,1.55,-1])], {db:1}],
    [/bridge|hip thrust/i, [lie([.6,.2,-.5],[.6,.15,0]), [[0,.3,-1.5],[0,.35,-1.1],[0,1,0],[.6,.2,-.6],[.6,.15,-.1],[.35,1,.65],[.35,.1,1]]], {}],
    [/single-arm.*row|one-arm.*row/i, [hinge([.6,1.6,.7],[.6,1,.8]), hinge([.65,2.3,.2],[.55,1.75,.35])], {db:1, bench:1}],
    [/row(?!.*upright)|reverse fly|rear delt|kickback/i, [hinge([.6,1.55,.75],[.55,.95,.85]), hinge([.95,2.3,.3],[.8,1.8,.4])], {db:1}],
    [/overhead.*(triceps|extension)/i, [mod({3:'.4,3.55,0',4:'.15,4.1,0'}), mod({3:'.4,3.55,-.1',4:'.15,2.95,-.5'})], {db:1}],
    [/shoulder press|arnold|overhead press/i, [mod({3:'.95,2.4,.1',4:'.8,3.1,.15'}), mod({3:'.65,3.45,0',4:'.35,4.05,0'})], {db:1}],
    [/lateral|front raise/i, [ST, mod({3:'1.05,2.75,.15',4:'1.65,2.8,.2'})], {db:1}],
    [/upright|shrug/i, [ST, mod({1:'0,2.97,0',3:'.95,2.75,0',4:'.25,2.3,.25'})], {db:1}],
    [/curl/i, [mod({3:'.55,2.1,0',4:'.65,1.5,.15'}), mod({3:'.55,2.1,0',4:'.55,2.65,.45'})], {db:1}],
    [/deadlift/i, [ST, hinge([.5,1.5,.8],[.45,.8,.8])], {db:1}],
    [/wall sit/i, [sq, sq], {wall:1}],
    [/split|lunge|bulgarian|step-?up/i, [ST, mod({0:'0,2.7,0',1:'0,2.3,0',2:'0,1.2,0'})], {db:1, lunge:1}],
    [/squat/i, [ST, sq], {}],
    [/dip/i, [mod({2:'0,1.4,.4',3:'.55,1.9,-.5',4:'.5,1.2,-.35',5:'.3,1,1',6:'.32,.1,1.4'}), mod({0:'0,2.7,0',1:'0,2.3,0',2:'0,.9,.4',3:'.6,1.75,-.8',4:'.5,1.2,-.35',5:'.3,.9,1.1',6:'.32,.1,1.4'})], {bench:1}],
    [/lat pulldown|pull-?down|chin-?up|pull-?up/i, [mod({3:'.8,2.7,0',4:'.8,2.2,0'}), mod({3:'.65,1.9,.15',4:'.65,1.35,.25'})], {db:1}],
    [/calf raise|heel raise/i, [ST, mod({5:'.3,1.05,0',6:'.32,.25,-.12'})]],
    [/dead bug|bicycle crunch|crunch|sit-?up|mountain climber/i, [pr(.75,.1,.55), pr(1.15,.55,.8)]],
    [/superman/i, [lie([.25,.8,-1.1],[.2,.8,-1.5]), lie([.25,1.15,-1.1],[.2,1.2,-1.5])]],
    [/wrist curl|reverse wrist/i, [mod({3:'.55,2.1,.1',4:'.65,1.65,.3'}), mod({3:'.55,2.1,.1',4:'.65,1.9,.45'})], {db:1}],
    [/skipping|jump rope|jump rope/i, [ST, mod({0:'0,3.45,0',1:'0,3.0,0',3:'.85,2.7,0',4:'.95,2.6,0',5:'.35,1.05,0',6:'.35,.3,0'})]],
    [/arm circles|cool-?down|stretch/i, [mod({3:'.9,2.7,0',4:'.95,2.7,0'}), mod({3:'.4,3.1,0',4:'.45,3.55,0'})]],
  ];
  function mount(el) {
    const name = el.dataset.ex || '';
    if (window.Anim && /floor press|bench press|chest press|squeeze press|close-grip/i.test(name)) {
      const cv = document.createElement('canvas'); cv.className = 'bp';
      el.classList.add('flat'); el.append(cv);
      el.insertAdjacentHTML('beforeend', '<small>Shown as a barbell bench press. Follow the equipment named in your exercise.</small>');
      window.Anim.bench(cv, (window.S?.prof || parent.FORM_PROFILE || {}).sex === 'Female' || parent.FORM_PROFILE?.gender === 'Female' ? 'female' : 'male');
      return;
    }
    const [, frames, prop = {}] = EX.find((e) => e[0].test(name)) || [0, [ST, mod({3:'.7,2.5,.1',4:'.75,2.1,.2',5:'.38,1.02,0'})], {}];
    const r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 50), g = new T.Group();
    sc.add(g, new T.HemisphereLight(0xffffff, 0x223355, .95));
    const l = new T.DirectionalLight(0xffffff, .7); l.position.set(3, 5, 4); sc.add(l);
    const mat = (c) => new T.MeshStandardMaterial({ color: c, roughness: .55, metalness: .15 });
    const skin = mat(el.dataset.dim ? 0x555a63 : 0xcfd5de), blue = mat(0x2f7bff), iron = mat(0x222831), wood = mat(0x8a93a3);
    const add = (geo, m, p = g) => { const x = new T.Mesh(geo, m); p.add(x); return x; };
    const ball = (rad, m) => add(new T.SphereGeometry(rad, 20, 14), m);
    const limb = (a, b, m) => { const x = add(new T.CylinderGeometry(b, a, 1, 16), m); return (p, q) => {
      const d = q.clone().sub(p); x.position.copy(p).addScaledVector(d, .5); x.scale.y = d.length() || .001;
      x.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); }; };
    const fem = el.dataset.sex === 'Female';
    const head = ball(.26, skin), torso = limb(fem ? .3 : .25, fem ? .35 : .47, blue), hips = ball(fem ? .34 : .28, skin), neck = limb(.11, .1, skin);
    const sides = [1, -1].map((s) => {
      const o = { s, j: [ball(.2, blue), ball(.13, skin), ball(.11, skin), ball(.17, skin), ball(.13, skin)],
        u: limb(.17, .12, skin), f: limb(.12, .08, skin), t: limb(.23, .15, skin), c: limb(.15, .09, skin) };
      o.j[4].scale.set(1, .7, 1.7);
      if (prop.db) { o.d = new T.Group(); g.add(o.d);
        const bar = add(new T.CylinderGeometry(.05, .05, .6, 10), wood, o.d); bar.rotation.z = Math.PI / 2;
        [-.3, .3].forEach((x) => { const w = add(new T.CylinderGeometry(.18, .18, .14, 20), iron, o.d); w.rotation.z = Math.PI / 2; w.position.x = x; }); }
      return o;
    });
    const box = (w, h, d, x, y, z, m) => add(new T.BoxGeometry(w, h, d), m).position.set(x, y, z);
    if (prop.bench) { const x = /row/i.test(name) ? -.65 : 0, z = /row/i.test(name) ? .8 : -.55;
      box(.9, .16, 1.4, x, 1.05, z, iron); [-.6, .6].forEach((k) => box(.7, .98, .1, x, .49, z + k, wood)); }
    if (prop.wall) box(2.4, 3.4, .15, 0, 1.7, -.75, wood);
    add(new T.CylinderGeometry(1.9, 1.9, .06, 48), mat(0x151a24)).position.y = -.05;
    let yaw = /plank|push|bridge|press|fly|skull|pullover|row|dip|dead|squat|wall|kick/i.test(name) ? 1.1 : .35, x0 = null, seen = false;
    const c = r.domElement; c.style.touchAction = 'pan-y'; c.style.cursor = 'grab';
    c.onpointerdown = (e) => { x0 = e.clientX; c.setPointerCapture(e.pointerId); };
    c.onpointerup = c.onpointercancel = () => (x0 = null);
    c.onpointermove = (e) => { if (x0 !== null) { yaw += (e.clientX - x0) / 90; x0 = e.clientX; } };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0;
    (function tick(t) {
      if (!el.isConnected) { if (seen) { r.dispose(); r.forceContextLoss(); return; } } else seen = true;
      requestAnimationFrame(tick);
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      if (w !== W) { W = w; r.setSize(w, h); cam.aspect = w / h; cam.position.set(0, 2.6, w / h < .8 ? 10 : 7.6); cam.lookAt(0, 1.8, 0); cam.updateProjectionMatrix(); }
      const k = still ? 0 : (1 - Math.cos((t || 0) / 700)) / 2;
      const J = (i, s = 1) => V(frames[0][i], s).lerp(V(frames[1][i], s), k);
      const N = J(1), Pv = J(2);
      head.position.copy(J(0)); hips.position.copy(Pv); torso(Pv, N); neck(N, J(0));
      sides.forEach((o) => {
        const s = o.s, sh = N.clone().add(new T.Vector3(s * (fem ? .4 : .5), -.08, 0)), hip = Pv.clone().add(new T.Vector3(s * .2, 0, 0));
        const E = J(3, s), H = J(4, s), K = J(5, s), F = J(6, s);
        if (prop.lunge) { K.z += s * .55 * k; F.z += s * .8 * k; if (s < 0) K.y -= .45 * k; }
        [sh, E, H, K, F].forEach((p, i) => o.j[i].position.copy(p));
        o.u(sh, E); o.f(E, H); o.t(hip, K); o.c(K, F);
        if (o.d) o.d.position.copy(H);
      });
      g.rotation.y = yaw; r.render(sc, cam);
    })();
  }
  const scan = () => document.querySelectorAll('.f3d:not([data-on])').forEach((e) => { e.dataset.on = 1; mount(e); });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();
