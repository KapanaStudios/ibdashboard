function revealLinkedScene() {
  const scene = document.getElementById(location.hash.slice(1));
  if (scene instanceof HTMLDetailsElement) scene.open = true;
}

revealLinkedScene();
window.addEventListener('hashchange', revealLinkedScene);
