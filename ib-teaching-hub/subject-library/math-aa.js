(() => {
  const { bankUrl, esc, launchRandom } = window.SubjectLibrary;
  const papers = document.getElementById('papers-grid');
  const topics = document.getElementById('topic-sections');
  const paperLabels = [
    ['paper1', 'Paper 1', 'Non-calculator'],
    ['paper2', 'Paper 2', 'GDC required'],
    ['paper3', 'Paper 3', 'HL investigation']
  ];

  Promise.all([
    fetch('/api/past-papers?class=math-aa-hl').then((response) => response.json()),
    fetch('/api/progress').then((response) => response.json()).catch(() => ({}))
  ]).then(([bank, progress]) => {
    const solved = progress.solvedQuestions?.['math-aa-hl'] || {};
    const byPaper = new Map();
    const byTopic = new Map();
    for (const question of bank.questions) {
      if (question.archived) continue;
      for (const [groups, key] of [[byPaper, question.paper], [byTopic, question.topicCode]]) {
        const stats = groups.get(key) || { count: 0, marks: 0, solved: 0 };
        stats.count += 1;
        stats.marks += question.totalMarks || 0;
        stats.solved += Number(Boolean(solved[question.id]));
        groups.set(key, stats);
      }
    }

    papers.innerHTML = paperLabels.map(([paper, label, badge]) => {
      const stats = byPaper.get(paper) || { count: 0, marks: 0, solved: 0 };
      return `
        <article class="topic-card">
          <div class="pills">
            <span class="pill accent">${badge}</span>
            <span class="pill hl">${stats.solved} / ${stats.count} solved</span>
          </div>
          <h3 class="topic-card-title">${label}</h3>
          <div class="topic-card-counts"><span class="pill solid">${stats.count} questions · ${stats.marks} marks</span></div>
          <div class="pp-banner-actions">
            <a href="${esc(bankUrl({ paper }))}" class="btn-action primary">Practice ${label} →</a>
            <button type="button" class="btn-action" data-rand-paper="${paper}" ${stats.count ? '' : 'disabled'}>🎲 Random</button>
          </div>
        </article>`;
    }).join('');

    papers.querySelectorAll('[data-rand-paper]').forEach((button) => {
      button.addEventListener('click', () => launchRandom({ paper: button.dataset.randPaper }, button));
    });

    const themes = new Map();
    bank.topics.forEach((topic) => {
      if (['P1', 'P2', 'P3'].includes(topic.topicCode) || topic.theme === 'Past Exam Papers') return;
      const theme = topic.theme || '';
      if (!themes.has(theme)) themes.set(theme, []);
      themes.get(theme).push(topic);
    });

    topics.innerHTML = [...themes].sort(([a], [b]) => {
      if (!a || !b) return Number(!a) - Number(!b);
      return a.localeCompare(b, undefined, { numeric: true });
    }).map(([theme, items]) => {
      const cards = items.map(({ topicCode, topicTitle }) => {
        const stats = byTopic.get(topicCode) || { count: 0, marks: 0, solved: 0 };
        return `
          <a href="${esc(bankUrl({ topic: topicCode }))}" class="topic-card">
            <div class="pills">
              <span class="pill accent">${esc(topicCode)}</span>
              <span class="pill hl">${stats.solved} / ${stats.count} solved</span>
            </div>
            <h3 class="topic-card-title">${esc(topicTitle)}</h3>
            <div class="topic-card-counts"><span class="pill solid">${stats.count} questions · ${stats.marks} marks</span></div>
            <div class="topic-card-footer"><span>Practice Topic</span><span>→</span></div>
          </a>`;
      }).join('');
      return `
        <section class="theme-row">
          <div class="theme-head">
            <h2 class="theme-title">${esc(theme || 'Other Topics')}</h2>
            ${theme ? `<a href="${esc(bankUrl({ theme }))}" class="btn-action">Practice All →</a>` : ''}
          </div>
          <div class="topic-shelf">${cards}</div>
        </section>`;
    }).join('') || '<p>No syllabus topic practice is available yet.</p>';
  }).catch(() => {
    papers.textContent = 'Could not load past papers.';
    topics.textContent = 'Could not load syllabus topics.';
  });
})();
