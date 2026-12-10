const resourceCards = document.querySelectorAll('a.literature-card');
resourceCards.forEach((card) => {
  card.insertAdjacentHTML('beforeend', window.IBIcons.svg('arrow-right', 'ib-icon-sm'));
});

// Keep links to the original English library fragments working.
const legacyFragments = {
  'paper-two-guide': ['paper-two-guide-title'],
  'paper-two-examples': ['paper-two-examples-title', 'prompt-narrative-perspective', 'prompt-minor-characters'],
  'the-metamorphosis': ['metamorphosis-title', 'gregor-wakes', 'apple-attack', 'grete-violin'],
  'the-bluest-eye': ['bluest-eye-title', 'primer-marigolds', 'claudia-doll', 'fisher-kitchen', 'pecola-last-conversation'],
};

function followFragment() {
  const fragment = location.hash.slice(1);
  if (!fragment) return;

  if (resourceCards.length) {
    for (const card of resourceCards) {
      if (card.id === fragment) {
        location.replace(card.href);
        return;
      }
      if (legacyFragments[card.id]?.includes(fragment)) {
        location.replace(`${card.href}${location.hash}`);
        return;
      }
    }
  }

  const target = document.getElementById(fragment);
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView();
  }
}

followFragment();
window.addEventListener('hashchange', followFragment);
