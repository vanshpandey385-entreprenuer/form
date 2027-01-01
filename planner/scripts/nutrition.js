/* Daily nutrition targets */
function openOb() {
  if (parent.goRegister && parent !== window) parent.goRegister();
  else location.href = '/register';
}
$('bSave').onclick = () => {
  const p = {};
  FLD.forEach((f) => (p[f[0]] = $('f_' + f[0]).value));
  const a = +p.age,
    h = +p.h,
    w = +p.w;
  if (!(a >= 14 && a <= 80 && h >= 120 && h <= 230 && w >= 30 && w <= 200)) {
    $('err').textContent = 'Please enter a valid age (14–80), height in cm and weight in kg.';
    return;
  }
  $('err').textContent = '';
  S.prof = p;
  save();
  applyProfile();
  setPhase();
  nut();
  $('ob').classList.remove('on');
  render();
};
$('bCancel').onclick = () => $('ob').classList.remove('on');
function nut() {
  const p = S.prof,
    el = $('nut');
  if (!p || !+p.age) {
    el.innerHTML = '';
    return;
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
    fat = Math.round((kc * 0.25) / 9),
    carb = Math.round((kc - pr * 4 - fat * 9) / 4),
    pm = Math.round(pr / 4);
  const T = minor
    ? []
    : [
        [kc, 'Calories (kcal)'],
        [pr + ' g', 'Protein'],
        [carb + ' g', 'Carbs'],
        [fat + ' g', 'Fat'],
        [(w * 0.035).toFixed(1) + ' L', 'Water'],
        [(lose ? 10000 : 8000).toLocaleString(), 'Steps a day'],
      ];
  const F = [
    'Paneer 100 g: about 18 g',
    'Soy chunks 50 g dry: about 26 g',
    'Dal 1 cup cooked: about 10–12 g',
    'Curd 200 g: about 7 g',
    'Milk 250 ml: about 8 g',
    'Roasted chana 50 g: about 10 g',
  ];
  if (p.diet !== 'Vegetarian') F.push('Whole egg: about 6 g each');
  if (p.diet === 'Non-vegetarian')
    F.push('Chicken breast 100 g cooked: about 30 g', 'Fish 100 g cooked: about 20 g');
  const pace = gain
    ? 'Healthy pace: about 0.5–1 kg gained per month.'
    : lose
      ? 'Healthy pace: about 0.25–0.5 kg lost per week.'
      : 'Your weight may stay similar while your waist shrinks and your strength rises.';
  const N = [
    'BMI ' + (w / (h / 100) ** 2).toFixed(1) + ' is only a rough guide because it ignores muscle.',
  ];
  if (p.wa)
    N.push(
      'Waist-to-height ratio is ' +
        (+p.wa / h).toFixed(2) +
        '. Under 0.5 is a healthy target, and your waist is the best number to track fat loss.',
    );
  if (minor && p.goal.startsWith('Lose'))
    N.push(
      'Because you are under 18, calories are kept at maintenance instead of a cut. Speak to a doctor or coach before dieting.',
    );
  if (p.slp && +p.slp < 7)
    N.push('You sleep under 7 hours. Aim for 7–9, because muscle is built during recovery.');
  const IN = {
    Shoulder: 'Shoulder: use the lighter load on presses and skip any rep that pinches.',
    Knee: 'Knee: lunges, split squats and wall sits are removed.',
    'Lower back': 'Lower back: keep your back flat on rows and deadlifts and stop if it hurts.',
    Wrist: 'Wrist: keep wrists straight on presses and skip wrist curls if they hurt.',
  };
  if (IN[p.inj]) N.push(IN[p.inj] + ' See a doctor or physio if pain continues.');
  el.innerHTML = `<h3>${minor ? 'Everyday nutrition' : 'Your daily targets'}</h3>${minor ? '<p>Because you are under 18, this app does not set calorie, macro, or weight-change targets. Focus on regular balanced meals, enough food for school and activity, and a variety of foods.</p><p><span class=k>Simple meal guide:</span> include a protein food, a carbohydrate food, fruit or vegetables, and a source of healthy fats across your meals. Eat when hungry and do not skip meals to change your weight.</p><p><span class=k>Protein foods:</span> ' + F.join(' · ') + '. You do not need supplements to make progress.</p>' : `<div class=tg>${T.map((t) => `<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div><p><span class=k>Meals:</span> 4 meals a day with about ${pm} g protein each. ${pace}</p><p><span class=k>Protein sources:</span> ${F.join(' · ')}. Whey is optional (about 24 g per scoop) and only worth it if food falls short.</p><p><span class=k>Adjust:</span> weigh yourself weekly. If your 3-week average has not moved the right way, change calories by about 150 kcal.</p>`}${N.map((x) => `<p>${x}</p>`).join('')}<p class=note>${minor ? 'For personalised nutrition advice, speak with a parent/guardian and a qualified healthcare professional.' : 'These are estimates from standard formulas, not medical advice.'}</p>`;
}
