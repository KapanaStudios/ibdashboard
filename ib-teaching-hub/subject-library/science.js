(() => {
  const { esc, launchRandom } = window.SubjectLibrary;
  const slug = document.body.dataset.subject;
  const themes = {
    physics: {
      A: 'Theme A: Space, Time and Motion',
      B: 'Theme B: The Particulate Nature of Matter',
      C: 'Theme C: Wave Behaviour',
      D: 'Theme D: Fields',
      E: 'Theme E: Nuclear and Quantum Physics'
    },
    chemistry: {
      S1: 'Structure 1: Models of the particulate nature of matter',
      S2: 'Structure 2: Models of bonding and structure',
      S3: 'Structure 3: Classification of matter',
      R1: 'Reactivity 1: What drives chemical reactions?',
      R2: 'Reactivity 2: How much, how fast and how far?',
      R3: 'Reactivity 3: What are the mechanisms of chemical change?'
    }
  }[slug];
  const themeOrder = Object.keys(themes);

  function getThemeInfo(topic) {
    const code = String(topic.topicCode || '').trim().toUpperCase();
    const rawTheme = String(topic.theme || '').trim();
    const match = rawTheme.match(/^(Structure|Reactivity)\s*([123])\b/i);
    const physicsPrefix = code.match(/^[A-E]/)?.[0];
    const prefix = slug === 'physics'
      ? physicsPrefix || rawTheme.match(/^Theme\s+([A-E])\b/i)?.[1]?.toUpperCase()
      : code.match(/^[SR][123]/)?.[0] || (match ? match[1][0].toUpperCase() + match[2] : '');
    if (themes[prefix]) {
      return { key: prefix, order: themeOrder.indexOf(prefix), title: rawTheme || themes[prefix] };
    }
    return { key: rawTheme, order: themeOrder.length, title: rawTheme || 'Other Topics' };
  }

  function getHashTopic() {
    const h = window.location.hash || '';
    const m = h.match(/^#topic=(.+)$/);
    try {
      return m ? decodeURIComponent(m[1]) : '';
    } catch {
      return '';
    }
  }

  Promise.all([
    fetch('/' + slug + '/lessons/manifest.json').then((r) => (r.ok ? r.json() : { topics: [] })).catch(() => ({ topics: [] })),
    fetch('/' + slug + '/past-papers/manifest.json').then((r) => (r.ok ? r.json() : { topics: [] })).catch(() => ({ topics: [] })),
    fetch('/api/progress').then((r) => (r.ok ? r.json() : null)).catch(() => null)
  ]).then(([lessonManifest, ppManifest, prog]) => {
    const solvedMap = (prog && prog.solvedQuestions && prog.solvedQuestions[slug]) || {};
    const merged = new Map();
    (lessonManifest.topics || []).forEach((t) => {
      merged.set(t.topicCode, {
        topicCode: t.topicCode,
        topicTitle: t.topicTitle,
        theme: t.theme || '',
        lessons: t.lessons || [],
        pastPaperTopic: null
      });
    });
    (ppManifest.topics || []).forEach((pt) => {
      if (!merged.has(pt.topicCode)) {
        merged.set(pt.topicCode, {
          topicCode: pt.topicCode,
          topicTitle: pt.topicTitle,
          theme: pt.theme || '',
          lessons: [],
          pastPaperTopic: pt
        });
      } else {
        const existing = merged.get(pt.topicCode);
        existing.pastPaperTopic = pt;
        if (!existing.theme && pt.theme) existing.theme = pt.theme;
      }
    });

    const topics = Array.from(merged.values()).sort((a, b) =>
      a.topicCode.localeCompare(b.topicCode, undefined, { numeric: true })
    );
    const root = document.getElementById('library-root');
    if (!topics.length) {
      root.innerHTML = '<p>No lessons or past papers added yet.</p>';
      return;
    }

    const topicByCode = new Map(topics.map((t) => [t.topicCode, t]));

    function renderThemeRows() {
      const groups = new Map();
      topics.forEach((topic) => {
        const info = getThemeInfo(topic);
        if (!groups.has(info.key)) {
          groups.set(info.key, { ...info, topics: [] });
        }
        groups.get(info.key).topics.push(topic);
      });

      const sortedGroups = Array.from(groups.values()).sort((a, b) =>
        a.order !== b.order ? a.order - b.order : a.title.localeCompare(b.title)
      );

      root.innerHTML = sortedGroups
        .map((g) => {
          const cardsHtml = g.topics
            .map((topic) => {
              const lessonCount = topic.lessons.length;
              const pt = topic.pastPaperTopic;
              const qCount = pt ? pt.questionCount || 0 : 0;
              const solvedInTopic = pt ? (pt.questions || []).filter((q) => solvedMap[q.id]).length : 0;

              const counts = [];
              if (lessonCount > 0) {
                counts.push(`<span class="pill accent">${lessonCount} ${lessonCount === 1 ? 'Lesson' : 'Lessons'}</span>`);
              }
              if (qCount > 0) {
                counts.push(`<span class="pill solid">${qCount} Past Paper ${qCount === 1 ? 'Q' : 'Qs'}</span>`);
              }

              const progressBadge = qCount > 0
                ? `<span class="pill hl">${solvedInTopic} / ${qCount} solved</span>`
                : '';

              return `
                <button type="button" class="topic-card" data-topic="${esc(topic.topicCode)}">
                  <div class="pills">
                    <span class="pill accent">${esc(topic.topicCode)}</span>
                    ${progressBadge}
                  </div>
                  <h3 class="topic-card-title">${esc(topic.topicTitle)}</h3>
                  <div class="topic-card-counts">${counts.join('')}</div>
                  <div class="topic-card-footer">
                    <span>Open Topic</span>
                    <span>→</span>
                  </div>
                </button>
              `;
            })
            .join('');

          return `
            <section class="theme-row">
              <div class="theme-head">
                <h2 class="theme-title">${esc(g.title)}</h2>
                <span class="theme-count">${g.topics.length} ${g.topics.length === 1 ? 'topic' : 'topics'}</span>
              </div>
              <div class="topic-shelf">${cardsHtml}</div>
            </section>
          `;
        })
        .join('');

      root.querySelectorAll('.topic-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-topic');
          if (code) window.location.hash = `topic=${encodeURIComponent(code)}`;
        });
      });
    }

    function renderTopicDetail(topic) {
      const info = getThemeInfo(topic);
      const cards = [];

      topic.lessons.forEach((l) => {
        const conceptPills = (l.concepts || [])
          .slice(0, 4)
          .map((c) => `<span class="pill">${esc(c)}</span>`)
          .join('');
        const links =
          topic.lessons.length > 1
            ? `<div class="linked-banner">Linked in ${esc(topic.topicCode)} unit sequence (${topic.lessons.length} PDFs)</div>`
            : `<div class="linked-banner">Ready to link with future ${esc(topic.topicCode)} lessons</div>`;
        cards.push(`
          <article class="lesson-card">
            <div class="pills">
              <span class="pill accent">${esc(l.topicCode)} · Lesson ${esc(l.lessonNumber)}</span>
              <span class="pill hl">${esc(l.level)}</span>
            </div>
            <h3>${esc(l.title)}</h3>
            <p>${esc(l.goal || '')}</p>
            <div class="meta-row">
              <span>${l.slideCounts.total} slides</span>
              <span>${l.slideCounts.learn} Learn · ${l.slideCounts.check} Check · ${l.slideCounts.solidify} Final</span>
              <span>✨ ${l.generatedSlides} Generated HL</span>
            </div>
            <div class="pills">${conceptPills}</div>
            ${links}
            <a class="launch-btn" href="dist/${esc(l.id)}.html">Open Presentation →</a>
          </article>
        `);
      });

      if (topic.pastPaperTopic) {
        const pt = topic.pastPaperTopic;
        const dc = pt.difficultyCounts || {};
        const tc = pt.typeCounts || {};
        const solvedInTopic = (pt.questions || []).filter((q) => solvedMap[q.id]).length;
        const diffPills = [
          tc.structured ? `<span class="pill">${tc.structured} Paper 2</span>` : '',
          tc.mcq ? `<span class="pill solid">${tc.mcq} Paper 1 (MCQ)</span>` : '',
          dc.easy ? `<span class="pill easy">${dc.easy} Easy</span>` : '',
          dc.medium ? `<span class="pill medium">${dc.medium} Medium</span>` : '',
          dc.hard ? `<span class="pill hard">${dc.hard} Hard</span>` : ''
        ].filter(Boolean).join('');

        const hasBoth = tc.structured > 0 && tc.mcq > 0;
        const actionLinks = hasBoth
          ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
              <a class="launch-btn pp-btn" style="flex:1;margin-top:0;" href="/past-papers/?class=${slug}&topic=${encodeURIComponent(pt.topicCode)}&type=structured">Paper 2 (${tc.structured}) →</a>
              <a class="launch-btn pp-btn" style="flex:1;margin-top:0;" href="/past-papers/?class=${slug}&topic=${encodeURIComponent(pt.topicCode)}&type=mcq">Paper 1 MCQ (${tc.mcq}) →</a>
            </div>`
          : `<a class="launch-btn pp-btn" href="/past-papers/?class=${slug}&topic=${encodeURIComponent(pt.topicCode)}">Practice ${esc(pt.topicCode)} Past Papers →</a>`;

        cards.push(`
          <article class="lesson-card pp-card">
            <div class="pills">
              <span class="pill solid">📝 Past Paper Bank · ${esc(pt.topicCode)}</span>
              <span class="pill hl">${solvedInTopic} / ${pt.questionCount} solved</span>
            </div>
            <h3>${esc(pt.topicTitle)} — Exam Questions</h3>
            <p>Work through questions with revealable steps and markscheme notes.</p>
            <div class="meta-row">
              <span>${pt.questionCount} questions</span>
              <span>${pt.totalMarks} total marks</span>
            </div>
            <div class="pills">${diffPills}</div>
            ${actionLinks}
          </article>
        `);
      }

      const pt = topic.pastPaperTopic;
      const solvedInTopic = pt ? (pt.questions || []).filter((q) => solvedMap[q.id]).length : 0;
      const randTopicBtn = pt && pt.questionCount > 0
        ? `<button type="button" class="btn-action" id="btn-rand-topic">🎲 Random ${esc(topic.topicCode)} Q</button>`
        : '';

      root.innerHTML = `
        <div class="detail-bar">
          <button type="button" class="back-themes-btn" id="btn-back-themes">← All Themes</button>
          ${randTopicBtn}
        </div>
        <div class="detail-header">
          <div>
            <div class="pills" style="margin-bottom:6px;">
              <span class="pill accent">${esc(topic.topicCode)}</span>
              ${topic.lessons.length ? `<span class="pill">${topic.lessons.length} ${topic.lessons.length === 1 ? 'Lesson' : 'Lessons'}</span>` : ''}
              ${pt ? `<span class="pill solid">${pt.questionCount} Past Paper Qs</span>` : ''}
              ${pt ? `<span class="pill hl">${solvedInTopic} / ${pt.questionCount} solved</span>` : ''}
            </div>
            <h2>${esc(topic.topicCode)} — ${esc(topic.topicTitle)}</h2>
            <div class="detail-theme-sub">${esc(info.title)}</div>
          </div>
        </div>
        <div class="lesson-grid">${cards.join('')}</div>
      `;

      document.getElementById('btn-back-themes').addEventListener('click', () => {
        history.pushState(null, '', window.location.pathname + window.location.search);
        renderView();
      });
      const randBtn = document.getElementById('btn-rand-topic');
      if (randBtn) {
        randBtn.addEventListener('click', () => launchRandom({ topic: topic.topicCode }, randBtn));
      }
    }

    function renderView() {
      const code = getHashTopic();
      if (code && topicByCode.has(code)) {
        renderTopicDetail(topicByCode.get(code));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        renderThemeRows();
      }
    }

    window.addEventListener('hashchange', renderView);
    renderView();
  });
})();
