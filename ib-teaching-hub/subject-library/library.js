window.SubjectLibrary = (() => {
  const I = window.IBIcons;
  const slug = document.body.dataset.subject;
  const themeButton = document.getElementById('btn-theme');
  const summary = document.getElementById('pp-banner-sub');
  const randomButton = document.getElementById('btn-rand-all');

  // Hydrate clean subject icon next to page h1
  const h1 = document.querySelector('.subject-header h1');
  if (h1 && I && !h1.parentElement.classList.contains('subject-title-row')) {
    const row = document.createElement('div');
    row.className = 'subject-title-row';
    h1.parentNode.insertBefore(row, h1);
    row.innerHTML = I.subject(slug);
    row.appendChild(h1);
  }

  // Hydrate breadcrumb back link icon
  const backLink = document.querySelector('.hub-back');
  if (backLink && I) {
    backLink.className = 'hub-back';
    backLink.innerHTML = I.svg('arrow-left', 'ib-icon-sm');
    backLink.append(` ${backLink.dataset.backLabel || 'IB Teaching Hub'}`);
  }

  // Hydrate random button icon & inject Starred Questions button in the banner
  if (randomButton && I) {
    randomButton.innerHTML = `${I.svg('shuffle', 'ib-icon-sm')} Random Question`;
  }
  let starredButton = document.getElementById('btn-starred-all');
  if (!starredButton && randomButton && randomButton.parentElement) {
    starredButton = document.createElement('a');
    starredButton.id = 'btn-starred-all';
    starredButton.className = 'btn-action btn-starred';
    starredButton.href = `/past-papers/?class=${encodeURIComponent(slug)}&starred=1`;
    starredButton.innerHTML = `${I ? I.svg('star', 'ib-icon-sm') : '★'} Starred Questions`;
    randomButton.parentElement.insertBefore(starredButton, randomButton.nextSibling);
  }

  let theme = localStorage.getItem('ib-hub-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    if (I) {
      themeButton.innerHTML = theme === 'dark'
        ? `${I.svg('sun', 'ib-icon-sm')} Light`
        : `${I.svg('moon', 'ib-icon-sm')} Dark`;
    } else {
      themeButton.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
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

  if (!summary || !randomButton) return { bankUrl, esc, launchRandom };

  randomButton.addEventListener('click', () => launchRandom());
  fetch('/api/classes')
    .then((response) => {
      if (!response.ok) throw new Error('Subject summary unavailable');
      return response.json();
    })
    .then(({ classes }) => {
      const subject = classes.find((entry) => entry.slug === slug);
      if (!subject) return;
      if (window.IBSubjects) {
        window.IBSubjects.apply(document.body, slug, subject.color);
      }
      const { pastPaperCount, pastPaperMarks, solvedPastPaperCount, starredPastPaperCount = 0 } = subject;
      summary.textContent = pastPaperCount
        ? `${pastPaperCount} questions · ${pastPaperMarks} marks · ${solvedPastPaperCount} / ${pastPaperCount} solved`
        : 'No practice questions available yet.';
      randomButton.disabled = !pastPaperCount;
      if (starredButton) {
        starredButton.classList.toggle('has-starred', starredPastPaperCount > 0);
        starredButton.innerHTML = `${I ? I.svg('star', 'ib-icon-sm') : '★'} Starred Questions (${starredPastPaperCount})`;
      }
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
