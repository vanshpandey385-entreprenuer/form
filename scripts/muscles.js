/* The animated character, with joint markers (positions in %). */
window.muscle = (sex) => {
  const s = sex === 'Female' ? 'female' : 'male';
  const J = { Neck: [50, 13], Shoulder: [33, 20], Elbow: [27, 34], Wrist: [24, 47], Back: [50, 38], Hip: [41, 45], Knee: [38, 67], Ankle: [36, 89] };
  const dot = (n, x, y) => `<i class="dot" data-j="${n}" style="left:${x}%;top:${y}%"></i>`;
  return `<div class="ch" style="width:fit-content"><img src="/img/${s}.webp" alt="">${Object.entries(J)
    .map(([n, [x, y]]) => dot(n, x, y) + (x < 50 ? dot(n, 100 - x, y) : '')).join('')}</div>`;
};
