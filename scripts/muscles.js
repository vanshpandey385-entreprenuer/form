/* Anatomy-style figure: one half is drawn, then mirrored. Arms are jointed so they can flex. */
window.muscle = (sex) => {
  const p = (d) => `<path d="${d}"/>`;
  const trunk = p('M99 74 L88 70 L64 86 Q80 84 99 90Z') + p('M99 93 Q78 87 66 92 Q68 118 84 126 Q95 128 99 122Z')
    + p('M68 112 L82 132 L84 178 L76 190 Q76 150 68 112Z') + [130, 147, 164].map((y) => p(`M86 ${y} Q93 ${y - 4} 99 ${y - 1}V${y + 13}Q92 ${y + 15} 87 ${y + 13}Z`)).join('')
    + p('M87 181 L99 180 V214 Q91 200 87 181Z') + p('M76 192 L86 188 L97 218 L84 214Z');
  const leg = p('M74 196 Q62 235 72 286 L80 290 Q72 240 82 206Z') + p('M83 210 Q74 250 82 282 Q90 270 90 235Z') + p('M88 220 L99 224 Q99 260 90 292 L86 284 Q94 250 88 220Z')
    + p('M76 298 Q66 326 78 368 L82 370 Q80 330 84 300Z') + p('M87 298 Q96 326 88 368 L84 370 Q88 330 86 300Z') + p('M77 378 H89 L90 396 L72 402 Q70 394 77 388Z');
  const arm = '<g class="up">' + p('M68 86 Q48 86 50 112 Q58 114 70 100Z') + p('M52 112 Q42 136 52 156 L60 158 Q68 134 64 108Z')
    + '<g class="lo">' + p('M50 160 Q40 182 50 214 L57 214 Q66 184 60 161Z') + p('M50 218 Q45 232 51 242 Q60 240 58 218Z') + '</g></g>';
  const half = arm + trunk + leg;
  const dots = { Neck: [100, 70], Shoulder: [62, 94], Elbow: [54, 160], Wrist: [53, 215], Back: [100, 170], Hip: [82, 200], Knee: [80, 294], Ankle: [83, 374] };
  const hair = sex === 'Female' ? '<path class="hr" d="M82 46Q78 18 100 18Q124 18 118 48Q128 62 114 70Q118 50 112 38Q98 34 86 40Z"/>' : '';
  return `<svg class="mf ${sex === 'Female' ? 'fem' : ''}" viewBox="-15 -12 230 426" aria-hidden="true"><ellipse class="glow" cx="100" cy="400" rx="75" ry="11"/>
    <g class="body">${half}<g transform="matrix(-1 0 0 1 200 0)">${half}</g></g><path class="hd" d="M100 26Q84 26 85 46Q88 66 100 70Q112 66 115 46Q116 26 100 26Z"/>${hair}
    ${Object.entries(dots).map(([n, [x, y]]) => `<g class="dot" data-j="${n}"><circle cx="${x}" cy="${y}" r="9"/>${x < 100 ? `<circle cx="${200 - x}" cy="${y}" r="9"/>` : ''}</g>`).join('')}</svg>`;
};
