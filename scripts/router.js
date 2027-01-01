/* Path based routes */
// Turns the address bar path into the matching screen.
function renderRoute(scroll) {
  const path = location.pathname;
  if (path.startsWith('/plan')) {
    window.openPlanTab(path.split('/')[2] || 'home');
    return;
  }
  window.closePlan();
  const solo = view(),
    section = document.getElementById(sectionOf(path));
  if (!scroll) return;
  if (solo || path === '/') window.scrollTo(0, 0);
  else section?.scrollIntoView({ behavior: 'smooth' });
}
function navigate(path, replace) {
  history[replace ? 'replaceState' : 'pushState'](null, '', path);
  renderRoute(true);
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="/"]');
  if (
    !link ||
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    link.pathname.startsWith('/api/')
  )
    return;
  event.preventDefault();
  navigate(link.pathname);
});
window.addEventListener('popstate', () => renderRoute(true));
// Links in older emails used "/#login".
if (location.hash) history.replaceState(null, '', '/' + location.hash.slice(1));
renderRoute(location.pathname !== '/');
