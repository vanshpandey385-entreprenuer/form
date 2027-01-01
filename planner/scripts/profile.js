/* Adapts the schedule to the saved profile */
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
  'Reverse wrist curl': [4, 4, 4, 4],
});
const BASE = JSON.stringify(PL);
LD['Floor skull crusher'] = [4, 6, 6, 6];
LD['Concentration curl'] = [4, 6, 6, 6];
LD['Triceps kickback'] = [4, 4, 6, 6];
function applyProfile() {
  const p = S.prof || {},
    d = +p.days || 6;
  PL.length = 0;
  JSON.parse(BASE).forEach((x) => PL.push(x));
  const rest = (i) => {
    PL[i].t = 'Rest Day';
    PL[i].d = 'Recovery is part of training';
    PL[i].i = [];
  };
  if (d < 6) {
    if (d < 5) {
      PL[0].i.push(...PL[3].i.filter((x) => SH.test(x[0])).slice(0, 2));
      PL[0].t = 'Chest + Shoulders + Triceps';
      rest(3);
    }
    rest(5);
  }

  if (p.inj === 'Knee')
    PL.forEach((x) => {
      x.i = x.i.filter((it) => !/lunge|Split squat|Wall sit/i.test(it[0]));
    });
}
const FLD = [
  ['age', 'Age', 'n'],
  ['sex', 'Sex', ['Male', 'Female']],
  ['h', 'Height (cm)', 'n'],
  ['w', 'Weight (kg)', 'n'],
  ['wa', 'Waist (cm), optional', 'n'],
  ['goal', 'Main goal', ['Build muscle', 'Lose fat and tone', 'Recomposition (slow, both)']],
  [
    'act',
    'Daily activity outside workouts',
    ['Mostly sitting', 'Light (some walking)', 'Active (on your feet most of the day)'],
  ],
  ['diet', 'Diet', ['Vegetarian', 'Eggetarian', 'Non-vegetarian']],
  ['exp', 'Training experience', ['Beginner', 'Intermediate']],
  ['days', 'Training days per week', ['6', '5', '4']],
  ['arms', 'Extra arm focus', ['Yes', 'No']],
  ['slp', 'Average sleep (hours)', 'n'],
  ['inj', 'Injury to work around', ['None', 'Shoulder', 'Knee', 'Lower back', 'Wrist']],
];
$('fg').innerHTML = FLD.map(
  (f) =>
    `<label>${f[1]}${Array.isArray(f[2]) ? `<select id=f_${f[0]}>${f[2].map((o) => `<option>${o}</option>`).join('')}</select>` : `<input id=f_${f[0]} type=number step=any inputmode=decimal>`}</label>`,
).join('');
