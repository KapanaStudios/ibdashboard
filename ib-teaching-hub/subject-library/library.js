window.SubjectLibrary = (() => {
  const slug = document.body.dataset.subject;
  const themeButton = document.getElementById('btn-theme');
  const summary = document.getElementById('pp-banner-sub');
  const randomButton = document.getElementById('btn-rand-all');

  let theme = localStorage.getItem('ib-hub-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    themeButton.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  applyTheme();
  themeButton.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('ib-hub-theme', theme);
    applyTheme();
  });

  function esc(value) {
    return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function bankUrl(filters = {}) {
    return '/past-papers/?' + new URLSearchParams({ class: slug, ...filters });
  }

  async function launchRandom(filters, button = randomButton) {
    button.disabled = true;
    try {
      const params = new URLSearchParams({ class: slug, ...filters });
      const response = await fetch('/api/past-papers/random?' + params);
      if (!response.ok) throw new Error('Random question unavailable');
      const { url } = await response.json();
      if (!url) throw new Error('Random question unavailable');
      window.location.assign(url);
    } catch {
      document.getElementById('library-status').textContent = 'Could not open a random question. Try again.';
    } finally {
      button.disabled = false;
    }
  }

  randomButton.addEventListener('click', () => launchRandom());
  fetch('/api/classes')
    .then((response) => {
      if (!response.ok) throw new Error('Subject summary unavailable');
      return response.json();
    })
    .then(({ classes }) => {
      const subject = classes.find((entry) => entry.slug === slug);
      const { pastPaperCount, pastPaperMarks, solvedPastPaperCount } = subject;
      summary.textContent = pastPaperCount
        ? `${pastPaperCount} questions · ${pastPaperMarks} marks · ${solvedPastPaperCount} / ${pastPaperCount} solved`
        : 'No practice questions are available yet.';
      randomButton.disabled = !pastPaperCount;
      const topics = new Map(subject.topics.map((topic) => [topic.topicCode, topic]));
      document.querySelectorAll('[data-specimen-topic]').forEach((card) => {
        const topic = topics.get(card.dataset.specimenTopic);
        if (!topic) return;
        card.querySelector('[data-topic-progress]').textContent =
          `${topic.solvedPastPaperCount} / ${topic.pastPaperCount} solved`;
        card.querySelector('[data-topic-count]').textContent =
          `${topic.pastPaperCount} questions · ${topic.pastPaperMarks} marks`;
      });
    })
    .catch(() => {
      summary.textContent = 'Question counts are temporarily unavailable.';
      randomButton.disabled = false;
    });

  return { bankUrl, esc, launchRandom };
})();
