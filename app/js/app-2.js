const PH = [{
    n: "Foundation",
    m: "Months 1–3",
    sets: 3,
    reps: "12–15",
    bw: "8–12",
    pl: "20–30 sec",
    tempo: "Lower for 3 seconds, lift for 1.",
    tip: "Learn each movement with clean form and stop 2 reps before failure. Add reps first; when every set reaches 15 reps with clean form, you are ready to move up a load."
  },
  {
    n: "Build",
    m: "Months 4–6",
    sets: 3,
    reps: "12–15",
    bw: "12–15",
    pl: "30–40 sec",
    tempo: "Lower for 4 seconds, squeeze for 1 at the top.",
    tip: "Loads move up on the big lifts (4 kg to 6 kg to 10 kg). If you cannot reach 12 reps at the new load, go back and slow the lowering to 5 seconds."
  },
  {
    n: "Intensify",
    m: "Months 7–9",
    sets: 4,
    reps: "10–15",
    bw: "15–20",
    pl: "40–50 sec",
    tempo: "Lower for 4 seconds, pause 2 seconds at the hardest point.",
    tip: "Add a 4th set and use the 10 kg setup on rows, presses, squats and deadlifts. Try slow 5-second push-ups and single-leg Romanian deadlifts."
  },
  {
    n: "Refine",
    m: "Months 10–12",
    sets: 4,
    reps: "12–15",
    bw: "20+",
    pl: "60 sec",
    tempo: "Slow reps; take the last set to within 1–2 reps of failure.",
    tip: "Finish each exercise with a drop set: the heavier load to failure, then the next lighter load for extra reps. Compare photos and measurements monthly."
  }
];
const PL = [{
    day: "Monday",
    s: "Mon",
    t: "Chest + Triceps",
    d: "Push workout",
    i: [
      ["Dumbbell floor press", "3 kg", "db"],
      ["Dumbbell squeeze press", "3 kg", "db"],
      ["Push-ups", "Bodyweight", "bw", " (use knees if needed)"],
      ["Overhead dumbbell triceps extension", "3 kg", "db"]
    ]
  },
  {
    day: "Tuesday",
    s: "Tue",
    t: "Back + Biceps",
    d: "Pull workout",
    i: [
      ["Standing single-arm dumbbell row", "3 kg", "db", " each side, free hand on your thigh"],
      ["Bent-over dumbbell row", "3 kg", "db"],
      ["Dumbbell reverse fly", "2 kg", "db"],
      ["Biceps curl", "3 kg", "db"],
      ["Hammer curl", "3 kg", "db"]
    ]
  },
  {
    day: "Wednesday",
    s: "Wed",
    t: "Legs + Core",
    d: "Lower body and trunk",
    i: [
      ["Goblet squat", "3 kg", "db"],
      ["Reverse lunge", "3 kg", "db", " each leg"],
      ["Dumbbell Romanian deadlift", "3 kg", "db"],
      ["Standing calf raise", "3 kg", "db"],
      ["Plank", "Bodyweight", "pl"]
    ]
  },
  {
    day: "Thursday",
    s: "Thu",
    t: "Shoulders + Chest",
    d: "Upper-body day",
    i: [
      ["Dumbbell shoulder press", "3 kg", "db"],
      ["Lateral raise", "2 kg", "db"],
      ["Dumbbell floor press", "3 kg", "db"],
      ["Push-ups", "Bodyweight", "bw", " (use knees if needed)"]
    ]
  },
  {
    day: "Friday",
    s: "Fri",
    t: "Back + Arms",
    d: "Back, biceps, triceps, forearms",
    i: [
      ["Standing single-arm dumbbell row", "3 kg", "db", " each side, free hand on your thigh"],
      ["Dumbbell reverse fly", "2 kg", "db"],
      ["Hammer curl", "3 kg", "db"],
      ["Close-grip knee push-up", "Bodyweight", "bw"],
      ["Dumbbell wrist curl", "2 kg", "db"]
    ]
  },
  {
    day: "Saturday",
    s: "Sat",
    t: "Legs + Core + Skipping",
    d: "Moderate conditioning",
    i: [
      ["Bodyweight squat", "Bodyweight", "bw"],
      ["Reverse lunge", "Bodyweight", "bw", " each leg"],
      ["Glute bridge", "Bodyweight", "bw"],
      ["Dead bug", "Bodyweight", "bw", " each side"],
      ["Skipping rope for beginners", "Rope", "sk"]
    ]
  },
  {
    day: "Sunday",
    s: "Sun",
    t: "Rest Day",
    d: "Recovery is part of training",
    i: []
  }
];
const LD = {
  "Dumbbell floor press": [6, 6, 10, 10],
  "Dumbbell squeeze press": [4, 6, 6, 6],
  "Overhead dumbbell triceps extension": [6, 6, 10, 10],
  "Standing single-arm dumbbell row": [6, 6, 10, 10],
  "Bent-over dumbbell row": [6, 6, 10, 10],
  "Dumbbell reverse fly": [4, 4, 6, 6],
  "Biceps curl": [4, 6, 6, 6],
  "Hammer curl": [4, 6, 6, 6],
  "Goblet squat": [10, 10, 10, 10],
  "Reverse lunge": [6, 6, 10, 10],
  "Dumbbell Romanian deadlift": [6, 10, 10, 10],
  "Standing calf raise": [10, 10, 10, 10],
  "Dumbbell shoulder press": [4, 6, 6, 6],
  "Lateral raise": [4, 4, 4, 4],
  "Dumbbell wrist curl": [4, 4, 4, 4]
};
const LAD = [4, 6, 10];
const loadFor = it => {
  if (!(/^[23] kg$/.test(it[1]) && LD[it[0]])) return it[1];
  const n = LD[it[0]][pi],
    i = LAD.indexOf(n);
  if (i < 0) return n + " kg";
  const e = month <= 2 ? 1 : (month <= 4 && n === 10 ? 1 : 0);
  return LAD[Math.max(0, i - e)] + " kg"
};
const KEY = "homeGym_v2";
let S = {
  start: null,
  weeks: {},
  body: []
};
try {
  S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}"))
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S))
  } catch (e) {}
};
const $ = id => document.getElementById(id),
  pad = n => String(n).padStart(2, "0");
const ds = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const addD = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x
};
const now = new Date();
now.setHours(12, 0, 0, 0);
const dow = d => (d.getDay() + 6) % 7,
  monOf = d => addD(d, -dow(d));
if (!S.start) {
  S.start = ds(now);
  save()
}
const days = Math.max(0, Math.round((now - new Date(S.start + "T12:00:00")) / 864e5));
const month = Math.min(12, Math.floor(days / 30.4375) + 1);
let pi = 0,
  P = PH[0];
const setPhase = () => {
  pi = Math.min(3, Math.floor((month - 1) / 3) + (S.prof && S.prof.exp === 'Intermediate' ? 1 : 0));
  P = PH[pi]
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
    else if (k > 0) break
  }
  return s
}
const setsOf = it => it[2] === 'sk' ? 5 : (it[2] === 'wu' || it[2] === 'cd') ? 1 : P.sets + (S.prof && S.prof.arms === 'Yes' && /curl|triceps|skull|kickback/i.test(it[0]) ? 1 : 0);

function spec(it) {
  const k = it[2],
    x = it[3] || '',
    n = setsOf(it);
  if (k === 'db') return n + ' sets × ' + P.reps + ' reps' + x;
  if (k === 'bw') return n + ' sets × ' + P.bw + ' reps' + x;
  if (k === 'pl') return n + ' rounds × ' + P.pl;
  if (k === 'wu') return '1 round × 60 sec, easy pace';
  if (k === 'cd') return '1 round × 60 sec, relaxed';
  return '5 rounds × 30 sec easy skipping'
}
const url = n => VID[n] || "https://www.youtube.com/results?search_query=" + encodeURIComponent(n.replace(/ \(.*\)/, "") + " form shorts");

function render() {
  const p = PL[sel],
    n = p.i.length,
    c = cnt(wk, sel),
    mon = monOf(now);
  $("week").innerHTML = "";
  PL.forEach((d, i) => {
    const b = document.createElement("button");
    b.className = "day" + (i === sel ? " active" : "") + (full(wk, i) ? " ok" : "");
    b.innerHTML = "<strong>" + d.s + "</strong><span>" + (!PL[i].i.length ? "Rest" : full(wk, i) ? "Done" : cnt(wk, i) + "/" + d.i.length) + "</span>";
    b.onclick = () => {
      sel = i;
      render()
    };
    $("week").appendChild(b)
  });
  $("dT").textContent = p.t;
  $("dD").textContent = p.day + " · " + p.d;
  $("hT").textContent = p.t;
  $("hS").textContent = p.day + " · " + (!n ? "Recovery" : "Adjustable dumbbells and bodyweight");
  $("hC").textContent = !n ? "Rest and recover" : c + " of " + n + " done";
  $("hP").textContent = "Phase " + (pi + 1) + " · " + P.n;
  const st = $("st");
  st.textContent = !n ? "Rest day" : full(wk, sel) ? "Completed" : c ? "In progress" : "Not started";
  st.className = "status" + (full(wk, sel) ? " ok" : "");
  const L = $("list");
  L.innerHTML = "";
  if (!n) L.innerHTML = '<div class="rest"><strong>Take the day off from workouts.</strong><br>Eat enough protein, sleep 7–9 hours, and walk gently if you feel like it. Muscle grows during recovery.</div>';
  p.i.forEach((it, j) => {
    const ck = !!arr(wk, sel)[j],
      cd = document.createElement("div");
    cd.className = "card" + (ck ? " checked" : "");
    cd.innerHTML = '<label class="ex"><input type="checkbox"' + (ck ? " checked" : "") + '><div><div class="nm"></div><div class="mt"></div></div><span class="load"></span></label><button type="button" class="vid"><span class="play"></span><span><b>Watch correct form</b><small></small></span></button>';
    cd.querySelector(".nm").textContent = it[0];
    cd.querySelector(".mt").textContent = spec(it);
    cd.querySelector(".load").textContent = loadFor(it);
    const a = cd.querySelector(".vid");
    a.querySelector("small").textContent = vidId(it[0]) ? "Plays here (needs internet)" : "No video added yet";
    cd.dataset.j = j;
    cd.onclick = e => {
      if (e.target.tagName === "INPUT") return;
      e.preventDefault();
      pick(j);
      if (innerWidth < 1100) $("vp").scrollIntoView({
        block: "nearest"
      })
    };
    cd.tabIndex = 0;
    cd.onkeydown = e => {
      if (e.target === cd && e.key === "Enter") cd.click()
    };
    cd.querySelector("input").onchange = e => {
      S.weeks[wk] = S.weeks[wk] || {};
      const r = S.weeks[wk][sel] = arr(wk, sel).slice();
      r[j] = e.target.checked;
      save();
      render()
    };
    L.appendChild(cd)
  });
  const ls = [...new Set(p.i.map(loadFor).filter(x => / kg$/.test(x)))].sort((a, b) => parseFloat(a) - parseFloat(b));
  $("setup").textContent = (ls.length ? "Dumbbell setups today: " + ls.join(" · ") + " each. " : "") + (n ? "Estimated workout: about " + est(sel) + " min with " + cfg().rest + " sec rests." : "");
  $("bDone").style.display = !n ? "none" : "inline-block";
  $("bStart").style.display = !n ? "none" : "inline-block";
  $("bStart2").style.display = !n ? "none" : "block";
  let d = 0,
    t = 0;
  for (let i = 0; i < 6; i++) {
    d += Math.min(cnt(wk, i), PL[i].i.length);
    t += PL[i].i.length
  }
  const pc = Math.round(d / t * 100);
  $("pct").textContent = pc + "%";
  $("arc").setAttribute("stroke-dashoffset", (345.6 * (1 - pc / 100)).toFixed(1));
  $("sSt").textContent = streak();
  let tot = 0;
  for (const k in S.weeks)
    for (let i = 0; i < 6; i++)
      if (full(k, i)) tot++;
  $("sTot").textContent = tot;
  $("sWk").textContent = "Week " + (Math.floor(days / 7) + 1) + "/52";
  $("phase").innerHTML = '<h3>Your current phase</h3><h4>Phase ' + (pi + 1) + ' · ' + P.n + '</h4><p class="k">' + P.m + ' · Month ' + month + ' of 12</p><p><span class="k">Tempo:</span> ' + P.tempo + '</p><p><span class="k">Targets:</span> ' + P.sets + ' sets of ' + P.reps + ' reps per dumbbell exercise.</p>' + (month <= 2 ? '<p><span class="k">Starter loads:</span> your first 2 months use lighter dumbbells (4 kg, 4 kg and 6 kg in place of 4, 6 and 10 kg) so form comes first. Loads step up from month 3.</p>' : month <= 4 ? '<p><span class="k">Loads stepping up:</span> the 10 kg exercises stay at 6 kg until month 5.</p>' : '') + '<p>' + P.tip + '</p>';
  $("road").innerHTML = "";
  for (let m = 1; m <= 12; m++) {
    const e = document.createElement("div");
    e.className = "m" + (m < month ? " past" : m === month ? " now" : "");
    e.textContent = m;
    $("road").appendChild(e)
  }
  const b = S.body;
  $("last").textContent = b.length ? "Latest (" + b[b.length - 1].d + "): " + (b[b.length - 1].w || "–") + " kg, waist " + (b[b.length - 1].c || "–") + " cm" + (b.length > 1 && b[0].w && b[b.length - 1].w ? ". Weight change since start: " + (b[b.length - 1].w - b[0].w).toFixed(1) + " kg." : ".") : "Log your weight and waist once a week to see real progress."
}
$("bDone").onclick = () => {
  S.weeks[wk] = S.weeks[wk] || {};
  S.weeks[wk][sel] = PL[sel].i.map(() => true);
  save();
  render()
};
$("bDay").onclick = () => {
  S.weeks[wk] = S.weeks[wk] || {};
  S.weeks[wk][sel] = [];
  save();
  render()
};
$("bWeek").onclick = () => {
  if (confirm("Clear all ticks for this week?")) {
    S.weeks[wk] = {};
    save();
    render()
  }
};
$("bBody").onclick = () => {
  const w = parseFloat($("iW").value),
    c = parseFloat($("iC").value);
  if (isNaN(w) && isNaN(c)) return;
  S.body.push({
    d: ds(now),
    w: isNaN(w) ? null : w,
    c: isNaN(c) ? null : c
  });
  save();
  $("iW").value = "";
  $("iC").value = "";
  render()
};
$("today").textContent = now.toLocaleDateString(undefined, {
  weekday: "long",
  day: "numeric",
  month: "long"
});
const NB = ' (use knees if needed)';
const DAYS = [
  ['Warm-up: jumping jacks|Bodyweight|wu', 'Dumbbell floor press|3 kg|db', 'Dumbbell squeeze press|3 kg|db', 'Dumbbell floor fly|3 kg|db', 'Close-grip dumbbell press|3 kg|db', 'Push-ups|Bodyweight|bw|' + NB, 'Wide push-ups|Bodyweight|bw|' + NB, 'Diamond push-ups|Bodyweight|bw|' + NB, 'Overhead dumbbell triceps extension|3 kg|db', 'Floor skull crusher|3 kg|db', 'Triceps kickback|3 kg|db| each side', 'Plank|Bodyweight|pl', 'Cool-down stretch|Bodyweight|cd'],
  ['Warm-up: arm circles and jumping jacks|Bodyweight|wu', 'Standing single-arm dumbbell row|3 kg|db| each side, free hand on your thigh', 'Bent-over dumbbell row|3 kg|db', 'Dumbbell reverse fly|3 kg|db', 'Dumbbell shrug|3 kg|db', 'Dumbbell pullover|3 kg|db', 'Superman hold|Bodyweight|pl', 'Biceps curl|3 kg|db', 'Hammer curl|3 kg|db', 'Zottman curl|3 kg|db', 'Concentration curl|3 kg|db| each side, sitting on your bed or any seat', 'Reverse curl|3 kg|db', 'Cool-down stretch|Bodyweight|cd'],
  ['Warm-up: jumping jacks and bodyweight squats|Bodyweight|wu', 'Goblet squat|3 kg|db', 'Sumo squat|3 kg|db', 'Reverse lunge|3 kg|db| each leg', 'Split squat|3 kg|db| each leg', 'Dumbbell Romanian deadlift|3 kg|db', 'Single-leg Romanian deadlift|3 kg|db| each leg', 'Glute bridge|Bodyweight|bw', 'Standing calf raise|3 kg|db', 'Wall sit|Bodyweight|pl', 'Plank|Bodyweight|pl', 'Dead bug|Bodyweight|bw| each side', 'Cool-down stretch|Bodyweight|cd'],
  ['Warm-up: arm circles and jumping jacks|Bodyweight|wu', 'Dumbbell shoulder press|3 kg|db', 'Arnold press|3 kg|db', 'Lateral raise|3 kg|db', 'Front raise|3 kg|db', 'Dumbbell upright row|3 kg|db', 'Bent-over rear delt raise|3 kg|db', 'Dumbbell floor press|3 kg|db', 'Slow-tempo push-ups|Bodyweight|bw|' + NB, 'Push-ups|Bodyweight|bw|' + NB, 'Dumbbell shrug|3 kg|db', 'Plank|Bodyweight|pl', 'Cool-down stretch|Bodyweight|cd'],
  ['Warm-up: arm circles and jumping jacks|Bodyweight|wu', 'Standing single-arm dumbbell row|3 kg|db| each side, free hand on your thigh', 'Bent-over dumbbell row|3 kg|db', 'Dumbbell reverse fly|3 kg|db', 'Hammer curl|3 kg|db', 'Biceps curl|3 kg|db', 'Close-grip knee push-up|Bodyweight|bw', 'Overhead dumbbell triceps extension|3 kg|db', 'Floor skull crusher|3 kg|db', 'Triceps kickback|3 kg|db| each side', 'Dumbbell wrist curl|3 kg|db', 'Reverse wrist curl|3 kg|db', 'Superman hold|Bodyweight|pl', 'Cool-down stretch|Bodyweight|cd'],
  ['Warm-up: jumping jacks|Bodyweight|wu', 'Bodyweight squat|Bodyweight|bw', 'Reverse lunge|Bodyweight|bw| each leg', 'Glute bridge|Bodyweight|bw', 'Standing calf raise|Bodyweight|bw', 'Dead bug|Bodyweight|bw| each side', 'Bicycle crunch|Bodyweight|bw| each side', 'Mountain climbers|Bodyweight|bw| each side', 'Wall sit|Bodyweight|pl', 'Plank|Bodyweight|pl', 'Superman hold|Bodyweight|pl', 'Skipping rope for beginners|Rope|sk', 'Cool-down stretch|Bodyweight|cd']
];
const VID = {
  "Dumbbell floor press": "https://www.youtube.com/shorts/maCG2yJl34o",
  "Dumbbell squeeze press": "https://www.youtube.com/shorts/t_GrQ_jstc0",
  "Dumbbell floor fly": "https://www.youtube.com/shorts/fUWA_KAXKyQ",
  "Push-ups": "https://www.youtube.com/shorts/zUymek3A64A",
  "Overhead dumbbell triceps extension": "https://www.youtube.com/shorts/b_r_LW4HEcM",
  "Floor skull crusher": "https://www.youtube.com/shorts/sMJpkpCpEXw",
  "Triceps kickback": "https://www.youtube.com/shorts/SKPfoxFc6VE",
  "Standing single-arm dumbbell row": "https://www.youtube.com/shorts/H8jf3DwlIlo",
  "Bent-over dumbbell row": "https://www.youtube.com/shorts/vN8xskk-7G8",
  "Dumbbell reverse fly": "https://www.youtube.com/shorts/3ab5egHsnRk",
  "Dumbbell shrug": "https://www.youtube.com/shorts/PnpHIIyGmtI",
  "Biceps curl": "https://www.youtube.com/shorts/NdJ_y2BCNkI",
  "Hammer curl": "https://www.youtube.com/shorts/cGCbs0PNvW0",
  "Concentration curl": "https://www.youtube.com/shorts/Ftg0EdUlB-I",
  "Goblet squat": "https://www.youtube.com/shorts/0OWbS1WiUGU",
  "Reverse lunge": "https://www.youtube.com/shorts/ljZA17b52FE",
  "Dumbbell Romanian deadlift": "https://www.youtube.com/shorts/hu3jRvTc_po",
  "Split squat": "https://www.youtube.com/shorts/wwxqEHzyNT0",
  "Standing calf raise": "https://www.youtube.com/shorts/8sT7Ne3Kzwc",
  "Glute bridge": "https://www.youtube.com/shorts/X_IGw8U_e38",
  "Plank": "https://www.youtube.com/shorts/nVIeqNLGLa0",
  "Dumbbell shoulder press": "https://www.youtube.com/shorts/ciq_eqPw0Wk",
  "Lateral raise": "https://www.youtube.com/shorts/u7nDMMe0gQo",
  "Front raise": "https://www.youtube.com/shorts/h9xfpTrAvkE",
  "Bent-over rear delt raise": "https://www.youtube.com/shorts/JeSlI2s4XfM",
  "Dumbbell wrist curl": "https://www.youtube.com/shorts/M8TpHw5aYgA",
  "Bodyweight squat": "https://www.youtube.com/shorts/Qgpxx1Bxmgs",
  "Dead bug": "https://www.youtube.com/shorts/XcYtWYMz39w",
  "Skipping rope for beginners": "https://www.youtube.com/shorts/WA1xNoWA7yA"
};
const D2 = [
  ['Dumbbell floor press|3 kg|db', 'Dumbbell squeeze press|3 kg|db', 'Dumbbell floor fly|3 kg|db', 'Push-ups|Bodyweight|bw|' + NB, 'Overhead dumbbell triceps extension|3 kg|db', 'Floor skull crusher|3 kg|db', 'Triceps kickback|3 kg|db| each side'],
  ['Standing single-arm dumbbell row|3 kg|db| each side, free hand on your thigh', 'Bent-over dumbbell row|3 kg|db', 'Dumbbell reverse fly|3 kg|db', 'Dumbbell shrug|3 kg|db', 'Biceps curl|3 kg|db', 'Hammer curl|3 kg|db', 'Concentration curl|3 kg|db| each side, sitting on your bed or any seat'],
  ['Goblet squat|3 kg|db', 'Reverse lunge|3 kg|db| each leg', 'Dumbbell Romanian deadlift|3 kg|db', 'Split squat|3 kg|db| each leg', 'Standing calf raise|3 kg|db', 'Glute bridge|Bodyweight|bw', 'Plank|Bodyweight|pl'],
  ['Dumbbell shoulder press|3 kg|db', 'Lateral raise|3 kg|db', 'Front raise|3 kg|db', 'Bent-over rear delt raise|3 kg|db', 'Dumbbell floor press|3 kg|db', 'Push-ups|Bodyweight|bw|' + NB, 'Dumbbell shrug|3 kg|db'],
  ['Standing single-arm dumbbell row|3 kg|db| each side, free hand on your thigh', 'Dumbbell reverse fly|3 kg|db', 'Hammer curl|3 kg|db', 'Biceps curl|3 kg|db', 'Floor skull crusher|3 kg|db', 'Triceps kickback|3 kg|db| each side', 'Dumbbell wrist curl|3 kg|db'],
  ['Bodyweight squat|Bodyweight|bw', 'Reverse lunge|Bodyweight|bw| each leg', 'Glute bridge|Bodyweight|bw', 'Dead bug|Bodyweight|bw| each side', 'Plank|Bodyweight|pl', 'Skipping rope for beginners|Rope|sk']
];
D2.forEach((d, i) => {
  PL[i].i = d.map(s => s.split('|'))
});
const SH = /shoulder press|Arnold|Lateral|Front raise|upright|rear delt/i;
Object.assign(LD, {
  'Dumbbell floor fly': [4, 4, 6, 6],
  'Close-grip dumbbell press': [6, 6, 10, 10],
  'Dumbbell pullover': [6, 6, 10, 10],
  'Dumbbell shrug': [6, 10, 10, 10],
  'Zottman curl': [4, 4, 6, 6],
  'Reverse curl': [4, 4, 6, 6],
  'Sumo squat': [10, 10, 10, 10],
  'Split squat': [6, 6, 10, 10],
  'Single-leg Romanian deadlift': [4, 6, 6, 10],
  'Arnold press': [4, 6, 6, 6],
  'Front raise': [4, 4, 4, 6],
  'Dumbbell upright row': [4, 6, 6, 6],
  'Bent-over rear delt raise': [4, 4, 6, 6],
  'Reverse wrist curl': [4, 4, 4, 4]
});
const BASE = JSON.stringify(PL);
LD['Floor skull crusher'] = [4, 6, 6, 6];
LD['Concentration curl'] = [4, 6, 6, 6];
LD['Triceps kickback'] = [4, 4, 6, 6];

function applyProfile() {
  const p = S.prof || {},
    d = +p.days || 6;
  PL.length = 0;
  JSON.parse(BASE).forEach(x => PL.push(x));
  const rest = i => {
    PL[i].t = 'Rest Day';
    PL[i].d = 'Recovery is part of training';
    PL[i].i = []
  };
  if (d < 6) {
    if (d < 5) {
      PL[0].i.push(...PL[3].i.filter(x => SH.test(x[0])).slice(0, 2));
      PL[0].t = 'Chest + Shoulders + Triceps';
      rest(3)
    }
    rest(5)
  }

  if (p.inj === 'Knee') PL.forEach(x => {
    x.i = x.i.filter(it => !/lunge|Split squat|Wall sit/i.test(it[0]))
  })
}
const FLD = [
  ['age', 'Age', 'n'],
  ['sex', 'Sex', ['Male', 'Female']],
  ['h', 'Height (cm)', 'n'],
  ['w', 'Weight (kg)', 'n'],
  ['wa', 'Waist (cm), optional', 'n'],
  ['goal', 'Main goal', ['Build muscle', 'Lose fat and tone', 'Recomposition (slow, both)']],
  ['act', 'Daily activity outside workouts', ['Mostly sitting', 'Light (some walking)', 'Active (on your feet most of the day)']],
  ['diet', 'Diet', ['Vegetarian', 'Eggetarian', 'Non-vegetarian']],
  ['exp', 'Training experience', ['Beginner', 'Intermediate']],
  ['days', 'Training days per week', ['6', '5', '4']],
  ['arms', 'Extra arm focus', ['Yes', 'No']],
  ['slp', 'Average sleep (hours)', 'n'],
  ['inj', 'Injury to work around', ['None', 'Shoulder', 'Knee', 'Lower back', 'Wrist']]
];
$('fg').innerHTML = FLD.map(f => `<label>${f[1]}${Array.isArray(f[2])?`<select id=f_${f[0]}>${f[2].map(o=>`<option>${o}</option>`).join('')}</select>`:`<input id=f_${f[0]} type=number step=any inputmode=decimal>`}</label>`).join('');

function openOb() {
  const p = S.prof || {};
  FLD.forEach(f => {
    const e = $('f_' + f[0]);
    if (p[f[0]] !== undefined) e.value = p[f[0]]
  });
  $('bCancel').style.display = S.prof ? 'inline-block' : 'none';
  $('ob').classList.add('on')
}
$('bSave').onclick = () => {
  const p = {};
  FLD.forEach(f => p[f[0]] = $('f_' + f[0]).value);
  const a = +p.age,
    h = +p.h,
    w = +p.w;
  if (!(a >= 14 && a <= 80 && h >= 120 && h <= 230 && w >= 30 && w <= 200)) {
    $('err').textContent = 'Please enter a valid age (14–80), height in cm and weight in kg.';
    return
  }
  $('err').textContent = '';
  S.prof = p;
  save();
  applyProfile();
  setPhase();
  nut();
  $('ob').classList.remove('on');
  render()
};
$('bCancel').onclick = () => $('ob').classList.remove('on');

function nut() {
  const p = S.prof,
    el = $('nut');
  if (!p) {
    el.innerHTML = '';
    return
  }
  const w = +p.w,
    h = +p.h,
    a = +p.age,
    bmr = 10 * w + 6.25 * h - 5 * a + (p.sex === 'Male' ? 5 : -161),
    tdee = bmr * (p.act.startsWith('Mostly') ? 1.4 : p.act.startsWith('Light') ? 1.55 : 1.7);
  const minor = a < 18,
    lose = p.goal.startsWith('Lose') && !minor,
    gain = p.goal.startsWith('Build');
  const kc = Math.round(Math.max(tdee + (gain ? 300 : lose ? -450 : 0), bmr) / 10) * 10,
    pr = Math.round(w * (lose ? 2 : 1.8)),
    fat = Math.round(kc * .25 / 9),
    carb = Math.round((kc - pr * 4 - fat * 9) / 4),
    pm = Math.round(pr / 4);
  const T = minor ? [] : [
    [kc, 'Calories (kcal)'],
    [pr + ' g', 'Protein'],
    [carb + ' g', 'Carbs'],
    [fat + ' g', 'Fat'],
    [(w * .035).toFixed(1) + ' L', 'Water'],
    [(lose ? 10000 : 8000).toLocaleString(), 'Steps a day']
  ];
  const F = ['Paneer 100 g: about 18 g', 'Soy chunks 50 g dry: about 26 g', 'Dal 1 cup cooked: about 10–12 g', 'Curd 200 g: about 7 g', 'Milk 250 ml: about 8 g', 'Roasted chana 50 g: about 10 g'];
  if (p.diet !== 'Vegetarian') F.push('Whole egg: about 6 g each');
  if (p.diet === 'Non-vegetarian') F.push('Chicken breast 100 g cooked: about 30 g', 'Fish 100 g cooked: about 20 g');
  const pace = gain ? 'Healthy pace: about 0.5–1 kg gained per month.' : lose ? 'Healthy pace: about 0.25–0.5 kg lost per week.' : 'Your weight may stay similar while your waist shrinks and your strength rises.';
  const N = ['BMI ' + (w / ((h / 100) ** 2)).toFixed(1) + ' is only a rough guide because it ignores muscle.'];
  if (p.wa) N.push('Waist-to-height ratio is ' + (+p.wa / h).toFixed(2) + '. Under 0.5 is a healthy target, and your waist is the best number to track fat loss.');
  if (minor && p.goal.startsWith('Lose')) N.push('Because you are under 18, calories are kept at maintenance instead of a cut. Speak to a doctor or coach before dieting.');
  if (p.slp && +p.slp < 7) N.push('You sleep under 7 hours. Aim for 7–9, because muscle is built during recovery.');
  const IN = {
    Shoulder: 'Shoulder: use the lighter load on presses and skip any rep that pinches.',
    Knee: 'Knee: lunges, split squats and wall sits are removed.',
    'Lower back': 'Lower back: keep your back flat on rows and deadlifts and stop if it hurts.',
    Wrist: 'Wrist: keep wrists straight on presses and skip wrist curls if they hurt.'
  };
  if (IN[p.inj]) N.push(IN[p.inj] + ' See a doctor or physio if pain continues.');
  el.innerHTML = `<h3>${minor?'Everyday nutrition':'Your daily targets'}</h3>${minor?'<p>Because you are under 18, this app does not set calorie, macro, or weight-change targets. Focus on regular balanced meals, enough food for school and activity, and a variety of foods.</p><p><span class=k>Simple meal guide:</span> include a protein food, a carbohydrate food, fruit or vegetables, and a source of healthy fats across your meals. Eat when hungry and do not skip meals to change your weight.</p><p><span class=k>Protein foods:</span> '+F.join(' · ')+'. You do not need supplements to make progress.</p>':`<div class=tg>${T.map(t=>`<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div><p><span class=k>Meals:</span> 4 meals a day with about ${pm} g protein each. ${pace}</p><p><span class=k>Protein sources:</span> ${F.join(' · ')}. Whey is optional (about 24 g per scoop) and only worth it if food falls short.</p><p><span class=k>Adjust:</span> weigh yourself weekly. If your 3-week average has not moved the right way, change calories by about 150 kcal.</p>`}${N.map(x=>`<p>${x}</p>`).join('')}<p class=note>${minor?'For personalised nutrition advice, speak with a parent/guardian and a qualified healthcare professional.':'These are estimates from standard formulas, not medical advice.'}</p>`
}
const POSES = {
  curl: [
    [120, 28, 120, 46, 120, 84, 122, 66, 122, 88, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 122, 66, 138, 52, 120, 108, 120, 130]
  ],
  wrist: [
    [120, 28, 120, 46, 120, 84, 134, 60, 152, 66, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 134, 60, 152, 52, 120, 108, 120, 130]
  ],
  tri: [
    [120, 28, 120, 46, 120, 84, 126, 26, 112, 38, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 126, 26, 126, 6, 120, 108, 120, 130]
  ],
  ohp: [
    [120, 28, 120, 46, 120, 84, 128, 62, 130, 44, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 124, 28, 124, 8, 120, 108, 120, 130]
  ],
  raise: [
    [120, 28, 120, 46, 120, 84, 122, 66, 122, 88, 120, 108, 120, 130],
    [120, 28, 120, 46, 120, 84, 136, 47, 152, 48, 120, 108, 120, 130]
  ],
  shrug: [
    [120, 28, 120, 46, 120, 84, 121, 66, 121, 88, 120, 108, 120, 130],
    [120, 22, 120, 40, 120, 84, 121, 64, 121, 86, 120, 108, 120, 130]
  ],
  row: [
    [160, 52, 148, 62, 100, 84, 148, 86, 148, 108, 105, 108, 108, 130],
    [160, 52, 148, 62, 100, 84, 126, 74, 142, 90, 105, 108, 108, 130]
  ],
  kick: [
    [160, 52, 148, 62, 100, 84, 132, 72, 134, 94, 105, 108, 108, 130],
    [160, 52, 148, 62, 100, 84, 132, 72, 112, 74, 105, 108, 108, 130]
  ],
  hinge: [
    [120, 28, 120, 46, 120, 84, 121, 66, 122, 88, 121, 108, 120, 130],
    [158, 56, 146, 66, 100, 84, 146, 88, 146, 108, 110, 108, 110, 130]
  ],
  squat: [
    [120, 28, 120, 46, 120, 84, 128, 64, 132, 54, 122, 108, 120, 130],
    [124, 42, 122, 60, 98, 102, 134, 76, 140, 64, 142, 104, 122, 130]
  ],
  lunge: [
    [120, 28, 120, 46, 120, 84, 120, 66, 120, 88, 120, 108, 120, 130, 120, 108, 120, 130],
    [120, 36, 120, 54, 120, 92, 120, 72, 120, 94, 148, 96, 148, 130, 112, 122, 90, 130]
  ],
  calf: [
    [120, 28, 120, 46, 120, 84, 121, 66, 122, 88, 121, 108, 120, 130],
    [120, 18, 120, 36, 120, 74, 121, 56, 122, 78, 121, 98, 120, 120]
  ],
  push: [
    [36, 66, 52, 72, 118, 95, 52, 100, 52, 128, 150, 106, 184, 118],
    [36, 102, 52, 108, 118, 112, 78, 120, 52, 128, 150, 118, 184, 124]
  ],
  lpress: [
    [40, 114, 60, 116, 120, 118, 76, 122, 76, 98, 152, 96, 176, 121],
    [40, 114, 60, 116, 120, 118, 62, 90, 62, 64, 152, 96, 176, 121]
  ],
  skull: [
    [40, 114, 60, 116, 120, 118, 62, 90, 48, 102, 152, 96, 176, 121],
    [40, 114, 60, 116, 120, 118, 62, 90, 62, 64, 152, 96, 176, 121]
  ],
  pull: [
    [40, 114, 60, 116, 120, 118, 48, 110, 30, 116, 152, 96, 176, 121],
    [40, 114, 60, 116, 120, 118, 60, 90, 62, 64, 152, 96, 176, 121]
  ],
  plank: [
    [36, 84, 54, 90, 120, 104, 56, 118, 76, 122, 152, 111, 184, 118],
    [36, 86, 54, 92, 120, 106, 56, 118, 76, 122, 152, 113, 184, 119]
  ],
  bridge: [
    [40, 118, 60, 118, 112, 118, 80, 121, 102, 122, 150, 96, 172, 122],
    [40, 118, 60, 118, 112, 92, 80, 121, 102, 122, 152, 94, 172, 122]
  ],
  dead: [
    [40, 114, 60, 116, 110, 118, 62, 92, 62, 66, 112, 92, 140, 92, 140, 116, 172, 121],
    [40, 114, 60, 116, 110, 118, 44, 106, 26, 116, 140, 116, 172, 121, 112, 92, 140, 92]
  ],
  super: [
    [170, 112, 150, 114, 80, 116, 168, 112, 186, 110, 56, 118, 32, 120],
    [172, 98, 150, 106, 80, 114, 170, 98, 188, 90, 56, 108, 32, 100]
  ],
  skip: [
    [120, 28, 120, 46, 120, 84, 128, 66, 138, 76, 120, 108, 120, 130],
    [120, 14, 120, 32, 120, 70, 128, 52, 138, 62, 118, 92, 114, 112]
  ]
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
  [/superman/, 'super']
];
const pat = n => {
  n = n.toLowerCase();
  for (const r of PR)
    if (r[0].test(n)) return r[1];
  return 'ohp'
};
const secs = it => ({
  pl: +(String(P.pl).match(/[0-9]+/g) || [30]).pop(),
  wu: 60,
  cd: 60,
  sk: 30
})[it[2]] || 0;
const mid = s => {
  const m = String(s).match(/[0-9]+/g) || [10];
  return m.reduce((a, b) => +a + +b, 0) / m.length
};
const est = i => Math.round(PL[i].i.reduce((t, it) => t + setsOf(it) * ((secs(it) || mid(it[2] === 'db' ? P.reps : P.bw) * 4.5) + cfg().rest), 0) / 60);
const repTxt = it => {
  const k = it[2],
    x = it[3] || '';
  return k === 'db' ? P.reps + ' reps' + x : k === 'bw' ? P.bw + ' reps' + x : secs(it) + ' sec' + (k === 'pl' ? ' hold' : k === 'sk' ? ' easy skipping' : k === 'wu' ? ' warm-up' : ' stretch')
};
const loadTxt = it => {
  if (it[2] !== 'db') return it[1] === 'Rope' ? 'Skipping rope' : 'Bodyweight';
  const l = loadFor(it);
  return /each|goblet|sumo|overhead|pullover/i.test((it[3] || '') + it[0]) ? 'One ' + l + ' dumbbell' : l + ' dumbbell in each hand'
};
let G = null,
  TM = 0,
  FIG = null;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

function frame(ts) {
  requestAnimationFrame(frame);
  if (!FIG || !$('fT')) return;
  const pd = FIG.key === 'skip' ? 900 : 3200,
    e = (RM || cfg().still) ? 1 : (1 - Math.cos(ts / pd * 2 * Math.PI)) / 2,
    z = POSES[FIG.key],
    q = z[0].map((v, i) => v + (z[1][i] - v) * e);
  if (q.length < 18) q.push(q[10], q[11], q[12], q[13]);
  const pt = (...i) => i.map(a => q[a] + ',' + q[a + 1]).join(' ');
  $('fT').setAttribute('points', pt(0, 2, 4));
  $('fA').setAttribute('points', pt(2, 6, 8));
  $('fL').setAttribute('points', pt(4, 10, 12));
  $('fL2').setAttribute('points', pt(4, 14, 16));
  $('fH').setAttribute('cx', q[0]);
  $('fH').setAttribute('cy', q[1]);
  const d = $('fD');
  d.setAttribute('cx', q[8]);
  d.setAttribute('cy', q[9]);
  d.style.display = FIG.db ? 'block' : 'none'
}
requestAnimationFrame(frame);

function startWk() {
  const L = PL[sel].i;
  if (!L.length) return;
  const st = [];
  L.forEach((it, j) => {
    const n = setsOf(it);
    for (let s = 1; s <= n; s++) {
      st.push({
        t: 'w',
        j,
        s,
        n
      });
      st.push({
        t: 'r',
        j,
        s
      })
    }
  });
  st.pop();
  G = {
    L,
    st,
    k: 0,
    c: 0
  };
  if (cfg().wake && navigator.wakeLock) navigator.wakeLock.request('screen').then(l => {
    WL = l
  }).catch(() => {});
  $('gw').classList.add('on');
  showStep()
}

function next() {
  G.k++;
  G.k >= G.st.length ? finish() : showStep()
}

function showStep() {
  clearInterval(TM);
  const q = G.st[G.k],
    R = q.t === 'r',
    w = R ? G.st[G.k + 1] : q,
    it = G.L[w.j];
  FIG = {
    key: pat(it[0]),
    db: it[2] === 'db'
  };
  $('gFill').style.width = (G.k / G.st.length * 100) + '%';
  $('gProg').textContent = 'Exercise ' + (w.j + 1) + ' of ' + G.L.length + ' · Set ' + w.s + ' of ' + w.n;
  const fig = `<div class=stage><svg id=fig viewBox='0 0 240 150'><line class=fl x1=10 y1=134 x2=230 y2=134 /><polyline id=fT /><polyline id=fA /><polyline id=fL /><polyline id=fL2 /><circle id=fH r=9 /><circle id=fD r=6 /></svg></div>`;
  $('gBody').innerHTML = R ? `${fig}<h2 class=gname>Rest</h2><div class=gbig id=gC>${cfg().rest}</div><p class=gt>Next: <b>${it[0]}</b>, set ${w.s} of ${w.n}. ${repTxt(it)}, ${loadTxt(it)}.</p><div class=actions><button class='btn p' id=gSkip>Skip rest</button><button class=btn id=gMore>+10 sec</button></div>` : `${fig}<h2 class=gname>${it[0]}</h2><div class=gbig id=gC>${repTxt(it)}</div><div class=gload>${loadTxt(it)}</div><p class=gt>Tempo: ${P.tempo}</p><button class='btn p big' id=gDone>${secs(it)?'Skip timer':'Set done'}</button><a class=gl target=_blank rel=noopener href='${url(it[0])}'>Watch the form Short</a><a class=gl href='${spot()}'>Open Spotify for music</a>`;
  const T = R ? cfg().rest : secs(it);
  if (T) {
    G.c = T;
    if (!R) $('gC').textContent = T + ' sec left';
    TM = setInterval(() => {
      G.c--;
      const c = $('gC');
      if (c) c.textContent = R ? G.c : G.c + ' sec left';
      if (R && cfg().sound && G.c <= 3) beep(G.c <= 0 ? 880 : 520);
      if (G.c <= 0) next()
    }, 1000)
  }
  const b = (id, f) => {
    const e = $(id);
    if (e) e.onclick = f
  };
  b('gDone', next);
  b('gSkip', next);
  b('gMore', () => {
    G.c += 10
  })
}

function closeG() {
  relWL();
  clearInterval(TM);
  G = null;
  FIG = null;
  $('gw').classList.remove('on');
  render()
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
  $('gBody').innerHTML = `<div class=gdone><h2 class=gname>Great work!</h2><p class=gt>You finished all ${n} exercises. Eat a protein-rich meal and drink water.</p><button class='btn p big' id=gClose>Back to dashboard</button></div>`;
  $('gClose').onclick = closeG
}
$('bStart').onclick = startWk;
$('gExit').onclick = closeG;

function tab(t) {
  document.body.dataset.tab = t;
  document.querySelectorAll('.nb').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  try {
    const h = {
      home: 'home',
      work: 'workouts',
      prog: 'progress',
      prof: 'profile'
    } [t];
    if (location.hash.slice(1) !== h) location.hash = h
  } catch (e) {}
  window.scrollTo(0, 0)
}
const HM = {
  home: 'home',
  workouts: 'work',
  progress: 'prog',
  profile: 'prof'
};
addEventListener('hashchange', () => {
  const t = HM[location.hash.slice(1)];
  if (t && document.body.dataset.tab !== t) tab(t)
});
document.querySelectorAll('.nb').forEach(b => {
  b.onclick = () => tab(b.dataset.t)
});
$('fab').onclick = () => {
  if (PL[sel].i.length) startWk();
  else tab('work')
};
$('bStart2').onclick = startWk;

function pf() {
  const p = S.prof;
  $('pf').innerHTML = '<h3>Your profile</h3>' + (p ? `<p>${p.sex}, ${p.age} years, ${p.h} cm, ${p.w} kg</p><p>Goal: ${p.goal}</p><p>${p.diet} · ${p.days} training days a week · ${p.exp}</p>` : '<p>No profile yet.</p>')
}
const _nut = nut;
nut = () => {
  _nut();
  pf2()
};

function cfg() {
  return Object.assign({
    name: 'Vansh',
    rest: 30,
    sound: true,
    still: false,
    wake: true,
    spot: '',
    theme: 'dark'
  }, S.set)
}

function applyTheme() {
  const t = cfg().theme === 'light' ? 'light' : 'dark',
    b = $('thm');
  document.body.dataset.theme = t;
  b.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
  b.onclick = () => {
    setCfg({
      theme: t === 'dark' ? 'light' : 'dark'
    });
    applyTheme();
    pf2()
  }
}

function setCfg(o) {
  S.set = Object.assign(cfg(), o);
  save()
}
const toApp = u => {
  u = String(u || '').trim();
  if (/^spotify:/.test(u)) return u;
  const m = u.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|artist|track|show|episode)\/([A-Za-z0-9]+)/);
  return m ? 'spotify:' + m[1] + ':' + m[2] : null
};
const spot = () => toApp(cfg().spot) || 'spotify:search:gym%20workout';
let LT = [],
  WL = null,
  AC = null;

function relWL() {
  if (WL) {
    WL.release().catch(() => {});
    WL = null
  }
}

function beep(f) {
  try {
    AC = AC || new(window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.frequency.value = f;
    g.gain.value = .08;
    o.connect(g);
    g.connect(AC.destination);
    o.start();
    o.stop(AC.currentTime + .15)
  } catch (e) {}
}

function totW() {
  let t = 0;
  for (const k in S.weeks)
    for (let i = 0; i < 6; i++)
      if (full(k, i)) t++;
  return t
}

function hdr() {
  applyTheme();
  const n = cfg().name || 'Vansh';
  $('gName').textContent = n;
  $('gAv').textContent = n[0].toUpperCase()
}

function pf2() {
  hdr();
  const c = cfg(),
    p = S.prof,
    b = S.body,
    tot = totW(),
    st = streak(),
    n = c.name || 'Vansh';
  const I = p ? [
    ['Age', p.age + ' yrs'],
    ['Sex', p.sex],
    ['Height', p.h + ' cm'],
    ['Weight', p.w + ' kg'],
    ['BMI', (p.w / ((p.h / 100) ** 2)).toFixed(1)],
    ['Waist', p.wa ? p.wa + ' cm' : 'Not set'],
    ['Goal', p.goal],
    ['Diet', p.diet],
    ['Activity', p.act.split(' (')[0]],
    ['Experience', p.exp],
    ['Training days', p.days + ' a week'],
    ['Sleep', p.slp ? p.slp + ' h' : 'Not set'],
    ['Arm focus', p.arms],
    ['Injury', p.inj]
  ] : [];
  const B = [
    ['First workout', tot >= 1],
    ['3-day streak', st >= 3],
    ['7-day streak', st >= 7],
    ['10 workouts', tot >= 10],
    ['25 workouts', tot >= 25],
    ['50 workouts', tot >= 50],
    ['Month 3 reached', month >= 3],
    ['Month 6 reached', month >= 6],
    ['Month 12 reached', month >= 12]
  ];
  const info = p ? `<div class=info>${I.map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>` : '<p>Answer the profile questions to see your details here.</p>';
  const tg = LT.length ? `<div class=tg>${LT.map(t=>`<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div>` : '<p>Your targets appear once your profile is filled in.</p>';
  const bd = `<div class=bd>${B.map(x=>`<div class='${x[1]?'on':''}'><b>${x[1]?'Unlocked':'Locked'}</b><span>${x[0]}</span></div>`).join('')}</div>`;
  const f = b[0],
    l = b[b.length - 1];
  const bp = b.length ? `<p>Latest (${l.d}): ${l.w||'–'} kg, waist ${l.c||'–'} cm</p>${b.length>1?`<p>Since you started: weight ${f.w&&l.w?(l.w-f.w).toFixed(1)+' kg':'–'}, waist ${f.c&&l.c?(l.c-f.c).toFixed(1)+' cm':'–'}</p>`:''}<p class=note>${b.slice(-5).reverse().map(x=>x.d+': '+(x.w||'–')+' kg, '+(x.c||'–')+' cm').join('<br>')}</p>` : '<p>No check-ins yet. Log your weight and waist on the Progress tab.</p>';
  const sw = (id, t, s, v) => `<label class=row><span>${t}<small>${s}</small></span><input type=checkbox class=sw id=${id}${v?' checked':''}></label>`;
  const chips = ['Gym workout', 'Hip-hop workout', 'EDM workout', 'Rock workout', 'Lo-fi beats'].map(q => `<a class=chip2 href='spotify:search:${encodeURIComponent(q)}'>${q}</a>`).join('');
  $('pf').innerHTML = `<div class='panel wide hd'><div class=big-av>${n[0].toUpperCase()}</div><div><h2>${n}</h2><p>Week ${Math.floor(days/7)+1} of 52 · Phase ${pi+1}: ${P.n} · Started ${S.start}</p><span class=chip>${st} day streak</span><span class=chip>${tot} workouts</span></div><button id=pfEdit class='btn p'>Edit profile</button></div>
<div class='panel wide'><h3>Body and goals</h3>${info}</div>
<div class=panel><h3>Your daily targets</h3>${tg}</div>
<div class=panel><h3>Body progress</h3>${bp}</div>
<div class='panel wide'><h3>Achievements</h3>${bd}</div>
<div class=panel><h3>Music · Spotify</h3><p class=note>Paste a Spotify playlist link (use Share, then Copy link, in the desktop app). It opens in your Spotify desktop app from the workout screen. This page cannot control playback, so press play in Spotify.</p><input id=sSp placeholder='https://open.spotify.com/playlist/...'><div class=actions><button class='btn p' id=sSave>Save playlist</button><a class=btn href='${spot()}'>Open Spotify</a></div>${chips}</div>
<div class='panel'><h3>App settings</h3><label class=row><span>Theme<small>Dark or light</small></span><select id=thIn><option value=dark>Dark</option><option value=light>Light</option></select></label><label class=row><span>Display name</span><input type=text id=nmIn maxlength=20></label><label class=row><span>Rest between sets<small>Also used for the time estimate</small></span><select id=rsIn>${[20,30,45,60].map(v=>`<option value=${v}${v===c.rest?' selected':''}>${v} sec</option>`).join('')}</select></label>${sw('sdIn','Countdown beeps','Beep in the last 3 seconds of rest',c.sound)}${sw('wkIn','Keep screen on','During a guided workout',c.wake)}${sw('stIn','Still demo figure','Turn off the movement animation',c.still)}</div>
<div class='panel wide'><h3>Your data</h3><div class=actions><button class=btn id=dPlan>Restart 12-month plan from today</button><button class=btn id=dWk>Clear this week</button><button class='btn danger' id=dAll>Reset everything</button></div><p class=note>Everything is stored only in this browser. Meal and calorie numbers are estimates, not medical advice.</p></div>`;
  $('sSp').value = c.spot;
  $('nmIn').value = n;
  $('thIn').value = c.theme === 'light' ? 'light' : 'dark';
  $('thIn').onchange = e => {
    setCfg({
      theme: e.target.value
    });
    applyTheme()
  };
  $('pfEdit').onclick = openOb;
  $('nmIn').onchange = e => {
    setCfg({
      name: e.target.value.trim() || 'Vansh'
    });
    pf2()
  };
  $('rsIn').onchange = e => {
    setCfg({
      rest: +e.target.value
    });
    render()
  };
  $('sdIn').onchange = e => setCfg({
    sound: e.target.checked
  });
  $('wkIn').onchange = e => setCfg({
    wake: e.target.checked
  });
  $('stIn').onchange = e => setCfg({
    still: e.target.checked
  });
  $('sSave').onclick = () => {
    const v = $('sSp').value.trim();
    if (v && !toApp(v)) {
      alert('Please paste a Spotify playlist link (https://open.spotify.com/playlist/...) or a spotify: link');
      return
    }
    setCfg({
      spot: v
    });
    pf2()
  };
  $('dPlan').onclick = () => {
    if (confirm('Restart the 12-month plan from today?')) {
      S.start = ds(now);
      save();
      location.reload()
    }
  };
  $('dWk').onclick = () => {
    if (confirm('Clear all ticks for this week?')) {
      S.weeks[wk] = {};
      save();
      render();
      pf2()
    }
  };
  $('dAll').onclick = () => {
    if (confirm('Delete ALL your data on this device?')) {
      try {
        localStorage.removeItem(KEY)
      } catch (e) {}
      location.reload()
    }
  }
}
const hr = new Date().getHours();
$('gHi').textContent = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
applyProfile();
setPhase();
nut();
if (!S.prof) openOb();
const h0 = HM[location.hash.slice(1)];
if (h0) tab(h0);
render();