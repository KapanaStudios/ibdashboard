(() => {
  const { bankUrl, esc, launchRandom } = window.SubjectLibrary;
  const I = window.IBIcons;
  const papers = document.getElementById('papers-grid');
  const topicsRoot = document.getElementById('topic-sections');

  const paperLabels = [
    ['paper1', 'Paper 1', 'Non-calculator', 'pencil'],
    ['paper2', 'Paper 2', 'GDC required', 'calculator'],
    ['paper3', 'Paper 3', 'HL investigation', 'layers']
  ];

  const TOPIC_ICONS = {
    1: 'hash',
    2: 'curve',
    3: 'triangle',
    4: 'bar-chart',
    5: 'integral'
  };

  // Conceptual clusters compressing 81 syllabus subtopics into 18 balanced sections
  const CLUSTER_DEFS = [
    // Topic 1 — Number and algebra
    {
      id: 't1-seq',
      topicNum: 1,
      code: '1.2–1.8',
      title: 'Sequences, Series & Finance',
      icon: 'sigma',
      codes: ['SL 1.2', 'SL 1.3', 'SL 1.4', 'SL 1.8']
    },
    {
      id: 't1-exp',
      topicNum: 1,
      code: '1.1–1.16',
      title: 'Exponents, Logs, Algebra & Systems',
      icon: 'exp-log',
      codes: ['SL 1.1', 'SL 1.5', 'SL 1.7', 'AHL 1.11', 'AHL 1.16']
    },
    {
      id: 't1-bin',
      topicNum: 1,
      code: '1.6–1.15',
      title: 'Binomial, Counting & Proof',
      icon: 'proof-tree',
      codes: ['SL 1.6', 'SL 1.9', 'AHL 1.10', 'AHL 1.15']
    },
    {
      id: 't1-cplx',
      topicNum: 1,
      code: '1.12–1.14',
      title: 'Complex Numbers',
      icon: 'argand',
      hlOnly: true,
      codes: ['AHL 1.12', 'AHL 1.13', 'AHL 1.14']
    },
    // Topic 2 — Functions
    {
      id: 't2-found',
      topicNum: 2,
      code: '2.1–2.14',
      title: 'Foundations, Composites & Inverses',
      icon: 'mapping',
      codes: ['SL 2.1', 'SL 2.2', 'SL 2.3', 'SL 2.4', 'SL 2.5', 'AHL 2.14']
    },
    {
      id: 't2-poly',
      topicNum: 2,
      code: '2.6–2.12',
      title: 'Quadratics & Polynomials',
      icon: 'parabola',
      codes: ['SL 2.6', 'SL 2.7', 'AHL 2.12']
    },
    {
      id: 't2-rat',
      topicNum: 2,
      code: '2.8–2.13',
      title: 'Rational, Exponential & Log Functions',
      icon: 'asymptote',
      codes: ['SL 2.8', 'SL 2.9', 'AHL 2.13']
    },
    {
      id: 't2-trans',
      topicNum: 2,
      code: '2.10–2.16',
      title: 'Transformations, Equations & Inequalities',
      icon: 'transform',
      codes: ['SL 2.10', 'SL 2.11', 'AHL 2.15', 'AHL 2.16']
    },
    // Topic 3 — Geometry and trigonometry
    {
      id: 't3-3d',
      topicNum: 3,
      code: '3.1–3.4',
      title: '3D Geometry, Triangles & Radians',
      icon: 'cube-3d',
      codes: ['SL 3.1', 'SL 3.2', 'SL 3.3', 'SL 3.4']
    },
    {
      id: 't3-trig',
      topicNum: 3,
      code: '3.5–3.10',
      title: 'Trig Functions, Identities & Equations',
      icon: 'unit-circle',
      codes: ['SL 3.5', 'SL 3.6', 'SL 3.7', 'SL 3.8', 'AHL 3.9', 'AHL 3.10']
    },
    {
      id: 't3-vec',
      topicNum: 3,
      code: '3.12–3.18',
      title: 'Vectors, Lines & Planes',
      icon: 'vector-3d',
      hlOnly: true,
      codes: ['AHL 3.11', 'AHL 3.12', 'AHL 3.13', 'AHL 3.14', 'AHL 3.15', 'AHL 3.16', 'AHL 3.17', 'AHL 3.18']
    },
    // Topic 4 — Statistics and Probability
    {
      id: 't4-desc',
      topicNum: 4,
      code: '4.1–4.10',
      title: 'Descriptive Stats & Regression',
      icon: 'scatter-reg',
      codes: ['SL 4.1', 'SL 4.2', 'SL 4.3', 'SL 4.4', 'SL 4.10']
    },
    {
      id: 't4-prob',
      topicNum: 4,
      code: '4.5–4.13',
      title: "Probability & Bayes' Theorem",
      icon: 'venn',
      codes: ['SL 4.5', 'SL 4.6', 'SL 4.11', 'AHL 4.13']
    },
    {
      id: 't4-dist',
      topicNum: 4,
      code: '4.7–4.14',
      title: 'Random Variables & Distributions',
      icon: 'bell-curve',
      codes: ['SL 4.7', 'SL 4.8', 'SL 4.9', 'SL 4.12', 'AHL 4.14']
    },
    // Topic 5 — Calculus
    {
      id: 't5-diff',
      topicNum: 5,
      code: '5.1–5.13',
      title: 'Limits & Differentiation Rules',
      icon: 'tangent-slope',
      codes: ['SL 5.1', 'SL 5.2', 'SL 5.3', 'SL 5.6', 'AHL 5.12', 'AHL 5.13']
    },
    {
      id: 't5-app',
      topicNum: 5,
      code: '5.4–5.14',
      title: 'Curve Analysis, Kinematics & Related Rates',
      icon: 'extrema',
      codes: ['SL 5.4', 'SL 5.7', 'SL 5.8', 'SL 5.9', 'AHL 5.14']
    },
    {
      id: 't5-int',
      topicNum: 5,
      code: '5.5–5.17',
      title: 'Integration, Areas & Volumes',
      icon: 'area-curve',
      codes: ['SL 5.5', 'SL 5.10', 'SL 5.11', 'AHL 5.15', 'AHL 5.16', 'AHL 5.17']
    },
    {
      id: 't5-de',
      topicNum: 5,
      code: '5.18–5.19',
      title: 'Differential Equations & Maclaurin Series',
      icon: 'slope-field',
      hlOnly: true,
      codes: ['AHL 5.18', 'AHL 5.19']
    }
  ];

  function parseTopicNum(theme) {
    const m = String(theme || '').match(/Topic\s+(\d+)/i);
    return m ? Number(m[1]) : 99;
  }

  function compareTopicCodes(a, b) {
    const aHL = a.startsWith('AHL') ? 1 : 0;
    const bHL = b.startsWith('AHL') ? 1 : 0;
    if (aHL !== bHL) return aHL - bHL;
    return a.localeCompare(b, undefined, { numeric: true });
  }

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

    // Hydrate Past Exam Papers section header icon & 3-column grid
    const paperTitleEl = document.getElementById('paper-title');
    if (paperTitleEl && I && !paperTitleEl.closest('.theme-head-left')) {
      const head = paperTitleEl.closest('.theme-head');
      if (head) {
        const left = document.createElement('div');
        left.className = 'theme-head-left';
        left.innerHTML = `<span class="theme-icon-chip">${I.svg('file-text')}</span>`;
        left.appendChild(paperTitleEl);
        head.prepend(left);
      }
    }

    papers.dataset.count = '3';
    papers.innerHTML = paperLabels.map(([paper, label, badge, iconName]) => {
      const stats = byPaper.get(paper) || { count: 0, marks: 0, solved: 0 };
      const pct = stats.count ? Math.round((stats.solved / stats.count) * 100) : 0;
      return `
        <article class="topic-card" style="cursor:default;">
          <div class="topic-card-top">
            <span class="topic-code-group">
              ${I ? `<span class="topic-ico">${I.svg(iconName)}</span>` : ''}
              <span class="topic-code-lbl">${esc(badge)}</span>
            </span>
            <span class="topic-progress-lbl">${stats.solved}/${stats.count}</span>
          </div>
          <h3 class="topic-card-title">${esc(label)}</h3>
          <div class="topic-card-counts">${stats.count} questions · ${stats.marks} marks</div>
          <div class="topic-prog-track"><div class="topic-prog-fill" style="width:${pct}%;"></div></div>
          <div class="pp-banner-actions" style="margin-top:4px;">
            <a href="${esc(bankUrl({ paper }))}" class="btn-action primary" style="flex:1;">Practice ${esc(label)} ${I ? I.svg('arrow-right', 'ib-icon-sm') : '→'}</a>
            <button type="button" class="btn-action" data-rand-paper="${paper}" ${stats.count ? '' : 'disabled'}>${I ? I.svg('shuffle', 'ib-icon-sm') : ''} Random</button>
          </div>
        </article>`;
    }).join('');

    papers.querySelectorAll('[data-rand-paper]').forEach((button) => {
      button.addEventListener('click', () => launchRandom({ paper: button.dataset.randPaper }, button));
    });

    // Build structured theme -> clusters model
    const topicMap = new Map();
    const themeTitles = new Map();
    bank.topics.forEach((t) => {
      if (['P1', 'P2', 'P3'].includes(t.topicCode) || t.theme === 'Past Exam Papers') return;
      topicMap.set(t.topicCode, t);
      const num = parseTopicNum(t.theme);
      if (!themeTitles.has(num)) themeTitles.set(num, t.theme || 'Other Topics');
    });

    const assignedCodes = new Set();
    const sectionsMap = new Map();

    function ensureSection(topicNum, fallbackTitle) {
      if (!sectionsMap.has(topicNum)) {
        sectionsMap.set(topicNum, {
          topicNum,
          theme: themeTitles.get(topicNum) || fallbackTitle || 'Other Topics',
          icon: TOPIC_ICONS[topicNum] || 'layers',
          clusters: []
        });
      }
      return sectionsMap.get(topicNum);
    }

    CLUSTER_DEFS.forEach((def) => {
      const items = def.codes
        .filter((code) => topicMap.has(code))
        .map((code) => {
          assignedCodes.add(code);
          const raw = topicMap.get(code);
          const stats = byTopic.get(code) || { count: 0, marks: 0, solved: 0 };
          return { ...raw, stats, isHL: code.startsWith('AHL') };
        })
        .sort((a, b) => compareTopicCodes(a.topicCode, b.topicCode));

      if (!items.length) return;
      const totals = items.reduce(
        (acc, it) => {
          acc.count += it.stats.count;
          acc.marks += it.stats.marks;
          acc.solved += it.stats.solved;
          return acc;
        },
        { count: 0, marks: 0, solved: 0 }
      );
      const sec = ensureSection(def.topicNum, items[0].theme);
      sec.clusters.push({
        id: def.id,
        code: def.code,
        title: def.title,
        icon: def.icon,
        hlOnly: Boolean(def.hlOnly || items.every((i) => i.isHL)),
        items,
        totals
      });
    });

    // Safety fallback for any future unmapped subtopic codes
    const leftoverByNum = new Map();
    topicMap.forEach((t, code) => {
      if (assignedCodes.has(code)) return;
      const num = parseTopicNum(t.theme);
      if (!leftoverByNum.has(num)) leftoverByNum.set(num, []);
      const stats = byTopic.get(code) || { count: 0, marks: 0, solved: 0 };
      leftoverByNum.get(num).push({ ...t, stats, isHL: code.startsWith('AHL') });
    });
    leftoverByNum.forEach((items, num) => {
      items.sort((a, b) => compareTopicCodes(a.topicCode, b.topicCode));
      const totals = items.reduce(
        (acc, it) => {
          acc.count += it.stats.count;
          acc.marks += it.stats.marks;
          acc.solved += it.stats.solved;
          return acc;
        },
        { count: 0, marks: 0, solved: 0 }
      );
      const sec = ensureSection(num, items[0].theme);
      sec.clusters.push({
        id: `t${num}-other`,
        code: items.length === 1 ? items[0].topicCode : `${items.length} topics`,
        title: 'Additional Subtopics',
        icon: TOPIC_ICONS[num] || 'layers',
        hlOnly: items.every((i) => i.isHL),
        items,
        totals
      });
    });

    const sections = Array.from(sectionsMap.values()).sort((a, b) => a.topicNum - b.topicNum);
    if (!sections.length) {
      topicsRoot.innerHTML = '<p style="color:var(--subtle);">No syllabus topic practice is available yet.</p>';
      return;
    }

    // State
    let openClusterId = null;
    let searchQuery = '';

    // Mount persistent toolbar + list container so search input never loses focus
    topicsRoot.innerHTML = `
      <div class="syllabus-toolbar">
        <span class="syllabus-toolbar-title">Syllabus Topics · ${sections.reduce((s, sec) => s + sec.clusters.length, 0)} Sections (${topicMap.size} Subtopics)</span>
        <div class="syllabus-search-wrap">
          <span class="syllabus-search-ico">${I ? I.svg('search', 'ib-icon-sm') : ''}</span>
          <input
            type="text"
            id="math-subtopic-search"
            class="syllabus-search-input"
            placeholder="Filter subtopics (e.g. Bayes, planes, 5.14)…"
            aria-label="Filter syllabus subtopics"
            autocomplete="off"
          />
          <button type="button" class="syllabus-search-clear" id="math-subtopic-clear" aria-label="Clear filter" hidden>
            ${I ? I.svg('x', 'ib-icon-sm') : '×'}
          </button>
        </div>
      </div>
      <div id="math-clusters-mount"></div>
    `;

    const mount = document.getElementById('math-clusters-mount');
    const searchInput = document.getElementById('math-subtopic-search');
    const clearBtn = document.getElementById('math-subtopic-clear');

    function matchesQuery(text, needle) {
      return String(text || '').toLowerCase().includes(needle);
    }

    function renderDrawerHtml(cluster, needle) {
      const codesParam = cluster.items.map((i) => i.topicCode).join(',');
      const practiceAllUrl = bankUrl({ topics: codesParam });
      const rowsHtml = cluster.items
        .map((sub) => {
          const isMatch = Boolean(
            needle && (matchesQuery(sub.topicCode, needle) || matchesQuery(sub.topicTitle, needle))
          );
          return `
            <a href="${esc(bankUrl({ topic: sub.topicCode }))}" class="subtopic-row ${isMatch ? 'is-match' : ''}">
              <span class="subtopic-row-left">
                <span class="subtopic-code">${esc(sub.topicCode)}</span>
                ${sub.isHL ? '<span class="topic-hl-badge" title="Higher Level only">HL</span>' : ''}
                <span class="subtopic-name" title="${esc(sub.topicTitle)}">${esc(sub.topicTitle)}</span>
              </span>
              <span class="subtopic-row-right">
                <span>${sub.stats.solved}/${sub.stats.count}</span>
                <span class="subtopic-row-arrow">${I ? I.svg('arrow-right', 'ib-icon-sm') : '→'}</span>
              </span>
            </a>
          `;
        })
        .join('');

      return `
        <div class="cluster-drawer" data-drawer-for="${esc(cluster.id)}" role="region" aria-label="${esc(cluster.title)} subtopics">
          <div class="cluster-drawer-head">
            <div class="cluster-drawer-title-wrap">
              ${I ? `<span class="theme-icon-chip">${I.svg(cluster.icon)}</span>` : ''}
              <div>
                <h3 class="cluster-drawer-title">${esc(cluster.title)}</h3>
                <div class="cluster-drawer-sub">${cluster.items.length} ${cluster.items.length === 1 ? 'subtopic' : 'subtopics'} · ${cluster.totals.solved}/${cluster.totals.count} solved · ${cluster.totals.marks} marks</div>
              </div>
            </div>
            <div class="cluster-drawer-actions">
              <a href="${esc(practiceAllUrl)}" class="btn-action primary">Practice All (${cluster.totals.count}) ${I ? I.svg('arrow-right', 'ib-icon-sm') : '→'}</a>
              <button type="button" class="btn-action" data-rand-cluster="${esc(codesParam)}" ${cluster.totals.count ? '' : 'disabled'}>${I ? I.svg('shuffle', 'ib-icon-sm') : ''} Random</button>
              ${!needle ? `<button type="button" class="cluster-drawer-close" data-close-drawer aria-label="Close ${esc(cluster.title)}">${I ? I.svg('x', 'ib-icon-sm') : '×'}</button>` : ''}
            </div>
          </div>
          <div class="cluster-subtopic-grid">${rowsHtml}</div>
        </div>
      `;
    }

    function positionDrawersInGrid() {
      // Ensure each inline drawer sits directly below the row containing its active card
      mount.querySelectorAll('.topic-shelf').forEach((shelf) => {
        const drawers = Array.from(shelf.querySelectorAll(':scope > .cluster-drawer'));
        if (!drawers.length) return;
        const cards = Array.from(shelf.querySelectorAll(':scope > .cluster-card'));
        const cols = Math.max(1, getComputedStyle(shelf).gridTemplateColumns.split(' ').filter(Boolean).length);

        // Detach drawers first so card indices are clean
        drawers.forEach((d) => d.remove());
        const byClusterId = new Map(drawers.map((d) => [d.dataset.drawerFor, d]));

        // Insert after the end of each open card's row (reverse order preserves indices)
        const insertions = [];
        cards.forEach((card, idx) => {
          const cid = card.dataset.clusterId;
          if (!byClusterId.has(cid)) return;
          const rowEndIdx = Math.min(cards.length - 1, Math.floor(idx / cols) * cols + cols - 1);
          insertions.push({ afterEl: cards[rowEndIdx], drawer: byClusterId.get(cid) });
        });
        insertions.forEach(({ afterEl, drawer }) => {
          afterEl.insertAdjacentElement('afterend', drawer);
        });
      });
    }

    function renderClusters() {
      const needle = searchQuery.trim().toLowerCase();
      let renderedAny = false;

      const html = sections
        .map((sec) => {
          const visibleClusters = sec.clusters.filter((c) => {
            if (!needle) return true;
            if (matchesQuery(c.title, needle) || matchesQuery(c.code, needle)) return true;
            return c.items.some(
              (sub) => matchesQuery(sub.topicCode, needle) || matchesQuery(sub.topicTitle, needle)
            );
          });

          if (!visibleClusters.length) return '';
          renderedAny = true;

          const secTotals = sec.clusters.reduce(
            (acc, c) => {
              acc.count += c.totals.count;
              acc.solved += c.totals.solved;
              return acc;
            },
            { count: 0, solved: 0 }
          );

          const cardsAndDrawers = visibleClusters
            .map((cluster) => {
              const pct = cluster.totals.count
                ? Math.round((cluster.totals.solved / cluster.totals.count) * 100)
                : 0;
              const isOpen = Boolean(needle) || openClusterId === cluster.id;
              const codesParam = cluster.items.map((i) => i.topicCode).join(',');
              const practiceAllUrl = bankUrl({ topics: codesParam });

              const cardHtml = `
                <article
                  class="topic-card cluster-card ${isOpen ? 'is-open' : ''}"
                  data-cluster-id="${esc(cluster.id)}"
                  tabindex="0"
                  role="button"
                  aria-expanded="${isOpen ? 'true' : 'false'}"
                  aria-label="${esc(cluster.title)}${cluster.hlOnly ? ' (HL only)' : ''}, ${cluster.items.length} subtopics"
                >
                  <div class="topic-card-top">
                    <span class="topic-code-group">
                      ${I ? `<span class="topic-ico">${I.svg(cluster.icon)}</span>` : ''}
                      <span class="topic-code-lbl">${esc(cluster.code)}</span>
                      ${cluster.hlOnly ? '<span class="topic-hl-badge" title="Higher Level only">HL</span>' : ''}
                    </span>
                    <span class="topic-progress-lbl">${cluster.totals.solved}/${cluster.totals.count}</span>
                  </div>
                  <h3 class="topic-card-title">${esc(cluster.title)}</h3>
                  <div class="topic-prog-track"><div class="topic-prog-fill" style="width:${pct}%;"></div></div>
                  <div class="topic-card-footer has-hover-actions">
                    <div class="topic-footer-meta">
                      <span>${cluster.totals.count} Qs · ${cluster.items.length} subtopics</span>
                      <span class="open-link">${isOpen ? 'Hide' : 'Topics'} <span class="cluster-chev">${I ? I.svg('chevron-down', 'ib-icon-sm') : '▾'}</span></span>
                    </div>
                    <div class="topic-hover-actions">
                      <button type="button" class="topic-act-btn act-rand" data-rand-cluster="${esc(codesParam)}" title="Random ${esc(cluster.title)} question" aria-label="Random ${esc(cluster.title)} question">${I ? I.svg('shuffle', 'ib-icon-sm') : '↻'}</button>
                      <a class="topic-act-btn act-paper" href="${esc(practiceAllUrl)}" title="Practice all ${cluster.totals.count} questions">Practice All</a>
                      <button type="button" class="topic-act-btn act-paper" data-expand-cluster="${esc(cluster.id)}" title="Show ${cluster.items.length} subtopics">${cluster.items.length} Topics ▾</button>
                    </div>
                  </div>
                </article>
              `;

              return isOpen ? cardHtml + renderDrawerHtml(cluster, needle) : cardHtml;
            })
            .join('');

          return `
            <section class="theme-row">
              <div class="theme-head">
                <div class="theme-head-left">
                  ${I ? `<span class="theme-icon-chip">${I.svg(sec.icon)}</span>` : '<span class="accent-tick"></span>'}
                  <h2 class="theme-title">${esc(sec.theme)}</h2>
                </div>
                <div style="display:inline-flex;align-items:center;gap:12px;">
                  <span class="theme-count">${secTotals.solved}/${secTotals.count} solved</span>
                  ${sec.theme ? `<a href="${esc(bankUrl({ theme: sec.theme }))}" class="btn-action">Practice All ${I ? I.svg('arrow-right', 'ib-icon-sm') : '→'}</a>` : ''}
                </div>
              </div>
              <div class="topic-shelf" data-count="${visibleClusters.length}">${cardsAndDrawers}</div>
            </section>
          `;
        })
        .join('');

      mount.innerHTML = renderedAny
        ? html
        : `<div class="syllabus-empty">No syllabus subtopics matched “${esc(searchQuery.trim())}”.</div>`;

      positionDrawersInGrid();

      // Wire interactions
      mount.querySelectorAll('.cluster-card').forEach((card) => {
        const toggle = () => {
          if (searchQuery.trim()) return;
          const cid = card.dataset.clusterId;
          openClusterId = openClusterId === cid ? null : cid;
          renderClusters();
        };
        card.addEventListener('click', (e) => {
          if (e.target.closest('a, [data-rand-cluster]')) return;
          toggle();
        });
        card.addEventListener('keydown', (e) => {
          if (e.target !== card) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        });
      });

      mount.querySelectorAll('[data-close-drawer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openClusterId = null;
          renderClusters();
        });
      });

      mount.querySelectorAll('[data-rand-cluster]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          launchRandom({ topics: btn.dataset.randCluster }, btn);
        });
      });
    }

    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      clearBtn.hidden = !searchQuery.length;
      renderClusters();
    });

    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearBtn.hidden = true;
      renderClusters();
      searchInput.focus();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (searchQuery) {
          searchInput.value = '';
          searchQuery = '';
          clearBtn.hidden = true;
          renderClusters();
        } else if (openClusterId) {
          openClusterId = null;
          renderClusters();
        }
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(positionDrawersInGrid, 90);
    });

    renderClusters();
  }).catch(() => {
    papers.textContent = 'Could not load past papers.';
    topicsRoot.textContent = 'Could not load syllabus topics.';
  });
})();
