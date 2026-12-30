(() => {
  const { bankUrl, esc, launchRandom } = window.SubjectLibrary;
  const I = window.IBIcons;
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
      root.innerHTML = '<p style="color:var(--subtle);">No lessons or past papers added yet.</p>';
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

      const structuredBtnLabel = slug === 'physics' ? 'P2 / P1B' : 'P2';

      root.innerHTML = sortedGroups
        .map((g) => {
          const cardsHtml = g.topics
            .map((topic) => {
              const pt = topic.pastPaperTopic;
              const qCount = pt ? pt.questionCount || 0 : 0;
              const tc = (pt && pt.typeCounts) || {};
              const mcqCount = tc.mcq || 0;
              const structCount = tc.structured || 0;
              const solvedInTopic = pt ? (pt.questions || []).filter((q) => solvedMap[q.id]).length : 0;
              const pct = qCount ? Math.round((solvedInTopic / qCount) * 100) : 0;
              const baseTopicUrl = bankUrl({ topic: topic.topicCode });
              const mcqUrl = bankUrl({ topic: topic.topicCode, type: 'mcq' });
              const structUrl = bankUrl({ topic: topic.topicCode, type: 'structured' });

              const actionBtns = [];
              if (qCount > 0) {
                actionBtns.push(
                  `<button type="button" class="topic-act-btn act-rand" data-rand-topic="${esc(topic.topicCode)}" title="Random ${esc(topic.topicCode)} question" aria-label="Random ${esc(topic.topicCode)} question">${I ? I.svg('shuffle', 'ib-icon-sm') : '↻'}</button>`
                );
              }
              if (mcqCount > 0) {
                actionBtns.push(
                  `<a class="topic-act-btn act-paper" href="${esc(mcqUrl)}" title="Paper 1A MCQ (${mcqCount})">P1A</a>`
                );
              }
              if (structCount > 0) {
                actionBtns.push(
                  `<a class="topic-act-btn act-paper" href="${esc(structUrl)}" title="${esc(structuredBtnLabel)} (${structCount})">${esc(structuredBtnLabel)}</a>`
                );
              }

              const hasHoverActions = actionBtns.length > 0;
              const countText = qCount > 0
                ? `${qCount} ${qCount === 1 ? 'question' : 'questions'}`
                : 'No questions yet';

              return `
                <article class="topic-card" data-topic-url="${esc(baseTopicUrl)}" tabindex="0" role="link" aria-label="${esc(topic.topicCode)} ${esc(topic.topicTitle)}">
                  <div class="topic-card-top">
                    <span class="topic-code-lbl">${esc(topic.topicCode)}</span>
                    ${qCount > 0 ? `<span class="topic-progress-lbl">${solvedInTopic}/${qCount}</span>` : ''}
                  </div>
                  <h3 class="topic-card-title">${esc(topic.topicTitle)}</h3>
                  ${qCount > 0 ? `<div class="topic-prog-track"><div class="topic-prog-fill" style="width:${pct}%;"></div></div>` : ''}
                  <div class="topic-card-footer ${hasHoverActions ? 'has-hover-actions' : ''}">
                    <div class="topic-footer-meta">
                      <span>${esc(countText)}</span>
                      <span class="open-link">Open ${I ? I.svg('arrow-right', 'ib-icon-sm') : '→'}</span>
                    </div>
                    ${hasHoverActions ? `<div class="topic-hover-actions">${actionBtns.join('')}</div>` : ''}
                  </div>
                </article>
              `;
            })
            .join('');

          return `
            <section class="theme-row">
              <div class="theme-head">
                <div class="theme-head-left">
                  <span class="accent-tick"></span>
                  <h2 class="theme-title">${esc(g.title)}</h2>
                </div>
                <span class="theme-count">${g.topics.length} ${g.topics.length === 1 ? 'topic' : 'topics'}</span>
              </div>
              <div class="topic-shelf" data-count="${g.topics.length}">${cardsHtml}</div>
            </section>
          `;
        })
        .join('');

      root.querySelectorAll('.topic-card[data-topic-url]').forEach((card) => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.topic-act-btn')) return;
          const url = card.getAttribute('data-topic-url');
          if (url) window.location.assign(url);
        });
        card.addEventListener('keydown', (e) => {
          if (e.target !== card) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const url = card.getAttribute('data-topic-url');
            if (url) window.location.assign(url);
          }
        });
      });

      root.querySelectorAll('[data-rand-topic]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          launchRandom({ topic: btn.dataset.randTopic }, btn);
        });
      });
    }

    function renderView() {
      const code = getHashTopic();
      if (code && topicByCode.has(code)) {
        window.location.replace(bankUrl({ topic: code }));
        return;
      }
      renderThemeRows();
    }

    window.addEventListener('hashchange', renderView);
    renderView();
  });
})();
