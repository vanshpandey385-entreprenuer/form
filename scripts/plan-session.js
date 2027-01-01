/* Login session and plan view */
(() => {
  const $ = (s) => document.querySelector(s),
    av = $('#av'),
    fr = $('#fr'),
    SK = 'formSession';
  const get = (k) => {
      try {
        return JSON.parse(localStorage.getItem(k));
      } catch (e) {
        return null;
      }
    },
    put = (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    };
  let session = get(SK);
  const label = () => {
    const a = $('header a[href="/login"]');
    a.textContent = 'Login';
  };
  function open(tab) {
    window.FORM_KEY = session ? 'formApp_v1:' + session.email : 'formApp_v1';
    const prof = session ? session.profile : get('formProfile');
    if (!prof) {
      navigate('/register', true);
      return;
    }
    const d = get(FORM_KEY) || { p: null, log: {} };
    if (!d.p && prof) {
      d.p = prof;
      put(FORM_KEY, d);
    }
    window.PLAN_TAB = tab;
    if (!av.hidden) {
      fr.contentWindow.showTab?.(tab);
      return;
    }
    $('#out').hidden = !session;
    av.hidden = false;
    document.body.style.overflow = 'hidden';
    window.FORM_PROFILE = prof;
    window.APP_KEY = session ? 'homeGym_v2:' + session.email : 'homeGym_v2';
    fr.contentWindow.location.replace('/planner/index.html');
  }
  function close() {
    av.hidden = true;
    document.body.style.overflow = '';
    fr.contentWindow.location.replace('about:blank');
  }
  window.openPlanTab = open;
  window.closePlan = close;
  window.goRegister = () => navigate('/register');
  window.openPlan = () => navigate('/plan/home');
  window.setPlanRoute = (tab) => {
    if (location.pathname !== '/plan/' + tab) history.pushState(null, '', '/plan/' + tab);
  };
  $('#back').onclick = () => navigate('/');
  const dm = $('#demo');
  dm.textContent = 'Open the plan saved on this device';
  dm.onclick = () =>
    get('formProfile') || get('formApp_v1') ? window.openPlan() : window.goRegister();
  $('#out').onclick = () => {
    session = null;
    try {
      localStorage.removeItem(SK);
    } catch (e) {}
    label();
    navigate('/');
  };
  $('header a[href="/login"]').addEventListener('click', (e) => {
    if (session) {
      e.preventDefault();
      e.stopPropagation();
      window.openPlan();
    }
  });
  $('#lf').onsubmit = async (e) => {
    e.preventDefault();
    const m = $('#lmsg');
    if (!ENDPOINT) {
      m.textContent = "Login isn't connected yet. You can try the app without an account.";
      return;
    }
    m.textContent = 'Checking…';
    try {
      const body = new URLSearchParams(new FormData(e.target));
      body.set('action', 'login');
      const r = await (await fetch(ENDPOINT, { method: 'POST', body })).json();
      if (!r.ok) {
        m.textContent = r.wait ? 'Too many tries. Wait 15 minutes.' : 'Wrong email or password.';
        return;
      }
      session = { email: r.email, profile: r.profile };
      put(SK, session);
      e.target.reset();
      m.textContent = '';
      label();
      window.openPlan();
    } catch (x) {
      m.textContent = "We couldn't reach the server. Please try again.";
    }
  };
  document.querySelectorAll('.oa').forEach((b) => (b.onclick = open));
  label();
})();
