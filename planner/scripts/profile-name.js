/* Shows the account name */
(() => {
  const n = parent.FORM_PROFILE && parent.FORM_PROFILE.name;
  if (!n) return;
  const fix = () => {
    for (const [id, v] of [
      ['gName', n],
      ['gAv', n[0].toUpperCase()],
    ]) {
      const e = document.getElementById(id);
      if (e && e.textContent !== v) e.textContent = v;
    }
  };
  fix();
  new MutationObserver(fix).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
  });
})();
