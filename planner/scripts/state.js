/* Training phases, saved state and date helpers */
const PH = [
  {
    n: 'Foundation',
    m: 'Months 1–3',
    sets: 3,
    reps: '12–15',
    bw: '8–12',
    pl: '20–30 sec',
    tempo: 'Lower for 3 seconds, lift for 1.',
    tip: 'Learn each movement with clean form and stop 2 reps before failure. Add reps first; when every set reaches 15 reps with clean form, you are ready to move up a load.',
  },
  {
    n: 'Build',
    m: 'Months 4–6',
    sets: 3,
    reps: '12–15',
    bw: '12–15',
    pl: '30–40 sec',
    tempo: 'Lower for 4 seconds, squeeze for 1 at the top.',
    tip: 'Loads move up on the big lifts (4 kg to 6 kg to 10 kg). If you cannot reach 12 reps at the new load, go back and slow the lowering to 5 seconds.',
  },
  {
    n: 'Intensify',
    m: 'Months 7–9',
    sets: 4,
    reps: '10–15',
    bw: '15–20',
    pl: '40–50 sec',
    tempo: 'Lower for 4 seconds, pause 2 seconds at the hardest point.',
    tip: 'Add a 4th set and use the 10 kg setup on rows, presses, squats and deadlifts. Try slow 5-second push-ups and single-leg Romanian deadlifts.',
  },
  {
    n: 'Refine',
    m: 'Months 10–12',
    sets: 4,
    reps: '12–15',
    bw: '20+',
    pl: '60 sec',
    tempo: 'Slow reps; take the last set to within 1–2 reps of failure.',
    tip: 'Finish each exercise with a drop set: the heavier load to failure, then the next lighter load for extra reps. Compare photos and measurements monthly.',
  },
];
const PL = [
  {
    day: 'Monday',
    s: 'Mon',
    t: 'Chest + Triceps',
    d: 'Push workout',
    i: [
      ['Dumbbell floor press', '3 kg', 'db'],
      ['Dumbbell squeeze press', '3 kg', 'db'],
      ['Push-ups', 'Bodyweight', 'bw', ' (use knees if needed)'],
      ['Overhead dumbbell triceps extension', '3 kg', 'db'],
    ],
  },
  {
    day: 'Tuesday',
    s: 'Tue',
    t: 'Back + Biceps',
    d: 'Pull workout',
    i: [
      ['Standing single-arm dumbbell row', '3 kg', 'db', ' each side, free hand on your thigh'],
      ['Bent-over dumbbell row', '3 kg', 'db'],
      ['Dumbbell reverse fly', '2 kg', 'db'],
      ['Biceps curl', '3 kg', 'db'],
      ['Hammer curl', '3 kg', 'db'],
    ],
  },
  {
    day: 'Wednesday',
    s: 'Wed',
    t: 'Legs + Core',
    d: 'Lower body and trunk',
    i: [
      ['Goblet squat', '3 kg', 'db'],
      ['Reverse lunge', '3 kg', 'db', ' each leg'],
      ['Dumbbell Romanian deadlift', '3 kg', 'db'],
      ['Standing calf raise', '3 kg', 'db'],
      ['Plank', 'Bodyweight', 'pl'],
    ],
  },
  {
    day: 'Thursday',
    s: 'Thu',
    t: 'Shoulders + Chest',
    d: 'Upper-body day',
    i: [
      ['Dumbbell shoulder press', '3 kg', 'db'],
      ['Lateral raise', '2 kg', 'db'],
      ['Dumbbell floor press', '3 kg', 'db'],
      ['Push-ups', 'Bodyweight', 'bw', ' (use knees if needed)'],
    ],
  },
  {
    day: 'Friday',
    s: 'Fri',
    t: 'Back + Arms',
    d: 'Back, biceps, triceps, forearms',
    i: [
      ['Standing single-arm dumbbell row', '3 kg', 'db', ' each side, free hand on your thigh'],
      ['Dumbbell reverse fly', '2 kg', 'db'],
      ['Hammer curl', '3 kg', 'db'],
      ['Close-grip knee push-up', 'Bodyweight', 'bw'],
      ['Dumbbell wrist curl', '2 kg', 'db'],
    ],
  },
  {
    day: 'Saturday',
    s: 'Sat',
    t: 'Legs + Core + Skipping',
    d: 'Moderate conditioning',
    i: [
      ['Bodyweight squat', 'Bodyweight', 'bw'],
      ['Reverse lunge', 'Bodyweight', 'bw', ' each leg'],
      ['Glute bridge', 'Bodyweight', 'bw'],
      ['Dead bug', 'Bodyweight', 'bw', ' each side'],
      ['Skipping rope for beginners', 'Rope', 'sk'],
    ],
  },
  { day: 'Sunday', s: 'Sun', t: 'Rest Day', d: 'Recovery is part of training', i: [] },
];
const LD = {
  'Dumbbell floor press': [6, 6, 10, 10],
  'Dumbbell squeeze press': [4, 6, 6, 6],
  'Overhead dumbbell triceps extension': [6, 6, 10, 10],
  'Standing single-arm dumbbell row': [6, 6, 10, 10],
  'Bent-over dumbbell row': [6, 6, 10, 10],
  'Dumbbell reverse fly': [4, 4, 6, 6],
  'Biceps curl': [4, 6, 6, 6],
  'Hammer curl': [4, 6, 6, 6],
  'Goblet squat': [10, 10, 10, 10],
  'Reverse lunge': [6, 6, 10, 10],
  'Dumbbell Romanian deadlift': [6, 10, 10, 10],
  'Standing calf raise': [10, 10, 10, 10],
  'Dumbbell shoulder press': [4, 6, 6, 6],
  'Lateral raise': [4, 4, 4, 4],
  'Dumbbell wrist curl': [4, 4, 4, 4],
};
const LAD = [4, 6, 10];
const loadFor = (it) => {
  if (!(/^[23] kg$/.test(it[1]) && LD[it[0]])) return it[1];
  const n = LD[it[0]][pi],
    i = LAD.indexOf(n);
  if (i < 0) return n + ' kg';
  const e = month <= 2 ? 1 : month <= 4 && n === 10 ? 1 : 0;
  return LAD[Math.max(0, i - e)] + ' kg';
};
const KEY = parent.APP_KEY || 'homeGym_v2';
let S = { start: null, weeks: {}, body: [] };
try {
  S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
const $ = (id) => document.getElementById(id),
  pad = (n) => String(n).padStart(2, '0');
const ds = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addD = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const now = new Date();
now.setHours(12, 0, 0, 0);
const dow = (d) => (d.getDay() + 6) % 7,
  monOf = (d) => addD(d, -dow(d));
if (!S.start) {
  S.start = ds(now);
  save();
}
const days = Math.max(0, Math.round((now - new Date(S.start + 'T12:00:00')) / 864e5));
const month = Math.min(12, Math.floor(days / 30.4375) + 1);
let pi = 0,
  P = PH[0];
const setPhase = () => {
  pi = Math.min(3, Math.floor((month - 1) / 3) + (S.prof && S.prof.exp === 'Intermediate' ? 1 : 0));
  P = PH[pi];
};
setPhase();
const wk = ds(monOf(now)),
  arr = (k, i) => (S.weeks[k] && S.weeks[k][i]) || [];
const cnt = (k, i) => arr(k, i).filter(Boolean).length;
const full = (k, i) => PL[i].i.length > 0 && cnt(k, i) >= PL[i].i.length;
let sel = dow(now);
function streak() {
  let s = 0;
  for (let k = 0; k < 400; k++) {
    const d = addD(now, -k),
      i = dow(d);
    if (!PL[i].i.length) continue;
    if (full(ds(monOf(d)), i)) s++;
    else if (k > 0) break;
  }
  return s;
}
const setsOf = (it) =>
  it[2] === 'sk'
    ? 5
    : it[2] === 'wu' || it[2] === 'cd'
      ? 1
      : P.sets +
        (S.prof && S.prof.arms === 'Yes' && /curl|triceps|skull|kickback/i.test(it[0]) ? 1 : 0);
function spec(it) {
  const k = it[2],
    x = it[3] || '',
    n = setsOf(it);
  if (k === 'db') return n + ' sets × ' + P.reps + ' reps' + x;
  if (k === 'bw') return n + ' sets × ' + P.bw + ' reps' + x;
  if (k === 'pl') return n + ' rounds × ' + P.pl;
  if (k === 'wu') return '1 round × 60 sec, easy pace';
  if (k === 'cd') return '1 round × 60 sec, relaxed';
  return '5 rounds × 30 sec easy skipping';
}
const url = (n) =>
  VID[n] ||
  'https://www.youtube.com/results?search_query=' +
    encodeURIComponent(n.replace(/ \(.*\)/, '') + ' form shorts');
