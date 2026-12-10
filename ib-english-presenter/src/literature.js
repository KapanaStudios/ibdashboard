function revealLinkedDetails() {
  const details = document.getElementById(location.hash.slice(1));
  if (details instanceof HTMLDetailsElement) details.open = true;
}

revealLinkedDetails();
window.addEventListener('hashchange', revealLinkedDetails);
