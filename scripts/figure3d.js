/* 3D mannequin with a skeleton. <div class="f3d" data-ex="name"> mounts itself. Drag to turn.
   +x = the figure's left, +y = up, +z = forward. Poses are joint targets (IK) or bone directions (FK). */
(() => {
if (!window.THREE) return;
const T = THREE, v = (a) => new T.Vector3(...a), R = Math.PI / 180;
const LEN = { arm: [.6, .62], leg: [.8, .83] };
const mx = (a) => [-a[0], a[1], a[2]];
/* limbs: D = directions (upper, lower); K = IK target + bend direction */
const D = (u, f, m, h) => ({ d: [u, f], m, h }), K = (t, p, m, ft) => ({ k: [t, p], m, h: ft });
const flip = (l) => l && { d: l.d && l.d.map(mx), k: l.k && l.k.map(mx), m: l.m && mx(l.m), h: l.h && mx(l.h) };
const mirror = (p) => ({ ...p, t: [p.t[0], -p.t[1], -p.t[2]], P: mx(p.P), aL: flip(p.aR), aR: flip(p.aL), lL: flip(p.lR), lR: flip(p.lL) });
/* a = both arms, l = both legs (right side mirrored), unless aR/lR given */
const both = (o) => { const p = { ...o }; if (o.a) { p.aL = o.aL || o.a; p.aR = o.aR || flip(o.a); } if (o.l) { p.lL = o.lL || o.l; p.lR = o.lR || flip(o.l); } delete p.a; delete p.l; return p; };
const down = D([.12,-1,0], [.08,-1,.08], [-1,0,0]), foot = (x=.3,y=.14,z=0) => K([x,y,z], [0,0,1]);
const S = both({ P: [0,1.75,0], t: [0,0,0], c: 0, hd: 0, sh: 0, g: .9, a: down, l: foot() });
const W = (o, b = S) => ({ ...b, ...both(o) });
const F = W({ P: [0,.3,0], t: [-90,0,0], l: K([.35,.14,1.05], [0,1,0]) });
const H = (pitch, o) => W({ P: [0,1.62,-.35], t: [pitch,0,0], hd: -25, ...o });
const SIT = W({ P: [0,1.15,-.1], t: [28,0,0], l: K([.55,.14,.75], [.3,0,1]) });
/* straight body from the pivot (ankle or knee) to the neck */
const prone = (ny, knee, o) => { const py = knee ? .2 : .22, pz = knee ? -.75 : -1.35, leg = knee ? .8 : 1.62, s = Math.min(1, (ny - py) / (leg + 1.1)), c = Math.sqrt(1 - s * s);
  return W({ P: [0, py + leg * s, pz + leg * c], t: [90 - Math.asin(s) / R, 0, 0], hd: -15,
    l: knee ? K([.22,.5,pz - .68], [0,-1,.2], 0, [0,0,-1]) : K([.22,py,pz], [0,-1,0], 0, [0,-1,.2]),
    _n: pz + (leg + 1.1) * c, ...o }); };
const pushup = (x, pole, knee) => { const top = prone(knee ? 1.15 : 1.34, knee), z = top._n - .05, a = K([x,.1,z], pole, [0,-1,0], [0,0,1]);
  return [[{ ...top, ...both({ a }) }, 1.1, .3, 'Press up: exhale'], [{ ...prone(.52, knee), ...both({ a }) }, 1.8, .4, 'Lower slowly: inhale']]; };
/* two-pose rep: start, contracted, [lift s, lower s], labels */
const rep = (a, b, up = 'Lift: exhale', low = 'Lower with control: inhale', u = 1.1, d = 2.8) => [[a, d, .35, low], [b, u, .5, up]];
const alt = (k) => [...k, ...k.map(([p, ...r]) => [mirror(p), ...r])];
const arms = (a, b, o = {}, base = S, ...l) => rep(W({ a, ...o }, base), W({ a: b, ...o }, base), ...l);
const curl = (m0, m1) => arms(D([.1,-1,0], [.12,-1,.1], m0), D([.1,-1,.05], [.08,.8,.6], m1), {}, S, 'Curl, squeeze the biceps');
const hold = (p, label) => [[p, 1.5, 3, label], [{ ...p, c: p.c - 2 }, 1.5, 0, label]];
/* mistakes: [text, change] */
const m = (text, f) => [text, f];
const SAG = m('Mistake: hips sagging. Brace your abs and glutes.', (p) => ({ ...p, P: [p.P[0], p.P[1] - .28, p.P[2]] }));
const ROUND = m('Mistake: rounded back. Keep your spine neutral.', (p) => ({ ...p, c: p.c + (p.t[0] > 10 ? 38 : 0), hd: 20 }));
const SWING = m('Mistake: swinging your body to lift the weight.', (p) => ({ ...p, t: [p.t[0] - (p.aL.d[1][1] > -.5 ? 16 : -6), p.t[1], p.t[2]] }));
const CAVE = m('Mistake: knees caving inward. Push them out over your toes.', (p) => p.P[1] > 1.5 ? p : { ...p, lL: { ...p.lL, k: [p.lL.k[0], [-.9,0,.5]] }, lR: { ...p.lR, k: [p.lR.k[0], [.9,0,.5]] } });
const SHRUG = m('Mistake: shoulders creeping up to your ears.', (p) => ({ ...p, sh: .15 }));
const ARCH = m('Mistake: lower back arching off the floor.', (p) => ({ ...p, c: -18 }));
const EX = {};
const add = (name, keys, o = {}) => (EX[name.toLowerCase()] = { keys, ...o });
add('idle', hold(S, ''));
/* warm-up, cool-down */
const jack = rep(W({ l: foot(.2) }), W({ a: D([.55,.85,0], [-.1,1,0], [-1,0,0]), l: foot(.75), P: [0,1.62,0] }), 'Jump out, arms overhead', 'Jump in, land softly', .45, .45).map((k) => [k[0], .45, .05, k[3]]);
const circle = (t) => { const w = t * 5; return [W({ a: D([1,.28*Math.sin(w),.28*Math.cos(w)], [1,.28*Math.sin(w),.28*Math.cos(w)], [0,-1,0]) }), 'Small, controlled arm circles']; };
const SQ = W({ P: [0,1,-.45], t: [38,0,0], hd: -20, a: D([.05,-.25,1], [0,0,1], [0,-1,0]), l: K([.42,.14,0], [.25,0,1]) });
const squat = (a, top) => rep(W({ a, l: K([.42,.14,0], [.25,0,1]) }, top || S), W({ a }, SQ), 'Drive up through your heels', 'Sit back and down', 1.3, 1.9);
add('Warm-up: jumping jacks', jack);
add('Warm-up: arm circles and jumping jacks', null, { fn: (t) => t % 9 < 4 ? circle(t) : null, then: jack });
add('Warm-up: jumping jacks and bodyweight squats', [...jack, ...jack, ...jack, ...squat(SQ.aL)]);
add('Cool-down stretch', [
  [W({ a: D([.15,1,0], [-.25,1,0], [-1,0,0]) }), 1.5, 2.5, 'Reach tall and breathe'],
  [W({ t: [0,0,16], a: D([.15,1,0], [-.5,.9,0]) }), 1.5, 2.5, 'Side stretch'], [W({ t: [0,0,-16], a: D([.15,1,0], [-.5,.9,0]) }), 2, 2.5, 'Other side'],
  [W({ aL: D([-.55,-.1,.85], [-1,0,.1]), aR: D([.1,-.5,.8], [.9,.4,0]) }), 1.5, 2.5, 'Shoulder stretch'],
  [H(85, { c: 20, hd: 20, a: D([.05,-1,0], [0,-1,0]) }), 2, 2.5, 'Fold forward, soft knees']]);
/* presses and chest */
const lie = (a, b, o, m_ = ARCH) => [arms(a, b, {}, F, 'Press: exhale'), { db: 2, mis: m_, ...o }];
const PALM = [0,0,1], IN = [-1,0,0];
add('Dumbbell floor press', ...lie(D([.75,-.12,.65], [0,1,0], PALM), D([.06,1,0], [-.04,1,0], PALM)));
add('Dumbbell squeeze press', ...lie(D([.3,-.25,.9], [-.55,.83,-.1], IN), D([-.45,.88,0], [-.4,.9,0], IN)));
add('Dumbbell floor fly', arms(D([1,-.08,0], [.7,.7,0], IN), D([.08,1,0], [-.3,.95,0], IN), {}, F, 'Hug the arms together', 'Open wide until elbows near the floor'), { db: 2, mis: ARCH });
add('Close-grip dumbbell press', ...lie(D([.18,-.2,.96], [-.25,.97,-.1], IN), D([-.18,.98,0], [-.15,.99,0], IN)));
const OUT = [.6,.2,-1];
add('Push-ups', pushup(.6, OUT), { mis: SAG });
add('Wide push-ups', pushup(.9, [1,.2,-.4]), { mis: SAG });
add('Diamond push-ups', pushup(.14, [1,.1,-.5]), { mis: SAG });
add('Slow-tempo push-ups', pushup(.6, OUT).map((k) => [k[0], 3, k[2], k[3]]), { mis: SAG });
add('Close-grip knee push-up', pushup(.34, [.4,.2,-1], 1), { mis: SAG });
/* triceps */
const ohA = D([-.22,.97,.05], [-.45,.88,0], IN), ohB = D([-.18,.98,.05], [-.42,-.45,-.79], IN);
add('Overhead dumbbell triceps extension', arms(ohB, ohA, {}, S, 'Extend the elbows'), { db: 1, mis: m('Mistake: elbows flaring out wide.', (p) => ({ ...p, ...both({ a: D([.75,.65,0], p.aL.d[1], IN) }) })) });
add('Floor skull crusher', arms(D([0,1,-.18], [-.08,-.05,-1], IN), D([0,1,-.12], [-.05,1,0], IN), {}, F, 'Extend the elbows', 'Bend elbows only'), { db: 2 });
const HG = H(62);
add('Triceps kickback', arms(D([.18,-.42,-.89], [0,-1,.05], IN), D([.18,-.42,-.89], [.06,-.34,-.94], IN), {}, HG, 'Kick back and squeeze'), { db: 2, mis: ROUND });
/* core holds */
const PL = prone(.74, 0, { a: D([.02,-1,0], [-.12,0,1], IN) });
add('Plank', hold(PL, 'Hold: straight line, keep breathing'), { mis: SAG });
const FLY = { P: [0,.34,0], t: [90,0,0] };
add('Superman hold', [[W({ ...FLY, hd: -10, a: D([.15,-.08,1], [.05,0,1], [0,-1,0]), l: D([.08,-.04,-1], [0,0,-1]) }), 1.6, .6, 'Relax down'],
  [W({ ...FLY, c: -28, hd: -15, a: D([.18,.35,1], [.08,.3,1], [0,-1,0]), l: D([.08,.26,-1], [0,.24,-1]) }), 1.2, 2.5, 'Lift chest, arms and legs']]);
/* back */
const hang = D([.12,-1,.05], [.06,-1,.08], IN);
const thighHand = K([-.34,1.28,.42], [-1,0,-.5], IN);
const oneRow = (a) => H(48, { aL: a, aR: thighHand, lL: K([.32,.14,-.5], [0,0,1]), lR: K([-.32,.14,.4], [0,0,1]) });
const sr = rep(oneRow(hang), oneRow(D([.18,.1,-1], [0,-1,-.1], IN)), 'Pull elbow to your hip', 'Lower until the arm is straight');
add('Standing single-arm dumbbell row', [...sr, ...sr, ...alt(sr).slice(2), ...alt(sr).slice(2)], { db: 2, one: 'side', mis: ROUND });
add('Bent-over dumbbell row', arms(hang, D([.3,-.05,-1], [0,-1,-.05], IN), {}, HG, 'Row to your ribs'), { db: 2, mis: ROUND });
const fly = (pitch, z) => arms(D([.15,-1,.05], [-.05,-1,.1], IN), D([1,.02,z], [1,-.18,z+.05], [0,-1,0]), {}, H(pitch), 'Open wide, squeeze shoulder blades');
add('Dumbbell reverse fly', fly(60, -.1), { db: 2, mis: ROUND });
add('Bent-over rear delt raise', fly(76, .14), { db: 2, mis: ROUND });
add('Dumbbell shrug', rep(S, W({ sh: .17 }), 'Shrug straight up', 'Lower fully', .8, 1.2), { db: 2, mis: m('Mistake: rolling the shoulders forward.', (p) => ({ ...p, c: 20, hd: 15 })) });
add('Dumbbell pullover', arms(D([-.12,.15,-1], [-.25,.05,-1], IN), D([-.15,1,.05], [-.3,.95,0], IN), {}, F, 'Pull over the chest', 'Reach back, stretch the lats'), { db: 1, mis: ARCH });
/* curls */
const SUP = [0,0,1], SUPT = [0,.5,-1], PRO = [0,0,-1], PROT = [0,-.5,1];
add('Biceps curl', curl(SUP, SUPT), { db: 2, mis: SWING });
add('Hammer curl', curl(IN, IN), { db: 2, mis: SWING });
add('Reverse curl', curl(PRO, PROT), { db: 2, mis: SWING });
const zl = curl(SUP, SUPT), zp = curl(PRO, PROT);
add('Zottman curl', [[zp[0][0], 2, .3, 'Lower with palms down'], [zl[0][0], .6, .2, 'Turn palms up'], [zl[1][0], 1.2, .3, 'Curl with palms up'], [zp[1][0], .7, .3, 'Turn palms down at the top']], { db: 2, mis: SWING });
const cc = (f) => W({ t: [36,0,-6], aL: D([-.2,-.95,.22], f, [0,.3,-1]), aR: K([-.56,1.12,.62], [-1,0,0], IN) }, SIT);
const ccr = rep(cc([-.1,-.75,.65]), cc([-.3,.8,.5]), 'Curl toward the shoulder');
add('Concentration curl', [...ccr, ...ccr, ...alt(ccr).slice(2), ...alt(ccr).slice(2)], { db: 2, one: 'side', bench: 1 });
const wr = (palm, h0, h1) => arms(D([-.05,-.85,.52], [-.05,0,1], palm, h0), D([-.05,-.85,.52], [-.05,0,1], palm, h1), {}, SIT, 'Curl the wrist only', 'Lower the wrist slowly', 1, 1.4);
add('Dumbbell wrist curl', wr([0,1,0], [0,-.75,.65], [0,.7,.7]), { db: 2, bench: 1 });
add('Reverse wrist curl', wr([0,-1,0], [0,-.7,.7], [0,.65,.75]), { db: 2, bench: 1 });
/* legs */
const gob = D([-.05,-.85,.5], [-.55,.72,.42], IN), low = D([-.32,-.95,.08], [-.36,-.93,.04], IN);
add('Bodyweight squat', squat(SQ.aL), { mis: CAVE });
add('Goblet squat', squat(gob), { db: 1, mis: CAVE });
const su = { lL: K([.72,.14,0], [.7,0,1]), lR: K([-.72,.14,0], [-.7,0,1]) };
add('Sumo squat', rep(W({ a: low, P: [0,1.62,0], ...su }), W({ a: low, P: [0,1.05,-.2], t: [22,0,0], ...su }), 'Stand and squeeze glutes', 'Sit down between your heels'), { db: 1, mis: CAVE });
const split = (y) => W({ P: [0,y,-.2], t: [8,0,0], lL: K([.25,.3,-1.05], [0,-.4,1], 0, [0,-.9,.45]), lR: K([-.28,.14,.45], [0,0,1]) });
const FRONT = m('Mistake: leaning far forward over the front knee.', (p) => p.P[1] > 1.6 ? p : { ...p, t: [40,0,0], c: 15 });
add('Reverse lunge', alt(rep(S, split(1.06), 'Lower the back knee', 'Push back to standing', 1.4, 1.2)), { db: 2, mis: FRONT });
const sp = rep(split(1.55), split(1.04), 'Lower straight down', 'Drive up', 1.6, 1.3);
add('Split squat', [...sp, ...sp, ...alt(sp).slice(2), ...alt(sp).slice(2)], { db: 2, mis: FRONT });
const hi = D([.08,-1,.04], [.04,-1,.04], PRO);
add('Dumbbell Romanian deadlift', rep(H(74, { a: hi, P: [0,1.6,-.5] }), W({ a: hi }), 'Push hips forward to stand', 'Send hips back', 1.4, 2.2), { db: 2, mis: ROUND });
const sl = rep(W({ a: hi, P: [.0,1.74,0], lL: foot(.15), lR: foot(-.15) }), H(76, { a: hi, P: [0,1.66,-.2], lL: K([.2,1.35,-1.75], [0,-1,0], 0, [0,-1,0]), lR: foot(-.15) }), 'Hinge: back leg rises', 'Return tall', 2, 1.8);
add('Single-leg Romanian deadlift', [...sl, ...sl, ...alt(sl).slice(2), ...alt(sl).slice(2)], { db: 2, mis: ROUND });
const toe = { P: [0,1.97,.08], lL: K([.3,.37,.06], [0,0,1], 0, [0,-.82,.57]), lR: K([-.3,.37,.06], [0,0,1], 0, [0,-.82,.57]) };
add('Standing calf raise', rep(S, W(toe), 'Rise onto your toes, squeeze', 'Lower heels slowly', .9, 1.6), { db: 2 });
add('Wall sit', hold(W({ P: [0,.98,-.5], a: D([.15,-1,.1], [-.05,-.7,.7], IN), l: foot(.32,.14,.3) }), 'Hold: back flat, knees near 90°'), { wall: 1, mis: m('Mistake: sitting too high.', (p) => ({ ...p, P: [0,1.4,-.5] })) });
const flat = D([.28,-.02,1], [.05,0,1], [0,-1,0]);
add('Glute bridge', rep(W({ a: flat }, F), W({ a: flat, P: [0,.92,0], t: [-117,0,0], hd: 25 }, F), 'Drive hips up, squeeze glutes', 'Lower with control'), { mis: m('Mistake: over-arching the lower back at the top.', (p) => p.P[1] < .6 ? p : { ...p, P: [0,1.15,0], c: -25 }) });
/* core moves */
const table = D([.06,1,0], [0,0,1]), long = D([.06,.22,1], [0,.18,1]), up = D([.05,1,0], [0,1,0], IN), back = D([.1,.15,-1], [0,.1,-1], IN);
const bug = W({ a: up, l: table }, F);
add('Dead bug', alt([[bug, 1.4, .3, 'Return to centre'], [{ ...bug, aL: back, lR: flip(long) }, 1.6, .5, 'Extend opposite arm and leg']]), { mis: ARCH });
const ear = D([1,.15,-.2], [-.85,.2,-.5], IN), bi = W({ t: [-82,32,0], c: 28, hd: 15, a: ear, lL: D([.06,.45,1], [0,.3,1]), lR: D([-.06,.9,-.4], [0,.1,1]) }, F);
add('Bicycle crunch', alt([[bi, .9, .25, 'Elbow toward the opposite knee']]), { mis: m('Mistake: yanking your head with your hands.', (p) => ({ ...p, hd: 60 })) });
const mt = pushup(.52, OUT)[0][0], knee = { ...mt, lL: K([.25,.35,-.15], [0,-.35,1], 0, [0,-.6,-.4]) };
add('Mountain climbers', alt([[knee, .38, 0, 'Drive knees in, hips level']]), { mis: m('Mistake: hips bouncing up high.', (p) => ({ ...p, P: [p.P[0], p.P[1] + .35, p.P[2]] })) });
/* shoulders */
add('Dumbbell shoulder press', arms(D([.95,-.3,.15], [-.08,1,.05], SUP), D([.28,.96,.05], [-.22,.97,0], SUP), {}, S, 'Press overhead'), { db: 2, mis: m('Mistake: leaning back and arching.', (p) => ({ ...p, t: [-8,0,0], c: -15 })) });
const ar = [D([.15,-.85,.5], [-.05,1,.1], PRO), D([.85,-.4,.35], [0,1,0], IN), D([.28,.96,.05], [-.22,.97,0], SUP)].map((a) => W({ a }));
add('Arnold press', [[ar[1], .8, 0, 'Lower and rotate'], [ar[0], .8, .3, 'Palms toward you'], [ar[1], .8, 0, 'Open and rotate'], [ar[2], .9, .4, 'Press overhead']], { db: 2 });
add('Lateral raise', arms(down, D([1,-.04,.18], [1,-.02,.28], [0,-1,0]), {}, S, 'Raise to shoulder height'), { db: 2, mis: SHRUG });
add('Front raise', arms(D([.08,-1,.12], [.05,-1,.15], PRO), D([.05,0,1], [0,.03,1], [0,-1,0]), {}, S, 'Raise to shoulder height'), { db: 2, mis: SWING });
add('Dumbbell upright row', arms(D([.15,-1,.15], [-.35,-.93,.1], PRO), D([1,.02,.12], [-.88,-.42,.2], PRO), {}, S, 'Elbows lead upward'), { db: 2, mis: SHRUG });
add('Skipping rope for beginners', null, { rope: 1, fn: (t) => { const w = t * 8.5, h = Math.max(0, Math.sin(w)) * .14;
  return [W({ P: [0,1.7+h,0], a: D([.35,-.93,0], [.5,-.4,.75], IN), l: K([.16,.16+h,0], [0,0,1], 0, [0,-.35,1]), _rope: w }), 'Small hops, turn from the wrists']; } });

/* ---------- solving a pose into bone directions ---------- */
const ease = (x) => x * x * x * (x * (6 * x - 15) + 10);
const dir = (a) => v(a).normalize();
const slerp = (a, b, k) => a.clone().applyQuaternion(new T.Quaternion().slerp(new T.Quaternion().setFromUnitVectors(a, b), k));
const DEF = { aL: [0,0,1], aR: [0,0,1] };
function solve(p, extra = 0) {
  const Q = new T.Quaternion().setFromEuler(new T.Euler(p.t[0]*R, p.t[1]*R, p.t[2]*R, 'YXZ'));
  const Qc = Q.clone().multiply(new T.Quaternion().setFromAxisAngle(v([1,0,0]), (p.c + extra) * R));
  const P = v(p.P), neck = P.clone().add(v([0,.45,0]).applyQuaternion(Q)).add(v([0,.65,0]).applyQuaternion(Qc));
  const s = { P, Q, c: p.c + extra, sh: p.sh, g: p.g, hd: p.hd, rope: p._rope, miss: 0, limbs: {}, free: {} };
  for (const n of ['aL','aR','lL','lR']) {
    const L = p[n], arm = n[0] === 'a', x = n[1] === 'L' ? 1 : -1, [a, b] = LEN[arm ? 'arm' : 'leg'];
    const root = arm ? neck.clone().add(v([x*.48, -.08 + p.sh, 0]).applyQuaternion(Qc)) : P.clone().add(v([x*.2,0,0]).applyQuaternion(Q));
    let u, f;
    if (L.d) { u = dir(L.d[0]); f = dir(L.d[1]); }
    else {
      const to = v(L.k[0]).sub(root), raw = to.length(), d = Math.max(.35, Math.min(a + b - .002, raw)), n1 = to.normalize();
      const pole = v(L.k[1]); pole.addScaledVector(n1, -pole.dot(n1)).normalize();
      const cos = Math.max(-1, Math.min(1, (a*a + d*d - b*b) / (2*a*d)));
      u = n1.clone().multiplyScalar(cos).addScaledVector(pole, Math.sqrt(1 - cos*cos));
      f = n1.clone().multiplyScalar(d).addScaledVector(u, -a).normalize();
      s.miss = Math.max(s.miss, Math.abs(raw - d));
    }
    s.free[n] = !!L.k;
    s.limbs[n] = [u, f, L.h ? dir(L.h) : arm ? f.clone() : dir([x*.1,0,1]), dir(L.m || DEF[n] || [0,1,0])];
  }
  return s;
}
const mixLimb = (a, b, k) => {
  const o = { h: a.h || b.h ? null : undefined, m: undefined };
  const L = (x, y) => x.map((n, i) => n + (y[i] - n) * k), N = (x, y) => slerp(dir(x), dir(y), k).toArray();
  if (a.d && b.d) o.d = [N(a.d[0], b.d[0]), N(a.d[1], b.d[1])]; else if (a.k && b.k) o.k = [L(a.k[0], b.k[0]), N(a.k[1], b.k[1])]; else return k < .5 ? a : b;
  o.m = a.m && b.m ? N(a.m, b.m) : a.m || b.m; o.h = a.h && b.h ? N(a.h, b.h) : a.h || b.h; return o;
};
const mixPose = (a, b, k) => { const n = (x, y) => x + (y - x) * k, o = { P: a.P.map((x, i) => n(x, b.P[i])), t: a.t.map((x, i) => n(x, b.t[i])) };
  ['c','hd','sh','g'].forEach((i) => (o[i] = n(a[i], b[i]))); ['aL','aR','lL','lR'].forEach((i) => (o[i] = mixLimb(a[i], b[i], k))); return o; };
const mixState = (a, b, k) => { const n = (x, y) => x + (y - x) * k, s = { ...b, P: a.P.clone().lerp(b.P, k), Q: a.Q.clone().slerp(b.Q, k), limbs: {} };
  ['c','sh','g','hd'].forEach((i) => (s[i] = n(a[i], b[i]))); for (const l in b.limbs) s.limbs[l] = b.limbs[l].map((y, i) => slerp(a.limbs[l][i], y, k)); return s; };
const dur = (keys) => keys.reduce((t, k) => t + k[1] + k[2], 0);
/* pose and caption of an exercise at time t */
function at(ex, t, bad) {
  let keys = ex.keys, p, label;
  if (ex.fn) {
    if (ex.then) { const C = 4, blend = .6, all = C + dur(ex.then) * 4 + blend, u = t % all;
      if (u < C) [p, label] = circle(u); else { keys = ex.then; t = u - C; }
      if (u >= C - blend && u < C) p = mixPose(circle(u)[0], ex.then.at(-1)[0], ease((u - C + blend) / blend));
      if (u > all - blend) p = mixPose(ex.then.at(-1)[0], circle(0)[0], ease((u - all + blend) / blend)), keys = null;
    } else [p, label] = ex.fn(t);
  }
  if (!p) {
    let u = t % dur(keys), i = 0;
    while (u >= keys[i][1] + keys[i][2]) { u -= keys[i][1] + keys[i][2]; i++; }
    const [to, mv, , text] = keys[i], from = keys[(i || keys.length) - 1][0];
    label = text;
    /* IK limb on one side, FK on the other: blend the solved skeletons instead */
    if (u < mv && ['aL','aR','lL','lR'].some((n) => !from[n].d !== !to[n].d)) return [bad && ex.mis ? ex.mis[1](to) : to, bad && ex.mis ? ex.mis[0] : label, bad && ex.mis ? ex.mis[1](from) : from, ease(u / mv)];
    p = u < mv ? mixPose(from, to, ease(u / mv)) : to;
  }
  if (bad && ex.mis) { p = ex.mis[1](p); label = ex.mis[0]; }
  return [p, label];
}
const find = (n) => { const k = (n || '').toLowerCase(); return EX[k] || EX[Object.keys(EX).find((e) => k.includes(e))] || { keys: hold(S, 'Stand tall'), none: 1 }; };

function state(ex, t, bad, extra) {
  const [p, label, q, k] = at(ex, t, bad), s = solve(p, extra);
  return [q ? mixState(solve(q, extra), s, k) : s, label];
}
/* ---------- skeleton + the same mannequin parts ---------- */
const Y = v([0,1,0]);
function build(sc, el, def) {
  const geos = [], mats = [];
  const mat = (c, o) => { const x = new T.MeshStandardMaterial({ color: c, roughness: .55, metalness: .15, ...o }); mats.push(x); return x; };
  const skin = mat(el.dataset.dim ? 0x555a63 : 0xcfd5de), blue = mat(0x2f7bff), iron = mat(0x222831), wood = mat(0x8a93a3), torsoM = mat(0x2f7bff, { skinning: true });
  const fem = el.dataset.sex === 'Female';
  const mesh = (geo, m, p, y = 0) => { geos.push(geo); const x = new T.Mesh(geo, m); x.position.y = y; p.add(x); return x; };
  const ball = (r, m, p) => mesh(new T.SphereGeometry(r, 20, 14), m, p);
  const bone = (p, y = 0) => { const b = new T.Bone(); b.position.y = y; p.add(b); return b; };
  const seg = (b, r0, r1, len, m) => mesh(new T.CylinderGeometry(r1, r0, len, 16), m, b, len / 2);
  const root = new T.Group(); sc.add(root);
  /* torso: one skinned mesh weighted over pelvis, spine and chest bones */
  const tg = new T.CylinderGeometry(fem ? .4 : .45, fem ? .3 : .26, 1.08, 20, 14); tg.translate(0, .54, 0); geos.push(tg);
  const idx = [], wt = [], q = tg.attributes.position;
  for (let i = 0; i < q.count; i++) { const y = q.getY(i), a = T.MathUtils.smoothstep(y, .15, .5), b = T.MathUtils.smoothstep(y, .45, .85);
    idx.push(0, 1, 2, 0); wt.push(1 - a, a * (1 - b), a * b, 0); }
  tg.setAttribute('skinIndex', new T.Uint16BufferAttribute(idx, 4)); tg.setAttribute('skinWeight', new T.Float32BufferAttribute(wt, 4));
  const torso = new T.SkinnedMesh(tg, torsoM); torso.frustumCulled = false; root.add(torso);
  const pelvis = bone(torso), spine = bone(pelvis, .25), chest = bone(spine, .2);
  torso.updateMatrixWorld(true); torso.bind(new T.Skeleton([pelvis, spine, chest]));
  ball(fem ? .33 : .27, skin, pelvis);
  const neck = bone(chest, .63), head = bone(neck, .18);
  seg(neck, .11, .1, .25, skin); ball(.26, skin, head).position.y = .2;
  const o = { root, pelvis, spine, chest, neck, head, geos, mats, limb: {}, db: [] };
  for (const [n, x] of [['L', 1], ['R', -1]]) {
    const sh = bone(chest, .57), up = sh; sh.position.x = x * .48;
    ball(.19, blue, sh); seg(up, .16, .12, .6, skin).scale.x = 1;
    const el_ = bone(up, .6); ball(.13, skin, el_); seg(el_, .12, .08, .62, skin);
    const wrist = bone(el_, .62); ball(.085, skin, wrist);
    const palm = ball(.1, skin, wrist); palm.position.y = .09; palm.scale.set(1, 1.1, .55);
    const fingers = [-.066, -.022, .022, .066].map((fx) => { const a = bone(wrist, .16), b = (a.position.x = fx, bone(a, .08));
      seg(a, .023, .021, .08, skin); seg(b, .021, .017, .07, skin); return [a, b]; });
    const th = bone(wrist, .07), th2 = (th.position.x = x * .09, bone(th, .08)); th.rotation.z = -x * .7; seg(th, .032, .026, .08, skin); seg(th2, .026, .02, .06, skin);
    const hip = bone(pelvis); hip.position.x = x * .2; ball(.17, blue, hip); seg(hip, .22, .14, .8, skin);
    const kn = bone(hip, .8); ball(.15, skin, kn); seg(kn, .14, .085, .83, skin);
    const ank = bone(kn, .83); ball(.095, skin, ank);
    const sole = ball(.11, blue, ank); sole.position.set(0, .12, .02); sole.scale.set(1, 1.7, .7);
    o.limb['a' + n] = [up, el_, wrist]; o.limb['l' + n] = [hip, kn, ank];
    o['f' + n] = fingers.concat([[th, th2]]);
  }
  const dumbbell = () => { const d = new T.Group(); root.add(d);
    mesh(new T.CylinderGeometry(.045, .045, .56, 10), wood, d).rotation.z = Math.PI / 2;
    [-.28, .28].forEach((x) => { const w = mesh(new T.CylinderGeometry(.15, .15, .12, 20), iron, d); w.rotation.z = Math.PI / 2; w.position.x = x; }); return d; };
  for (let i = 0; i < (def.db || 0); i++) o.db.push(dumbbell());
  const box = (w, h, d, x, y, z, m) => mesh(new T.BoxGeometry(w, h, d), m, root).position.set(x, y, z);
  if (def.bench) { box(1.1, .14, .7, 0, .8, -.2, iron); [-.45, .45].forEach((x) => box(.1, .73, .5, x, .36, -.2, wood)); }
  if (def.wall) box(2.4, 3.2, .14, 0, 1.6, -1.06, wood);
  if (def.rope) o.rope = [...Array(28)].map(() => mesh(new T.CylinderGeometry(.018, .018, 1, 6), wood, root));
  return o;
}
/* rotate a bone so its +y points along `axis` (world), with +z toward `front` */
const wq = new T.Quaternion(), M = new T.Matrix4();
function aim(b, axis, front) {
  const z = front.clone().addScaledVector(axis, -front.dot(axis));
  if (z.lengthSq() < 1e-4) z.set(0, 0, 1).addScaledVector(axis, -axis.z).lengthSq() < 1e-4 && z.set(0, 1, 0);
  z.normalize(); M.makeBasis(new T.Vector3().crossVectors(axis, z), axis, z);
  b.parent.getWorldQuaternion(wq); b.quaternion.setFromRotationMatrix(M).premultiply(wq.invert()); b.updateMatrixWorld(true);
}
const wp = (b, y = 0) => b.localToWorld(new T.Vector3(0, y, 0));
function apply(o, s, def, clock) {
  const { root } = o, side = v([1,0,0]).applyQuaternion(s.Q);
  root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.updateMatrixWorld(true);
  o.pelvis.position.copy(s.P); o.pelvis.quaternion.copy(s.Q);
  o.spine.rotation.x = s.c * R * .5; o.chest.rotation.x = s.c * R * .5;
  const breathe = Math.sin(clock * 1.9);
  o.neck.rotation.x = (s.hd * .5 + Math.sin(clock * .7) * 1.2) * R; o.head.rotation.set(s.hd * .5 * R, Math.sin(clock * .43) * 2.5 * R, 0);
  root.updateMatrixWorld(true);
  for (const n in o.limb) {
    const [a, b, c] = o.limb[n], [u, f, h, palm] = s.limbs[n], arm = n[0] === 'a';
    if (arm) { a.position.y = .57 + s.sh; a.updateMatrixWorld(true); }
    aim(a, u, side.clone().cross(u)); aim(b, f, side.clone().cross(f)); aim(c, h, arm ? palm : v([0,1,0]));
  }
  for (const n of ['L','R']) o['f' + n].forEach((p, i) => p.forEach((j, k) => (j.rotation.x = s.g * (i < 4 ? 1.25 : .5) * (k ? 1.2 : 1))));
  o.chest.scale.set(1 + breathe * .012, 1, 1 + breathe * .022);
  /* keep every joint on or above the floor (matters during transitions) */
  root.updateMatrixWorld(true);
  let lo = 9; const J = [wp(o.head, .2), wp(o.pelvis)];
  for (const n in o.limb) o.limb[n].forEach((b) => J.push(wp(b)));
  J.forEach((p) => (lo = Math.min(lo, p.y)));
  o.lift = Math.max(0, .07 - lo); root.position.y = o.lift; root.updateMatrixWorld(true);
  const grip = (n) => root.worldToLocal(wp(o.limb[n][2], .11));
  if (o.db.length === 2) ['aL','aR'].forEach((n, i) => {
    o.db[i].position.copy(grip(n)); o.limb[n][2].getWorldQuaternion(o.db[i].quaternion);
    o.db[i].visible = !(def.one && s.free[n]); });
  else if (o.db.length) { const a = grip('aL'), b = grip('aR'); o.db[0].position.copy(a).add(b).multiplyScalar(.5);
    const axis = /goblet|overhead|pullover|sumo/.test(def.name) ? v([0,0,1]).applyQuaternion(s.Q).cross(side).negate() : side;
    o.db[0].quaternion.setFromUnitVectors(v([1,0,0]), axis.normalize()); }
  if (o.rope) { const a = grip('aL'), b = grip('aR'), w = (s.rope || 0) + Math.PI / 2;
    const pt = (k) => { const h = Math.sin(Math.PI * k), p = a.clone().lerp(b, k); p.y = Math.max(.02, p.y + h * 1.9 * Math.cos(w)); p.z += h * 1.6 * Math.sin(w); p.x *= 1 + h * .35; return p; };
    o.rope.forEach((m, i) => { const p = pt(i / 28), d = pt((i + 1) / 28).sub(p); m.position.copy(p).addScaledVector(d, .5); m.scale.y = d.length() || .001; m.quaternion.setFromUnitVectors(Y, d.normalize()); }); }
  return J;
}
/* ---------- viewer ---------- */
for (const k in EX) EX[k].name = k;
const pool = [];
let last = null; /* the previous pose, so a new exercise blends from it */
const css = document.createElement('style');
css.textContent = '.f3d{position:relative}.f3d canvas{display:block}.f3d .bar{position:absolute;left:8px;top:8px;right:8px;display:flex;flex-wrap:wrap;gap:6px;z-index:1}.f3d .bar button{font:inherit;font-size:12px;min-height:30px;padding:4px 10px;border-radius:10px;border:1px solid #2f7bff77;background:#0b0f1ccc;color:#dbe6ff;cursor:pointer}.f3d .bar button[aria-pressed=true]{background:#2f7bff;color:#fff}.f3d .cue{position:absolute;left:10px;bottom:8px;max-width:68%;font-size:12px;color:#dbe6ff;text-shadow:0 1px 3px #000;pointer-events:none}';
css.textContent += '.f3d[data-mini]{height:clamp(220px,calc(100vh - 380px),340px)}.f3d[data-mini]::after{content:none}';
document.head.append(css);
function mount(el) {
  let r = pool.pop(); while (r && r.getContext().isContextLost()) r = pool.pop();
  r = r || new T.WebGLRenderer({ antialias: true, alpha: true });
  /* mini = small figure inside the sign-up form: no controls, moves when its button is picked */
  const mini = 'mini' in el.dataset, def = find(mini ? 'idle' : el.dataset.ex), wave = mini && find('biceps curl');
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const c = r.domElement; el.append(c);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 60);
  const sun = new T.DirectionalLight(0xffffff, .7); sun.position.set(3, 5, 4); sc.add(new T.HemisphereLight(0xffffff, 0x223355, .95), sun);
  const o = build(sc, el, def);
  const fg = new T.CylinderGeometry(2, 2, .06, 48), fm = new T.MeshStandardMaterial({ color: 0x151a24 }); o.geos.push(fg); o.mats.push(fm);
  const floor = new T.Mesh(fg, fm); floor.position.y = -.05; sc.add(floor);
  /* frame the whole movement so nothing leaves the view from any angle */
  const box = new T.Box3();
  const total = def.fn ? 6 : dur(def.keys);
  if (wave) for (let i = 0; i < 12; i++) apply(o, state(wave, i * .4)[0], def, 0).forEach((p) => box.expandByPoint(p));
  for (let i = 0; i < 40; i++) apply(o, state(def, (total * i) / 40)[0], def, 0).forEach((p) => box.expandByPoint(p));
  const mid = box.getCenter(new T.Vector3()), rad = box.getSize(new T.Vector3()).length() / 2 + .35;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let yaw = def.db && box.max.y > 1.6 ? .45 : box.max.y - box.min.y < 2 ? 1.25 : .6, goal = yaw, pitch = .1, x0 = null, y0 = 0;
  let paused = still, bad = false, t = 0, clock = 0, prev = 0, seen = false, vis = true, W_ = 0, H_ = 0, from = last, blend = 0, shown = last, dirty = true, picked = false;
  if (mini) { from = null; yaw = goal = .25; }
  const bar = document.createElement('div'), cue = document.createElement('div'); bar.className = 'bar'; cue.className = 'cue';
  const btn = (text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = (e) => { e.stopPropagation(); fn(b); dirty = true; }; bar.append(b); return b; };
  [['Front', 0], ['Side', Math.PI / 2], ['Back', Math.PI]].forEach(([n, a]) => btn(n, () => (goal = a)));
  const pb = btn(paused ? 'Play' : 'Pause', () => { paused = !paused; pb.textContent = paused ? 'Play' : 'Pause'; });
  if (def.mis) btn('Common mistake', (b) => { bad = !bad; b.setAttribute('aria-pressed', bad); from = shown; blend = 0; });
  if (!mini) el.append(bar, cue);
  else c.style.pointerEvents = 'none';
  const marks = {};
  if (mini) { const geo = new T.SphereGeometry(.15, 16, 12), m_ = new T.MeshBasicMaterial({ color: 0xff4d57, transparent: true, opacity: .85, depthTest: false }); o.geos.push(geo); o.mats.push(m_);
    const put = (n, b, y = 0, z = 0) => { const s = new T.Mesh(geo, m_); s.position.set(0, y, z); s.visible = false; s.renderOrder = 2; b.add(s); (marks[n] = marks[n] || []).push(s); };
    put('Neck', o.neck, .1); put('Back', o.spine, .1, -.25);
    ['L', 'R'].forEach((k) => { const a = o.limb['a' + k], l = o.limb['l' + k]; put('Shoulder', a[0]); put('Elbow', a[1]); put('Wrist', a[2]); put('Hip', l[0]); put('Knee', l[1]); put('Ankle', l[2]); }); }
  c.style.touchAction = 'pan-y'; c.style.cursor = 'grab';
  c.onpointerdown = (e) => { x0 = e.clientX; y0 = e.clientY; c.setPointerCapture(e.pointerId); };
  c.onpointerup = c.onpointercancel = () => (x0 = null);
  c.onpointermove = (e) => { if (x0 === null) return; yaw = goal = yaw + (e.clientX - x0) / 90; pitch = Math.max(0, Math.min(.9, pitch + (e.clientY - y0) / 150)); x0 = e.clientX; y0 = e.clientY; dirty = true; };
  const io = new IntersectionObserver((e) => (vis = e[0].isIntersecting)); io.observe(el);
  const draw = (dt) => {
    const on = !!wave && !!el.closest('button[aria-pressed=true]');
    if (on !== picked) { picked = on; from = shown; blend = 0; t = 0; }
    for (const n in marks) marks[n].forEach((k) => (k.visible = el.dataset.hurt === n));
    let [s, label] = state(on ? wave : def, still && paused ? total * .5 : t, bad, Math.sin(clock * 1.9) * .6);
    if (from && blend < 1) { blend = Math.min(1, blend + (still ? 1 : dt / .9)); s = mixState(from, s, ease(blend)); }
    shown = s; if (!mini) last = s;
    apply(o, s, def, paused ? 0 : clock);
    const tn = Math.tan((cam.fov / 2) * R), sz = box.getSize(new T.Vector3());
    const dist = mini ? Math.max(sz.y / 2, sz.x / 2 / cam.aspect) / tn * 1.15 + sz.z / 2 : rad / Math.sin((cam.fov / 2) * R) / Math.min(1, cam.aspect);
    cam.position.set(mid.x + Math.sin(yaw) * Math.cos(pitch) * dist, mid.y + Math.sin(pitch) * dist, mid.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    cam.lookAt(mid); r.render(sc, cam);
    const text = def.none ? 'No animation for this exercise yet' : label;
    if (cue.textContent !== text) cue.textContent = text;
  };
  el.f3d = { seek: (x, m_ = false) => { t = x; bad = m_; from = null; paused = true; draw(0); }, view: (a) => { yaw = goal = a; draw(0); }, total };
  (function tick(ms = 0) {
    if (!el.isConnected) { if (seen) { io.disconnect(); o.geos.forEach((g) => g.dispose()); o.mats.forEach((m_) => m_.dispose()); o.root.children.forEach((k) => k.skeleton && k.skeleton.dispose()); c.remove(); pool.push(r); return; } } else seen = true;
    requestAnimationFrame(tick);
    const dt = prev ? Math.min(.05, (ms - prev) / 1000) : 0; prev = ms;
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h || !vis || document.hidden) return;
    if (w !== W_ || h !== H_) { W_ = w; H_ = h; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true; }
    const turning = Math.abs(goal - yaw) > .002; if (turning) yaw += Math.atan2(Math.sin(goal - yaw), Math.cos(goal - yaw)) * Math.min(1, dt * 7);
    if (!paused) { t += dt; clock += dt; }
    if (!paused || turning || dirty || blend < 1 && from) { dirty = false; draw(dt); }
  })();
}
window.F3D = { EX, at, solve, state };
const scan = () => document.querySelectorAll('.f3d:not([data-on])').forEach((e) => { e.dataset.on = 1; mount(e); });
new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
scan();
})();
