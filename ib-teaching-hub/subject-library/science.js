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

  const THEME_ICONS = {
    physics: {
      A: 'trajectory',
      B: 'thermometer',
      C: 'wave',
      D: 'magnet',
      E: 'physics'
    },
    chemistry: {
      S1: 'physics',
      S2: 'hexagon',
      S3: 'grid',
      R1: 'flame',
      R2: 'gauge',
      R3: 'zap',
      TOOLS: 'ruler'
    }
  };

  const PHYSICS_TOPIC_ICONS = {
    'A.1': 'trajectory',
    'A.2': 'force-vectors',
    'A.3': 'zap',
    'A.4': 'rotation',
    'A.5': 'lightcone',
    'B.1': 'thermometer',
    'B.2': 'globe-rays',
    'B.3': 'piston',
    'B.4': 'pv-cycle',
    'B.5': 'circuit',
    'C.1': 'pendulum',
    'C.2': 'wave',
    'C.3': 'diffraction',
    'C.4': 'standing-wave',
    'C.5': 'doppler',
    'D.1': 'orbit',
    'D.2': 'dipole',
    'D.3': 'lorentz',
    'D.4': 'coil',
    'E.1': 'bohr-atom',
    'E.2': 'photon',
    'E.3': 'decay-curve',
    'E.4': 'fission',
    'E.5': 'star-fusion'
  };

  // IB Physics (2025) HL-only topics
  const PHYSICS_HL_ONLY = new Set(['A.4', 'A.5', 'B.4', 'D.4', 'E.2']);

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
    if (slug === 'chemistry' && (code.startsWith('T') || rawTheme.toLowerCase().includes('tools'))) {
      return { key: 'TOOLS', order: themeOrder.length, title: rawTheme || 'Tools for Chemistry' };
    }
    return { key: rawTheme || 'OTHER', order: themeOrder.length + 1, title: rawTheme || 'Other Topics' };
  }

  function cleanChemTopicTitle(rawTitle) {
    const full = String(rawTitle || '').trim();
    const legacyMatch = full.match(/\s*\((Topic\s+[\d/]+)\s+Past\s+Papers\)\s*$/i);
    if (!legacyMatch) return { title: full, legacyRef: '' };
    return {
      title: full.slice(0, legacyMatch.index).trim(),
      legacyRef: legacyMatch[1]
    };
  }

  function splitChemThemeHeading(rawTitle) {
    const m = String(rawTitle || '').match(/^((?:Structure|Reactivity)\s*\d)\s*:\s*(.+)$/i);
    if (m) return { prefix: m[1], subtitle: m[2].trim() };
    return { prefix: '', subtitle: String(rawTitle || '').trim() };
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

    function getTopicStats(topic) {
      const pt = topic.pastPaperTopic;
      const qCount = pt ? pt.questionCount || 0 : 0;
      const tc = (pt && pt.typeCounts) || {};
      const mcqCount = tc.mcq || 0;
      const structCount = tc.structured || 0;
      const solvedInTopic = pt ? (pt.questions || []).filter((q) => solvedMap[q.id]).length : 0;
      const pct = qCount ? Math.round((solvedInTopic / qCount) * 100) : 0;
      return { qCount, mcqCount, structCount, solvedInTopic, pct };
    }

    function wireInteractiveCards() {
      root.querySelectorAll('[data-topic-url]').forEach((card) => {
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

    function renderChemistrySplit(sortedGroups) {
      const structureGroups = sortedGroups.filter((g) => /^S[123]$/.test(g.key));
      const reactivityGroups = sortedGroups.filter((g) => /^R[123]$/.test(g.key));
      const extraGroups = sortedGroups.filter((g) => !/^[SR][123]$/.test(g.key));

      function renderChemRow(topic, themeKey) {
        const { qCount, mcqCount, structCount, solvedInTopic, pct } = getTopicStats(topic);
        const { title, legacyRef } = cleanChemTopicTitle(topic.topicTitle);
        const baseTopicUrl = bankUrl({ topic: topic.topicCode });
        const mcqUrl = bankUrl({ topic: topic.topicCode, type: 'mcq' });
        const structUrl = bankUrl({ topic: topic.topicCode, type: 'structured' });
        const iconName = (THEME_ICONS.chemistry && THEME_ICONS.chemistry[themeKey]) || 'layers';

        const actions = [];
        if (qCount > 0) {
          actions.push(
            `<button type="button" class="topic-act-btn act-rand" data-rand-topic="${esc(topic.topicCode)}" title="Random ${esc(topic.topicCode)} question" aria-label="Random ${esc(topic.topicCode)} question">${I ? I.svg('shuffle', 'ib-icon-sm') : '↻'}</button>`
          );
        }
        if (mcqCount > 0) {
          actions.push(
            `<a class="topic-act-btn act-paper" href="${esc(mcqUrl)}" title="Paper 1A MCQ (${mcqCount})">P1A</a>`
          );
        }
        if (structCount > 0) {
          actions.push(
            `<a class="topic-act-btn act-paper" href="${esc(structUrl)}" title="Paper 2 (${structCount})">P2</a>`
          );
        }

        const metaParts = [qCount > 0 ? `${solvedInTopic}/${qCount} solved` : 'No questions yet'];
        if (legacyRef) metaParts.push(legacyRef);

        return `
          <div class="chem-topic-row" data-topic-url="${esc(baseTopicUrl)}" tabindex="0" role="link" aria-label="${esc(topic.topicCode)} ${esc(title)}">
            <div class="chem-row-main">
              <div class="chem-row-top">
                ${I ? `<span class="chem-row-ico">${I.svg(iconName, 'ib-icon-sm')}</span>` : ''}
                <span class="chem-row-code">${esc(topic.topicCode)}</span>
                <h3 class="chem-row-title" title="${esc(title)}">${esc(title)}</h3>
              </div>
              <div class="chem-row-bottom">
                ${qCount > 0 ? `<div class="chem-row-prog"><div class="topic-prog-fill" style="width:${pct}%;"></div></div>` : ''}
                <span class="chem-row-meta">${esc(metaParts.join(' · '))}</span>
              </div>
            </div>
            ${actions.length ? `<div class="chem-row-actions">${actions.join('')}</div>` : ''}
          </div>
        `;
      }

      function renderChemPillar(pillarName, pillarIcon, pillarGroups) {
        const totals = pillarGroups.reduce(
          (acc, g) => {
            g.topics.forEach((t) => {
              const s = getTopicStats(t);
              acc.qs += s.qCount;
              acc.solved += s.solvedInTopic;
              acc.topics += 1;
            });
            return acc;
          },
          { qs: 0, solved: 0, topics: 0 }
        );

        const groupsHtml = pillarGroups
          .map((g) => {
            const iconName = (THEME_ICONS.chemistry && THEME_ICONS.chemistry[g.key]) || 'layers';
            const { prefix, subtitle } = splitChemThemeHeading(g.title);
            const gTotals = g.topics.reduce(
              (acc, t) => {
                const s = getTopicStats(t);
                acc.qs += s.qCount;
                acc.solved += s.solvedInTopic;
                return acc;
              },
              { qs: 0, solved: 0 }
            );
            return `
              <div class="chem-theme-group">
                <div class="chem-theme-subhead">
                  <div class="chem-theme-subhead-left">
                    ${I ? `<span class="chem-theme-ico">${I.svg(iconName, 'ib-icon-sm')}</span>` : ''}
                    <span class="chem-theme-label" title="${esc(g.title)}">${prefix ? `<span class="chem-theme-code-prefix">${esc(prefix)}</span>` : ''}${esc(subtitle)}</span>
                  </div>
                  <span class="chem-theme-stats">${gTotals.solved}/${gTotals.qs}</span>
                </div>
                ${g.topics.map((t) => renderChemRow(t, g.key)).join('')}
              </div>
            `;
          })
          .join('');

        return `
          <section class="chem-pillar" aria-label="${esc(pillarName)}">
            <div class="chem-pillar-head">
              <div class="chem-pillar-title-wrap">
                ${I ? `<span class="theme-icon-chip">${I.svg(pillarIcon)}</span>` : ''}
                <h2 class="chem-pillar-title">${esc(pillarName)}</h2>
              </div>
              <span class="chem-pillar-meta">${totals.solved}/${totals.qs} solved · ${totals.topics} topics</span>
            </div>
            ${groupsHtml}
          </section>
        `;
      }

      const toolsHtml = extraGroups
        .map((g) => {
          const iconName = (THEME_ICONS.chemistry && THEME_ICONS.chemistry[g.key]) || 'ruler';
          const gTotals = g.topics.reduce(
            (acc, t) => {
              const s = getTopicStats(t);
              acc.qs += s.qCount;
              acc.solved += s.solvedInTopic;
              return acc;
            },
            { qs: 0, solved: 0 }
          );
          return `
            <section class="chem-tools-strip" aria-label="${esc(g.title)}">
              <div class="chem-pillar-head">
                <div class="chem-pillar-title-wrap">
                  ${I ? `<span class="theme-icon-chip">${I.svg(iconName)}</span>` : ''}
                  <h2 class="chem-pillar-title">${esc(g.title)}</h2>
                </div>
                <span class="chem-pillar-meta">${gTotals.solved}/${gTotals.qs} solved</span>
              </div>
              ${g.topics.map((t) => renderChemRow(t, g.key)).join('')}
            </section>
          `;
        })
        .join('');

      root.innerHTML = `
        <div class="chem-pillars">
          ${renderChemPillar('Structure', 'hexagon', structureGroups)}
          ${renderChemPillar('Reactivity', 'flame', reactivityGroups)}
        </div>
        ${toolsHtml}
      `;
      wireInteractiveCards();
    }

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

      if (slug === 'chemistry') {
        renderChemistrySplit(sortedGroups);
        return;
      }

      const structuredBtnLabel = slug === 'physics' ? 'P2 / P1B' : 'P2';
      const themeIconMap = THEME_ICONS[slug] || {};

      root.innerHTML = sortedGroups
        .map((g) => {
          const themeIcon = themeIconMap[g.key] || 'layers';
          let themeQs = 0;
          let themeSolved = 0;

          const cardsHtml = g.topics
            .map((topic) => {
              const { qCount, mcqCount, structCount, solvedInTopic, pct } = getTopicStats(topic);
              themeQs += qCount;
              themeSolved += solvedInTopic;
              const baseTopicUrl = bankUrl({ topic: topic.topicCode });
              const mcqUrl = bankUrl({ topic: topic.topicCode, type: 'mcq' });
              const structUrl = bankUrl({ topic: topic.topicCode, type: 'structured' });

              const topicIcon = slug === 'physics' ? PHYSICS_TOPIC_ICONS[topic.topicCode] || themeIcon : themeIcon;
              const isHlOnly = slug === 'physics' && PHYSICS_HL_ONLY.has(topic.topicCode);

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
                <article class="topic-card" data-topic-url="${esc(baseTopicUrl)}" tabindex="0" role="link" aria-label="${esc(topic.topicCode)} ${esc(topic.topicTitle)}${isHlOnly ? ' (HL only)' : ''}">
                  <div class="topic-card-top">
                    <span class="topic-code-group">
                      ${I ? `<span class="topic-ico">${I.svg(topicIcon)}</span>` : ''}
                      <span class="topic-code-lbl">${esc(topic.topicCode)}</span>
                      ${isHlOnly ? '<span class="topic-hl-badge" title="Higher Level only">HL</span>' : ''}
                    </span>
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

          const themeMeta = themeQs > 0
            ? `${themeSolved}/${themeQs} solved · ${g.topics.length} ${g.topics.length === 1 ? 'topic' : 'topics'}`
            : `${g.topics.length} ${g.topics.length === 1 ? 'topic' : 'topics'}`;

          return `
            <section class="theme-row">
              <div class="theme-head">
                <div class="theme-head-left">
                  ${I ? `<span class="theme-icon-chip">${I.svg(themeIcon)}</span>` : '<span class="accent-tick"></span>'}
                  <h2 class="theme-title">${esc(g.title)}</h2>
                </div>
                <span class="theme-count">${esc(themeMeta)}</span>
              </div>
              <div class="topic-shelf" data-count="${g.topics.length}">${cardsHtml}</div>
            </section>
          `;
        })
        .join('');

      wireInteractiveCards();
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
