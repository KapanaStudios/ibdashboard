const chevron = window.IBIcons.svg('chevron-down', 'ib-icon-sm');
document.querySelectorAll('.literature-card > summary').forEach((summary) => {
  summary.insertAdjacentHTML('beforeend', chevron);
});

function revealLinkedDetails(hash) {
  const target = document.getElementById(hash.slice(1));
  let details = target?.closest('details');
  while (details) {
    details.open = true;
    details = details.parentElement.closest('details');
  }
  return target;
}

// Open ancestors before the browser follows a link to a nested scene.
document.addEventListener('click', (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (link) revealLinkedDetails(link.hash);
});

function followFragment() {
  const target = revealLinkedDetails(location.hash);
  target?.scrollIntoView();
}

if (location.hash) followFragment();
window.addEventListener('hashchange', followFragment);
