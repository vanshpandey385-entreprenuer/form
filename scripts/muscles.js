/* The app's character pictures, with joint markers (positions in %). */
window.muscle = (sex) => {
  const fem = sex === 'Female';
  const J = { Neck: [50, 13], Shoulder: [22, 19], Elbow: [16, 33], Wrist: [13, 47], Back: [50, 37], Hip: [37, 45], Knee: [33, 67], Ankle: [29, 89] };
  const dot = (n, x, y) => `<i class="dot" data-j="${n}" style="left:${fem ? 50 + (x - 50) * 0.85 : x}%;top:${y}%"></i>`;
  return `<div class="ch${fem ? ' fem' : ''}"><img src="/img/${fem ? 'female' : 'male'}.webp" alt="">${Object.entries(J)
    .map(([n, [x, y]]) => dot(n, x, y) + (x < 50 ? dot(n, 100 - x, y) : '')).join('')}</div>`;
};
