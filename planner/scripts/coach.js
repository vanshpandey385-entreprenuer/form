/* Coach chat */
(() => {
  const g = (i) => document.getElementById(i),
    get = (k) => {
      try {
        return localStorage.getItem(k) || '';
      } catch (e) {
        return '';
      }
    },
    put = (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    };
  let H = [];
  try {
    H = JSON.parse(get('hg_coach_chat')) || [];
  } catch (e) {}
  const bubble = (t, me) => {
    const p = document.createElement('p');
    p.textContent = t;
    if (me) p.className = 'me';
    g('cLog').appendChild(p);
    g('cLog').scrollTop = 1e9;
    return p;
  };
  const draw = () => {
    g('cLog').textContent = '';
    if (!H.length)
      bubble(
        'Tell me your goal, or ask about today’s workout, your form, or what to eat. Add your details in Setup first.',
      );
    H.forEach((m) => bubble(m.text, m.role === 'user'));
  };
  function context() {
    try {
      const p = PL[sel];
      return (
        'Today: ' +
        new Date().toDateString() +
        '\nSelected day: ' +
        p.day +
        ', ' +
        p.t +
        '\nExercises: ' +
        p.i
          .map(
            (x, j) =>
              x[0] + ' (' + spec(x) + ', ' + loadFor(x) + (arr(wk, sel)[j] ? ', done' : '') + ')',
          )
          .join('; ') +
        '\nStreak: ' +
        streak() +
        '\nTicked exercises by week: ' +
        JSON.stringify(S.weeks).slice(-2000) +
        '\nBody log: ' +
        JSON.stringify(S.body.slice(-12))
      );
    } catch (e) {
      return 'Workout data unavailable.';
    }
  }
  const RULES =
    'You are a gym and nutrition coach inside a home workout app (adjustable dumbbells and bodyweight, no bench or machines). Be direct, honest and short, in plain text without markdown. Reply in the language the user writes in. Use their log to suggest progression. If age, weight, goal, diet or injuries are needed and unknown, ask. Suggest affordable food that suits their diet. You are not a doctor: for pain, injury, chest pain, fainting or a medical condition, tell them to stop and see a professional. No crash diets, steroids or extreme cuts. For anyone under 18, no calorie restriction or maximal lifting, and involve a parent. If there are signs of disordered eating, give no numbers and encourage getting help. You cannot change the app.';
  async function send() {
    const t = g('cIn').value.trim(),
      key = get('hg_coach_key');
    if (!t || g('cGo').disabled) return;
    if (!key) {
      g('cSet').hidden = false;
      return;
    }
    g('cIn').value = '';
    g('cGo').disabled = true;
    H.push({ role: 'user', text: t });
    bubble(t, 1);
    const wait = bubble('Thinking…');
    const body = JSON.stringify({
      systemInstruction: {
        parts: [{ text: RULES + '\n\nAbout the user: ' + get('hg_coach_me') + '\n' + context() }],
      },
      contents: H.slice(-12).map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    });
    let out = '',
      err = '';
    for (const model of ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite']) {
      try {
        const r = await fetch(
          'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            body,
          },
        );
        const d = await r.json();
        if (r.ok) {
          out = (d.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
          if (out) break;
          err = 'No answer came back. Try rewording.';
        } else
          err =
            r.status === 429
              ? 'Free limit reached. Try again later.'
              : d.error?.message || 'Request failed.';
      } catch (e) {
        err = 'Could not connect. Check your internet.';
      }
    }
    if (out) {
      wait.textContent = out;
      H.push({ role: 'model', text: out });
    } else {
      wait.textContent = err;
      H.pop();
      g('cIn').value = t;
    }
    H = H.slice(-40);
    put('hg_coach_chat', JSON.stringify(H));
    g('cGo').disabled = false;
    g('cLog').scrollTop = 1e9;
  }
  g('cBtn').onclick = () => {
    g('cBox').hidden = false;
    g('cKey').value = get('hg_coach_key');
    g('cMe').value = get('hg_coach_me');
    g('cSet').hidden = !!get('hg_coach_key');
    draw();
  };
  g('cX').onclick = () => (g('cBox').hidden = true);
  g('cCfg').onclick = () => (g('cSet').hidden = !g('cSet').hidden);
  g('cNew').onclick = () => {
    H = [];
    put('hg_coach_chat', '[]');
    draw();
  };
  g('cSave').onclick = () => {
    put('hg_coach_key', g('cKey').value.trim());
    put('hg_coach_me', g('cMe').value.trim());
    g('cSet').hidden = true;
  };
  g('cGo').onclick = send;
  g('cIn').onkeydown = (e) => {
    if (e.key === 'Enter') send();
  };
})();
