/**
 * IB Chemistry HL Interactive Lesson Presenter — Core Controller
 */
(function () {
  const M = window.PhysicsMath;
  const D = window.PhysicsDiagrams;
  const I = window.IBIcons || null;

  function icon(name, cls) {
    return I && typeof I.svg === 'function' ? I.svg(name, cls || '') : '';
  }

  const COMMAND_TERMS = {
    State: 'Give a specific name, value or other brief answer without explanation or calculation.',
    Calculate: 'Obtain a numerical answer showing the relevant stages in the working.',
    Determine: 'Obtain the only possible answer, showing working from given data or graphs.',
    'Show that': 'Obtain the required result (possibly using information given) without the formality of proof. Every step must be written down.',
    Explain: 'Give a detailed account including reasons or causes (cause → effect).',
    Discuss: 'Offer a considered and balanced review that includes arguments, factors or hypotheses, supported by evidence.',
    Describe: 'Give a detailed account of what happens or what is observed.',
    Estimate: 'Obtain an approximate value with working shown.',
    Derive: 'Manipulate a mathematical relationship to give a new equation or relationship.',
    Suggest: 'Propose a solution, hypothesis or other possible answer.',
    Predict: 'Give an expected result based on established theory or experimental trends.',
    Deduce: 'Reach a conclusion from the information given.',
    Outline: 'Give a brief account or summary.',
    List: 'Give a sequence of brief answers with no explanation.'
  };

  const PHASE_LABELS = {
    learn: 'LEARN · Content',
    check: 'CHECK · In-Lesson Question',
    solidify: 'SOLIDIFY · Final Question'
  };

  const lesson = window.__LESSON_DATA__;
  if (!lesson || !Array.isArray(lesson.slides)) {
    document.body.innerHTML = '<div style="padding:32px;font-family:sans-serif">No lesson data loaded.</div>';
    return;
  }

  const STORAGE_KEY = `ib-chem-presenter::${lesson.meta.id}`;

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Ignore storage errors inside sandboxed iframes
    }
  }

  const saved = loadProgress();
  const hubTheme = (() => {
    try {
      return localStorage.getItem('ib-hub-theme');
    } catch {
      return null;
    }
  })();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const hasSections = Array.isArray(lesson.sections) && lesson.sections.length > 0;
  const sectionById = new Map((lesson.sections || []).map((sec) => [sec.id, sec]));

  const state = {
    mode: saved.mode || 'student', // 'student' | 'presenter'
    theme: hubTheme || saved.theme || (prefersDark ? 'dark' : 'light'),
    filter: 'all', // 'all' | 'learn' | 'check' | 'solidify'
    activeSlideId: lesson.slides[0].id,
    notesOpen: false,
    bookletOpen: false,
    timerOpen: false,
    progress: {
      ratings: saved.ratings || {},     // { qKey: 'first' | 'second' | 'help' }
      scratchpads: saved.scratchpads || {}, // { qKey: string }
      mcqChoice: saved.mcqChoice || {}, // { qKey: letter }
      mode: saved.mode || 'student',
      theme: hubTheme || saved.theme || (prefersDark ? 'dark' : 'light')
    },
    timer: {
      totalSeconds: 600,
      remainingSeconds: 600,
      running: false,
      intervalId: null
    }
  };

  // ---------- Helpers ----------
  function getFilteredSlides() {
    if (state.filter === 'all') return lesson.slides;
    return lesson.slides.filter((s) => s.phase === state.filter);
  }

  function getActiveSlide() {
    const list = getFilteredSlides();
    const found = list.find((s) => s.id === state.activeSlideId);
    if (found) return found;
    if (list.length > 0) {
      state.activeSlideId = list[0].id;
      return list[0];
    }
    return lesson.slides[0];
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function setTheme(theme) {
    state.theme = theme;
    state.progress.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ib-hub-theme', theme);
    } catch {
      // Ignore storage errors
    }
    const btn = document.getElementById('btn-theme');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? `${icon('sun')} Light` : `${icon('moon')} Dark`;
    }
    saveProgress();
  }

  function jumpToSection(sectionId) {
    const list = getFilteredSlides();
    let target = list.find((s) => s.sectionId === sectionId);
    if (!target && state.filter !== 'all') {
      // Switch back to All so the chosen subsection is always reachable
      state.filter = 'all';
      document.querySelectorAll('.phase-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.filter === 'all');
      });
      target = lesson.slides.find((s) => s.sectionId === sectionId);
    }
    if (target) goToSlide(target.id);
  }

  function stepSection(delta) {
    if (!hasSections) return;
    const active = getActiveSlide();
    const curIdx = lesson.sections.findIndex((sec) => sec.id === active.sectionId);
    const nextIdx = (curIdx < 0 ? 0 : curIdx) + delta;
    if (nextIdx >= 0 && nextIdx < lesson.sections.length) {
      jumpToSection(lesson.sections[nextIdx].id);
    }
  }

  function setMode(mode) {
    state.mode = mode;
    state.progress.mode = mode;
    document.body.classList.remove('mode-student', 'mode-presenter');
    document.body.classList.add(`mode-${mode}`);
    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    if (mode === 'presenter') {
      state.notesOpen = true;
    } else {
      state.notesOpen = false;
    }
    updateNotesDrawer();
    renderCurrentSlide();
    saveProgress();
  }

  // ---------- Build Static Shell ----------
  function buildShell() {
    const learnCount = lesson.slides.filter((s) => s.phase === 'learn').length;
    const checkCount = lesson.slides.filter((s) => s.phase === 'check').length;
    const solidCount = lesson.slides.filter((s) => s.phase === 'solidify').length;

    const inHubClass = window.location.pathname.split('/').filter(Boolean).length >= 3;
    const backLinkHtml = window.location.protocol.startsWith('http')
      ? `${inHubClass ? `<a href="/" class="icon-btn" style="text-decoration:none" title="All Classes Homepage">${icon('hub')} Hub</a>` : ''}<a href="../" class="icon-btn" style="text-decoration:none" title="Back to Class Lesson Library">${icon('arrow-left')} Library</a>`
      : '';

    const sectionBarHtml = hasSections
      ? `
        <div class="section-nav-bar" aria-label="Subsection Navigation">
          <div class="section-nav-left">
            <span class="section-jump-label">Subsection</span>
            <select id="section-jump-select" class="section-jump-select" aria-label="Jump to subsection">
              ${lesson.sections
                .map(
                  (sec) =>
                    `<option value="${M.escapeHtml(sec.id)}">${sec.number ? `${sec.number}. ` : ''}${M.escapeHtml(sec.title)}${sec.level ? ` [${M.escapeHtml(sec.level)}]` : ''}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="section-nav-arrows">
            <button type="button" class="section-crumb-btn" id="btn-prev-section">${icon('chevron-left', 'ib-icon-sm')} Prev Section</button>
            <button type="button" class="section-crumb-btn" id="btn-next-section">Next Section ${icon('chevron-right', 'ib-icon-sm')}</button>
          </div>
        </div>
      `
      : '';

    document.getElementById('app').innerHTML = `
      <div class="app-shell">
        <header class="topbar">
          <div class="topbar-left">
            ${backLinkHtml}
            <span class="topic-pill">${M.escapeHtml(lesson.meta.topicCode)}${lesson.meta.lessonNumber ? ` · L${lesson.meta.lessonNumber}` : ''}</span>
            <span class="lesson-brand-title" title="${M.escapeHtml(lesson.meta.title)}">${M.escapeHtml(lesson.meta.title)}</span>
          </div>

          <nav class="topbar-center" aria-label="Lesson Phase Filter">
            <button type="button" class="phase-tab active" data-filter="all">All (${lesson.slides.length})</button>
            <button type="button" class="phase-tab" data-filter="learn"><span class="phase-dot learn"></span>Learn (${learnCount})</button>
            <button type="button" class="phase-tab" data-filter="check"><span class="phase-dot check"></span>Check (${checkCount})</button>
            <button type="button" class="phase-tab" data-filter="solidify"><span class="phase-dot solidify"></span>Final (${solidCount})</button>
          </nav>

          <div class="topbar-right">
            <div class="mode-switch" role="group" aria-label="View Mode">
              <button type="button" class="mode-btn" data-mode="student">Student</button>
              <button type="button" class="mode-btn" data-mode="presenter">Presenter</button>
            </div>
            <button type="button" class="icon-btn" id="btn-booklet" title="IB Chemistry Data Booklet (D)">${icon('book')} Booklet</button>
            <button type="button" class="icon-btn" id="btn-timer" title="Countdown Timer (T)">${icon('sliders')} Timer</button>
            <button type="button" class="icon-btn" id="btn-notes" title="Teacher Script & Pacing (N)">${icon('file-text')} Notes</button>
            <button type="button" class="icon-btn" id="btn-print" title="Print / Save as PDF">${icon('layers')} Print</button>
            <button type="button" class="icon-btn" id="btn-theme" title="Toggle Dark/Light Theme">${icon('moon')} Dark</button>
          </div>
        </header>

        ${sectionBarHtml}

        <div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>

        <div class="workspace">
          <aside class="slide-rail">
            <div class="rail-header">
              <span>Lesson Flow</span>
              <span id="rail-phase-tag">ALL</span>
            </div>
            <div class="rail-list" id="rail-list"></div>
            <div class="rail-footer">
              <span>Self-Check Progress</span>
              <strong id="mastery-summary">0 rated</strong>
            </div>
          </aside>

          <main class="stage-wrap">
            <div class="stage-scroll" id="stage-scroll">
              <article class="slide-card" id="slide-card"></article>
            </div>

            <section class="notes-drawer" id="notes-drawer" aria-label="Teacher Speaker Notes"></section>

            <footer class="bottombar">
              <button type="button" class="btn" id="btn-prev">← Previous</button>
              <span class="slide-counter" id="slide-counter">Slide 1 / ${lesson.slides.length}</span>
              <div style="display:flex;gap:8px;align-items:center;">
                <button type="button" class="btn presenter-only" id="btn-step-next" style="display:none">Space: Reveal Next Step</button>
                <button type="button" class="btn btn-primary" id="btn-next">Next →</button>
              </div>
            </footer>
          </main>
        </div>
      </div>

      <!-- Data Booklet Drawer -->
      <aside class="side-drawer" id="drawer-booklet" aria-label="IB Data Booklet Quick Reference">
        <div class="drawer-head">
          <h3>${icon('book')} IB Chemistry Data Booklet (${M.escapeHtml(lesson.meta.topicCode)})</h3>
          <button type="button" class="btn" data-close-drawer="booklet">${icon('x')}</button>
        </div>
        <div id="booklet-body"></div>
      </aside>

      <!-- Countdown Timer Drawer -->
      <aside class="side-drawer" id="drawer-timer" aria-label="Countdown Timer">
        <div class="drawer-head">
          <h3>${icon('sliders')} Exam / Class Timer</h3>
          <button type="button" class="btn" data-close-drawer="timer">${icon('x')}</button>
        </div>
        <div class="timer-display" id="timer-display">10:00</div>
        <div class="action-row" style="justify-content:center;margin-bottom:12px;">
          <button type="button" class="btn btn-primary" id="timer-start">Start</button>
          <button type="button" class="btn" id="timer-pause">Pause</button>
          <button type="button" class="btn" id="timer-reset">Reset</button>
        </div>
        <div class="action-row" style="justify-content:center;">
          <button type="button" class="preset-chip" data-set-min="3">3 min</button>
          <button type="button" class="preset-chip" data-set-min="5">5 min</button>
          <button type="button" class="preset-chip" data-set-min="10">10 min (HL P2)</button>
          <button type="button" class="preset-chip" data-set-min="12">12 min (Ex 4)</button>
        </div>
      </aside>
    `;

    // Populate Data Booklet
    const bookletBody = document.getElementById('booklet-body');
    bookletBody.innerHTML = (lesson.dataBooklet || [])
      .map(
        (item) => `
        <div class="db-row">
          <div class="db-cat">${M.escapeHtml(item.category)}</div>
          <div class="db-label">${M.escapeHtml(item.label)}</div>
          <div class="db-formula">${M.formatRichText(item.formula)}</div>
          ${item.notes ? `<div class="db-note">${M.formatRichText(item.notes)}</div>` : ''}
        </div>
      `
      )
      .join('');

    bindShellEvents();
  }

  // ---------- Render Rail ----------
  function renderRail() {
    const list = getFilteredSlides();
    const active = getActiveSlide();
    const rail = document.getElementById('rail-list');
    document.getElementById('rail-phase-tag').textContent = state.filter.toUpperCase();

    if (hasSections) {
      let runningIdx = 0;
      rail.innerHTML = lesson.sections
        .map((sec) => {
          const secSlides = list.filter((s) => s.sectionId === sec.id);
          if (!secSlides.length) return '';
          const isActiveSec = active.sectionId === sec.id;
          const levelCls = sec.level === 'HL' ? 'hl' : '';
          const slidesHtml = secSlides
            .map((s) => {
              runningIdx++;
              const isActive = s.id === active.id;
              const srcTag = s.source === 'generated-hl' ? 'HL' : 'Deck';
              return `
                <button type="button" class="rail-item ${isActive ? 'active' : ''}" data-slide-id="${s.id}">
                  <span class="rail-num ${s.phase}">${runningIdx}</span>
                  <span class="rail-meta">
                    <span class="rail-title">${M.escapeHtml(s.title)}</span>
                    <span class="rail-sub">${s.phase.toUpperCase()} · ${srcTag}</span>
                  </span>
                </button>
              `;
            })
            .join('');
          return `
            <div class="rail-section-group ${isActiveSec ? 'active-section' : 'collapsed'}" data-section-group="${M.escapeHtml(sec.id)}">
              <button type="button" class="rail-section-head" data-jump-section="${M.escapeHtml(sec.id)}" title="${M.escapeHtml(sec.title)}">
                <span class="rail-section-head-left">
                  <span class="rail-section-num">${sec.number ? `${sec.number}.` : '•'}</span>
                  <span class="rail-section-name">${M.escapeHtml(sec.title)}</span>
                </span>
                ${sec.level ? `<span class="rail-section-level ${levelCls}">${M.escapeHtml(sec.level)}</span>` : ''}
              </button>
              <div class="rail-section-slides">${slidesHtml}</div>
            </div>
          `;
        })
        .join('');

      rail.querySelectorAll('[data-jump-section]').forEach((btn) => {
        btn.addEventListener('click', () => {
          jumpToSection(btn.dataset.jumpSection);
        });
      });
    } else {
      rail.innerHTML = list
        .map((s, idx) => {
          const isActive = s.id === active.id;
          const srcTag = s.source === 'generated-hl' ? 'HL' : 'PDF';
          return `
            <button type="button" class="rail-item ${isActive ? 'active' : ''}" data-slide-id="${s.id}">
              <span class="rail-num ${s.phase}">${idx + 1}</span>
              <span class="rail-meta">
                <span class="rail-title">${M.escapeHtml(s.title)}</span>
                <span class="rail-sub">${s.phase.toUpperCase()} · ${srcTag}</span>
              </span>
            </button>
          `;
        })
        .join('');
    }

    rail.querySelectorAll('.rail-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToSlide(btn.dataset.slideId);
      });
    });

    updateMasterySummary();
  }

  function updateMasterySummary() {
    const ratings = state.progress.ratings || {};
    const vals = Object.values(ratings);
    const first = vals.filter((v) => v === 'first').length;
    const total = vals.length;
    const el = document.getElementById('mastery-summary');
    if (el) {
      el.textContent = total ? `${first}★★★ / ${total} rated` : '0 rated';
    }
  }

  // ---------- Slide Content Builders ----------
  function renderTableHtml(table) {
    if (!table || !table.headers) return '';
    const head = table.headers.map((h) => `<th>${M.formatRichText(h)}</th>`).join('');
    const rows = (table.rows || [])
      .map((r) => `<tr>${r.map((c) => `<td>${M.formatRichText(c)}</td>`).join('')}</tr>`)
      .join('');
    return `<table class="rules-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  function renderCommandPill(cmd) {
    if (!cmd) return '';
    const def = COMMAND_TERMS[cmd] || 'IB Chemistry command term.';
    return `<span class="cmd-pill" title="${M.escapeHtml(def)}">${M.escapeHtml(cmd)}</span>`;
  }

  function renderHeroSlide(slide) {
    const c = slide.content || {};
    const criteria = (lesson.learningGoals.successCriteria || [])
      .map((item) => `<li>${M.formatRichText(item)}</li>`)
      .join('');
    const concepts = (lesson.topicGraph.concepts || [])
      .map((tag) => `<span class="badge badge-pdf">${M.escapeHtml(tag)}</span>`)
      .join('');
    const prereqs = (lesson.topicGraph.prerequisites || [])
      .map((tag) => `<span class="badge badge-learn">${M.escapeHtml(tag)}</span>`)
      .join('');

    const unitMapHtml = hasSections
      ? `
        <div class="block-section">
          <div class="block-heading">Jump Directly to Any Subsection</div>
          <div class="unit-map-grid">
            ${lesson.sections
              .filter((sec) => sec.number > 0)
              .map((sec) => {
                const count = lesson.slides.filter((s) => s.sectionId === sec.id).length;
                const levelCls = sec.level === 'HL' ? 'hl' : '';
                return `
                  <button type="button" class="unit-map-card" data-jump-section="${M.escapeHtml(sec.id)}">
                    <div class="unit-map-top">
                      <span class="unit-map-num">Section ${sec.number}</span>
                      ${sec.level ? `<span class="rail-section-level ${levelCls}">${M.escapeHtml(sec.level)}</span>` : ''}
                    </div>
                    <div class="unit-map-title">${M.escapeHtml(sec.title)}</div>
                    <div class="unit-map-meta">${count} ${count === 1 ? 'slide' : 'slides'}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

    return `
      ${c.teacherIntro ? `<div class="teacher-voice"><div class="teacher-voice-label">Overview</div>${M.formatRichText(c.teacherIntro)}</div>` : ''}
      ${unitMapHtml}
      <div class="goals-grid">
        <div class="goal-card">
          <h4>Lesson Goal</h4>
          <p style="margin:0">${M.formatRichText(lesson.learningGoals.goal)}</p>
        </div>
        <div class="goal-card">
          <h4>You Will Know You Have It When</h4>
          <ul class="key-points" style="font-size:14px">${criteria}</ul>
        </div>
      </div>
      <div class="block-section" style="display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;">
        <div><div style="font-size:11px;font-weight:700;color:var(--text-subtle);margin-bottom:5px;">CONCEPTS COVERED</div><div class="badge-group">${concepts}</div></div>
        <div><div style="font-size:11px;font-weight:700;color:var(--text-subtle);margin-bottom:5px;">LINKS FROM EARLIER LESSONS</div><div class="badge-group">${prereqs}</div></div>
      </div>
    `;
  }

  function renderConceptSlide(slide) {
    const c = slide.content || {};
    let html = '';

    if (c.teacherExplanation) {
      html += `<div class="teacher-voice"><div class="teacher-voice-label">Teacher Explanation</div>${M.formatRichText(c.teacherExplanation)}</div>`;
    }

    if (c.equations && c.equations.length) {
      html += c.equations
        .map(
          (eq) => `
          <div class="block-section">
            ${eq.label ? `<div style="font-size:12.5px;font-weight:700;color:var(--text-subtle);margin-bottom:4px;">${M.escapeHtml(eq.label)}</div>` : ''}
            ${M.renderBlock(eq.latex)}
            ${eq.caption ? `<div style="font-size:13px;color:var(--text-muted);text-align:center;">${M.formatRichText(eq.caption)}</div>` : ''}
          </div>
        `
        )
        .join('');
    }

    if (c.diagram) {
      html += `<div class="diagram-mount" data-diagram-slot="main"></div>`;
    }

    if (c.keyPoints && c.keyPoints.length) {
      html += `
        <div class="block-section">
          <div class="block-heading">Key Ideas to Lock In</div>
          <ul class="key-points">${c.keyPoints.map((pt) => `<li>${M.formatRichText(pt)}</li>`).join('')}</ul>
        </div>
      `;
    }

    if (c.glossary && c.glossary.length) {
      html += `
        <div class="block-section">
          <div class="block-heading">Words & Rules for This Section</div>
          <table class="rules-table">
            <tbody>
              ${c.glossary
                .map(
                  (g) => `
                <tr>
                  <td class="rules-term">${M.escapeHtml(g.term)}</td>
                  <td>
                    <div>${M.formatRichText(g.definition)}</div>
                    ${g.example ? `<div style="font-size:13px;color:var(--text-subtle);margin-top:4px;"><em>Example:</em> ${M.formatRichText(g.example)}</div>` : ''}
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (c.table) {
      html += renderTableHtml(c.table);
    }

    if (c.callouts && c.callouts.length) {
      html += c.callouts
        .map((box) => {
          const isMem = box.kind === 'memorize';
          return `
            <div class="callout-box ${M.escapeHtml(box.kind || 'tip')}">
              <div class="callout-title">
                ${isMem ? `<span class="memorize-pill">Must Memorize</span> ${icon('pin', 'ib-icon-sm')}` : ''}
                <span>${M.escapeHtml(box.title)}</span>
              </div>
              <div>${M.formatRichText(box.body)}</div>
            </div>
          `;
        })
        .join('');
    }

    return html;
  }

  function renderWorkedExampleSlide(slide) {
    const c = slide.content || {};
    const steps = c.steps || [];
    const initialShown = state.mode === 'presenter' ? 0 : 1;

    return `
      ${c.teacherExplanation ? `<div class="teacher-voice"><div class="teacher-voice-label">How a Teacher Approaches This</div>${M.formatRichText(c.teacherExplanation)}</div>` : ''}
      ${c.table ? renderTableHtml(c.table) : ''}
      ${c.diagram ? `<div class="diagram-mount" data-diagram-slot="main"></div>` : ''}
      <div class="stepper-box" data-stepper data-revealed="${initialShown}" data-total="${steps.length}">
        <div class="stepper-prompt">
          <div style="font-size:11px;font-weight:800;letter-spacing:0.05em;color:var(--learn);text-transform:uppercase;margin-bottom:4px;">Worked Example Problem</div>
          ${M.formatRichText(c.problem)}
        </div>
        <div class="stepper-controls">
          <span style="font-size:12.5px;color:var(--text-muted);" data-stepper-status>Showing ${initialShown} of ${steps.length} steps</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-primary" data-step-action="next">Reveal Next Step</button>
            <button type="button" class="btn" data-step-action="all">Reveal All</button>
            <button type="button" class="btn" data-step-action="reset">Hide Steps</button>
          </div>
        </div>
        <div class="stepper-steps">
          ${steps
            .map(
              (st, idx) => `
            <div class="step-row ${idx < initialShown ? '' : 'hidden-step'}" data-step-idx="${idx}">
              <div class="step-badge">Step ${idx + 1}: ${M.escapeHtml(st.label)}</div>
              ${st.explanation ? `<div style="margin-bottom:6px;">${M.formatRichText(st.explanation)}</div>` : ''}
              ${st.math ? M.renderBlock(st.math) : ''}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
      ${c.takeaway ? `<div class="callout-box tip"><div class="callout-title">Key Takeaway</div>${M.formatRichText(c.takeaway)}</div>` : ''}
    `;
  }

  function renderQuestionPart(slideId, q, idx) {
    const qKey = `${slideId}::${q.id || idx}`;
    const savedPad = (state.progress.scratchpads && state.progress.scratchpads[qKey]) || '';
    const savedRate = (state.progress.ratings && state.progress.ratings[qKey]) || '';
    const savedMcq = (state.progress.mcqChoice && state.progress.mcqChoice[qKey]) || '';

    let bodyHtml = '';

    if (q.starterLine) {
      bodyHtml += `
        <div class="callout-box" style="margin:8px 0;">
          <div class="callout-title" style="color:var(--learn)">Printed Starter Line</div>
          ${M.formatRichText(q.starterLine)}
        </div>
      `;
    }

    if (q.options && q.options.length) {
      bodyHtml += `
        <div class="mcq-list" data-mcq-key="${qKey}" data-correct="${M.escapeHtml(q.correctOption || '')}">
          ${q.options
            .map((opt) => {
              let cls = '';
              if (savedMcq && savedMcq === opt.letter) {
                cls = opt.letter === q.correctOption ? 'correct' : 'wrong';
              } else if (savedMcq && opt.letter === q.correctOption) {
                cls = 'correct';
              }
              return `
                <button type="button" class="mcq-option ${cls}" data-letter="${M.escapeHtml(opt.letter)}">
                  <span class="opt-letter">${M.escapeHtml(opt.letter)}</span>
                  <span>${M.formatRichText(opt.text)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
        <div class="mcq-feedback" data-mcq-feedback="${qKey}" style="font-size:13.5px;margin:6px 0;font-weight:600;">
          ${savedMcq ? (savedMcq === q.correctOption ? 'Correct!' : `You chose ${savedMcq} — correct answer is ${q.correctOption}.`) : ''}
        </div>
      `;
    } else {
      bodyHtml += `
        <textarea class="student-scratchpad student-only" data-pad-key="${qKey}" placeholder="Write your working or key bullet points here before revealing the solution...">${M.escapeHtml(savedPad)}</textarea>
      `;
    }

    const markschemeBullets = (q.markscheme || [])
      .map((pt) => `<li>${M.formatRichText(pt)}</li>`)
      .join('');

    const hasMarkscheme = (q.markscheme && q.markscheme.length) || q.losesMark || q.commonTrap;

    bodyHtml += `
      <div class="action-row">
        ${q.howToAnswer ? `<button type="button" class="btn" data-toggle-panel="hint-${qKey}">${icon('book', 'ib-icon-sm')} Hint</button>` : ''}
        <button type="button" class="btn btn-primary" data-toggle-panel="sol-${qKey}">${icon('check', 'ib-icon-sm')} Reveal Worked Answer</button>
        ${hasMarkscheme ? `<button type="button" class="btn btn-accent" data-toggle-panel="ms-${qKey}">${icon('file-text', 'ib-icon-sm')} IB Markscheme & Traps</button>` : ''}
      </div>

      ${
        q.howToAnswer
          ? `<div class="reveal-panel hint-panel" id="hint-${qKey}">
              <div class="callout-title" style="color:var(--check)">How to Answer</div>
              <div>${M.formatRichText(q.howToAnswer)}</div>
            </div>`
          : ''
      }

      <div class="reveal-panel solution-panel" id="sol-${qKey}">
        <div class="callout-title" style="color:var(--hl)">Worked Answer</div>
        <div>${M.formatRichText(q.workedAnswer || '')}</div>
      </div>

      ${
        hasMarkscheme
          ? `<div class="reveal-panel markscheme-panel" id="ms-${qKey}">
              ${
                markschemeBullets
                  ? `<div class="callout-title" style="color:var(--solidify)">What Earns the Marks</div>
                     <ul class="ms-list">${markschemeBullets}</ul>`
                  : ''
              }
              <div class="trap-grid">
                ${
                  q.losesMark
                    ? `<div class="callout-box warn" style="margin:0">
                        <div class="callout-title">An Answer That Loses a Mark</div>
                        <div style="font-size:13.5px">${M.formatRichText(q.losesMark)}</div>
                      </div>`
                    : ''
                }
                ${
                  q.commonTrap
                    ? `<div class="callout-box trap" style="margin:0">
                        <div class="callout-title">Most Likely Wrong Answer / Trap</div>
                        <div style="font-size:13.5px">${M.formatRichText(q.commonTrap)}</div>
                      </div>`
                    : ''
                }
              </div>
            </div>`
          : ''
      }

      <div class="self-rate-bar student-only" data-rate-key="${qKey}">
        <span class="self-rate-label">Track yourself:</span>
        <button type="button" class="rate-btn ${savedRate === 'first' ? 'selected-first' : ''}" data-rate="first">First try ★★★</button>
        <button type="button" class="rate-btn ${savedRate === 'second' ? 'selected-second' : ''}" data-rate="second">Second try ★★</button>
        <button type="button" class="rate-btn ${savedRate === 'help' ? 'selected-help' : ''}" data-rate="help">Ask for help</button>
      </div>
    `;

    return `
      <div class="question-item">
        <div class="q-header">
          <div class="q-prompt-wrap">
            ${q.part ? `<span class="q-part-label">${M.escapeHtml(q.part)}</span>` : ''}
            ${renderCommandPill(q.commandTerm)}
            <span>${M.formatRichText(q.prompt)}</span>
          </div>
          ${q.marks ? `<span class="marks-badge">[${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}]</span>` : ''}
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function renderQuestionSlide(slide) {
    const c = slide.content || {};
    let html = '';

    if (c.teacherPrompt) {
      html += `<div class="teacher-voice"><div class="teacher-voice-label">Teacher Framing</div>${M.formatRichText(c.teacherPrompt)}</div>`;
    }

    if (c.context || c.table) {
      html += `
        <div class="context-box">
          ${c.examPaper ? `<div style="font-size:11.5px;font-weight:700;color:var(--solidify);margin-bottom:6px;">${M.escapeHtml(c.examPaper)}</div>` : ''}
          ${c.context ? `<div>${M.formatRichText(c.context)}</div>` : ''}
          ${c.table ? renderTableHtml(c.table) : ''}
        </div>
      `;
    }

    if (c.diagram) {
      html += `<div class="diagram-mount" data-diagram-slot="main"></div>`;
    }

    const questions = c.questions || [];
    html += questions.map((q, idx) => renderQuestionPart(slide.id, q, idx)).join('');

    if (c.extensionBox) {
      html += `
        <div class="callout-box tip">
          <div class="callout-title">${M.escapeHtml(c.extensionBox.title)}</div>
          <div>${M.formatRichText(c.extensionBox.body)}</div>
        </div>
      `;
    }

    return html;
  }

  function renderSynthesisTableSlide(slide) {
    const c = slide.content || {};
    const cols = c.columns || [];
    const modelRow = c.modelRow || [];

    return `
      ${c.teacherPrompt ? `<div class="teacher-voice"><div class="teacher-voice-label">Big-Picture Synthesis</div>${M.formatRichText(c.teacherPrompt)}</div>` : ''}
      <table class="rules-table">
        <thead>
          <tr>${cols.map((col) => `<th>${M.escapeHtml(col)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          <tr class="student-only">
            ${cols
              .map(
                (col, i) => `
              <td>
                <textarea class="synth-input" data-pad-key="${slide.id}::col-${i}" placeholder="Your notes for '${M.escapeHtml(col)}'...">${M.escapeHtml((state.progress.scratchpads && state.progress.scratchpads[`${slide.id}::col-${i}`]) || '')}</textarea>
              </td>`
              )
              .join('')}
          </tr>
        </tbody>
      </table>

      <div class="action-row">
        <button type="button" class="btn btn-primary" data-toggle-panel="synth-model-${slide.id}">✓ ${M.escapeHtml(c.modelButtonLabel || `Reveal Model ${lesson.meta.topicCode} Row`)}</button>
      </div>

      <div class="reveal-panel solution-panel" id="synth-model-${slide.id}">
        <div class="callout-title" style="color:var(--hl)">${M.escapeHtml(c.modelTitle || `Model Row — ${lesson.meta.topicCode} ${lesson.meta.topicTitle}`)}</div>
        <table class="rules-table" style="margin-top:8px;">
          <thead><tr>${cols.map((col) => `<th>${M.escapeHtml(col)}</th>`).join('')}</tr></thead>
          <tbody><tr>${modelRow.map((cell) => `<td>${M.formatRichText(cell)}</td>`).join('')}</tr></tbody>
        </table>
        ${
          c.commonTrap
            ? `<div class="callout-box trap" style="margin-top:10px;"><div class="callout-title">Common Mistake</div>${M.formatRichText(c.commonTrap)}</div>`
            : ''
        }
      </div>

      ${c.diagram ? `<div class="diagram-mount" data-diagram-slot="main"></div>` : ''}

      ${
        c.bonusBoxes && c.bonusBoxes.length
          ? `<div class="block-section">
              <div class="block-heading">${M.escapeHtml(c.bonusHeading || `High-Yield ${lesson.meta.topicCode} Exam Reminders`)}</div>
              <div class="trap-grid">
                ${c.bonusBoxes
                  .map(
                    (b) => `
                  <div class="callout-box ${M.escapeHtml(b.kind || 'tip')}" style="margin:0">
                    <div class="callout-title">${M.escapeHtml(b.title)}</div>
                    <div style="font-size:13.5px">${M.formatRichText(b.body)}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    `;
  }

  // ---------- Main Slide Render ----------
  function renderCurrentSlide() {
    const list = getFilteredSlides();
    const slide = getActiveSlide();
    const idx = list.findIndex((s) => s.id === slide.id);
    const card = document.getElementById('slide-card');

    card.className = `slide-card phase-${slide.phase}`;

    const sourceBadge =
      slide.source === 'generated-hl'
        ? `<span class="badge badge-hl">${M.escapeHtml(slide.sourceLabel || 'IB HL')}</span>`
        : `<span class="badge badge-pdf">${M.escapeHtml(slide.sourceLabel || 'From Deck')}</span>`;

    const secObj = slide.sectionId ? sectionById.get(slide.sectionId) : null;
    const sectionBadge = secObj
      ? `<span class="badge badge-learn">${secObj.number ? `Section ${secObj.number} · ` : ''}${M.escapeHtml(secObj.title)}${secObj.level ? ` (${M.escapeHtml(secObj.level)})` : ''}</span>`
      : '';

    const timerBadge = slide.timerMinutes
      ? `<button type="button" class="badge badge-timer" id="slide-timer-trigger" data-minutes="${slide.timerMinutes}">Timed: ${slide.timerMinutes} min — Start</button>`
      : '';

    let inner = '';
    if (slide.slideType === 'hero') inner = renderHeroSlide(slide);
    else if (slide.slideType === 'concept' || slide.slideType === 'summary') inner = renderConceptSlide(slide);
    else if (slide.slideType === 'worked-example') inner = renderWorkedExampleSlide(slide);
    else if (slide.slideType === 'synthesis-table') inner = renderSynthesisTableSlide(slide);
    else inner = renderQuestionSlide(slide);

    card.innerHTML = `
      <div class="slide-badges">
        <div class="badge-group">
          <span class="badge badge-${slide.phase}">${PHASE_LABELS[slide.phase]}</span>
          ${sectionBadge}
          ${sourceBadge}
        </div>
        <div class="badge-group">${timerBadge}</div>
      </div>
      <h1 class="slide-title">${M.escapeHtml(slide.title)}</h1>
      ${slide.subtitle ? `<p class="slide-subtitle">${M.formatRichText(slide.subtitle)}</p>` : ''}
      ${inner}
    `;

    // Mount diagram if present
    if (slide.content && slide.content.diagram) {
      const slot = card.querySelector('[data-diagram-slot="main"]');
      if (slot) D.mount(slot, slide.content.diagram);
    }

    // Bind interactive slide widgets
    bindSlideInteractions(card);

    // Update counter, progress bar, prev/next buttons
    document.getElementById('slide-counter').textContent = `Slide ${idx + 1} / ${list.length}`;
    document.getElementById('progress-fill').style.width = `${((idx + 1) / list.length) * 100}%`;
    document.getElementById('btn-prev').disabled = idx <= 0;
    document.getElementById('btn-next').disabled = idx >= list.length - 1;

    // Show presenter step button if slide has a stepper
    const stepBtn = document.getElementById('btn-step-next');
    if (stepBtn) {
      const hasStepper = !!card.querySelector('[data-stepper]');
      stepBtn.style.display = hasStepper ? 'inline-flex' : 'none';
    }

    // Update subsection selector & prev/next section buttons
    if (hasSections) {
      const sel = document.getElementById('section-jump-select');
      if (sel && slide.sectionId) sel.value = slide.sectionId;
      const secIdx = lesson.sections.findIndex((sec) => sec.id === slide.sectionId);
      const prevSecBtn = document.getElementById('btn-prev-section');
      const nextSecBtn = document.getElementById('btn-next-section');
      if (prevSecBtn) prevSecBtn.disabled = secIdx <= 0;
      if (nextSecBtn) nextSecBtn.disabled = secIdx < 0 || secIdx >= lesson.sections.length - 1;
    }

    // Update Teacher Notes Drawer
    updateNotesDrawer();

    // Update Rail active state
    renderRail();

    // Reset stage scroll
    const scroll = document.getElementById('stage-scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function updateNotesDrawer() {
    const drawer = document.getElementById('notes-drawer');
    const btn = document.getElementById('btn-notes');
    const slide = getActiveSlide();
    drawer.classList.toggle('open', state.notesOpen);
    if (btn) btn.classList.toggle('active', state.notesOpen);

    const script = slide.teacherScript || {};
    const points = (script.talkingPoints || [])
      .map((p) => `<li>${M.formatRichText(p)}</li>`)
      .join('');

    drawer.innerHTML = `
      <div class="notes-grid">
        <div>
          <div class="notes-heading">Teacher Talking Points & Pacing</div>
          <ul class="notes-list">${points || '<li>Walk students through the key reasoning on this slide before revealing the final step.</li>'}</ul>
        </div>
        <div>
          ${
            script.differentiation
              ? `<div style="margin-bottom:10px;"><div class="notes-heading" style="color:var(--hl)">Differentiation</div><div style="font-size:13px">${M.formatRichText(script.differentiation)}</div></div>`
              : ''
          }
          ${
            script.misconceptionAlert
              ? `<div><div class="notes-heading" style="color:var(--danger)">Watch Out For</div><div style="font-size:13px">${M.formatRichText(script.misconceptionAlert)}</div></div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function bindSlideInteractions(card) {
    // Hero unit map subsection jump cards
    card.querySelectorAll('[data-jump-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToSection(btn.dataset.jumpSection);
      });
    });

    // Toggle reveal panels
    card.querySelectorAll('[data-toggle-panel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(btn.dataset.togglePanel);
        if (panel) panel.classList.toggle('open');
      });
    });

    // Stepper controls
    const stepper = card.querySelector('[data-stepper]');
    if (stepper) {
      const statusEl = stepper.querySelector('[data-stepper-status]');
      const rows = Array.from(stepper.querySelectorAll('.step-row'));
      const total = rows.length;

      function syncStepper(revealed, highlightIdx) {
        stepper.dataset.revealed = String(revealed);
        rows.forEach((row, i) => {
          row.classList.toggle('hidden-step', i >= revealed);
          row.classList.toggle('newly-revealed', i === highlightIdx);
        });
        if (statusEl) statusEl.textContent = `Showing ${revealed} of ${total} steps`;
      }

      stepper.querySelectorAll('[data-step-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cur = Number(stepper.dataset.revealed || 0);
          if (btn.dataset.stepAction === 'next' && cur < total) {
            syncStepper(cur + 1, cur);
          } else if (btn.dataset.stepAction === 'all') {
            syncStepper(total, -1);
          } else if (btn.dataset.stepAction === 'reset') {
            syncStepper(0, -1);
          }
        });
      });
    }

    // MCQ options
    card.querySelectorAll('.mcq-list').forEach((listEl) => {
      const qKey = listEl.dataset.mcqKey;
      const correct = listEl.dataset.correct;
      const feedback = card.querySelector(`[data-mcq-feedback="${qKey}"]`);
      listEl.querySelectorAll('.mcq-option').forEach((optBtn) => {
        optBtn.addEventListener('click', () => {
          const chosen = optBtn.dataset.letter;
          state.progress.mcqChoice[qKey] = chosen;
          saveProgress();
          listEl.querySelectorAll('.mcq-option').forEach((b) => {
            b.classList.remove('correct', 'wrong');
            if (b.dataset.letter === correct) b.classList.add('correct');
            else if (b.dataset.letter === chosen && chosen !== correct) b.classList.add('wrong');
          });
          if (feedback) {
            feedback.textContent =
              chosen === correct
                ? 'Correct! Click "Reveal Worked Answer" to review the derivation.'
                : `Not quite (you picked ${chosen}; correct is ${correct}). Open the worked answer to see why.`;
          }
        });
      });
    });

    // Scratchpad persistence
    card.querySelectorAll('[data-pad-key]').forEach((ta) => {
      ta.addEventListener('input', () => {
        state.progress.scratchpads[ta.dataset.padKey] = ta.value;
        saveProgress();
      });
    });

    // Self-check rating
    card.querySelectorAll('.self-rate-bar').forEach((bar) => {
      const qKey = bar.dataset.rateKey;
      bar.querySelectorAll('.rate-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.rate;
          state.progress.ratings[qKey] = val;
          saveProgress();
          bar.querySelectorAll('.rate-btn').forEach((b) => {
            b.classList.remove('selected-first', 'selected-second', 'selected-help');
          });
          btn.classList.add(`selected-${val}`);
          updateMasterySummary();
        });
      });
    });

    // Slide timer badge trigger
    const timerBtn = card.querySelector('#slide-timer-trigger');
    if (timerBtn) {
      timerBtn.addEventListener('click', () => {
        const mins = Number(timerBtn.dataset.minutes || 10);
        setTimerMinutes(mins);
        openDrawer('timer', true);
        startTimer();
      });
    }
  }

  // ---------- Navigation ----------
  function goToSlide(id) {
    state.activeSlideId = id;
    renderCurrentSlide();
  }

  function stepSlide(delta) {
    const list = getFilteredSlides();
    const curIdx = list.findIndex((s) => s.id === state.activeSlideId);
    const nextIdx = curIdx + delta;
    if (nextIdx >= 0 && nextIdx < list.length) {
      goToSlide(list[nextIdx].id);
    }
  }

  function advanceSpacebar() {
    const card = document.getElementById('slide-card');
    const stepper = card && card.querySelector('[data-stepper]');
    if (stepper) {
      const cur = Number(stepper.dataset.revealed || 0);
      const total = Number(stepper.dataset.total || 0);
      if (cur < total) {
        const nextBtn = stepper.querySelector('[data-step-action="next"]');
        if (nextBtn) nextBtn.click();
        return;
      }
    }
    stepSlide(1);
  }

  // ---------- Drawers & Timer ----------
  function openDrawer(which, forceOpen) {
    const booklet = document.getElementById('drawer-booklet');
    const timer = document.getElementById('drawer-timer');
    if (which === 'booklet') {
      state.bookletOpen = forceOpen !== undefined ? forceOpen : !state.bookletOpen;
      if (state.bookletOpen) state.timerOpen = false;
    } else if (which === 'timer') {
      state.timerOpen = forceOpen !== undefined ? forceOpen : !state.timerOpen;
      if (state.timerOpen) state.bookletOpen = false;
    }
    booklet.classList.toggle('open', state.bookletOpen);
    timer.classList.toggle('open', state.timerOpen);
    document.getElementById('btn-booklet').classList.toggle('active', state.bookletOpen);
    document.getElementById('btn-timer').classList.toggle('active', state.timerOpen);
  }

  function updateTimerDisplay() {
    const el = document.getElementById('timer-display');
    if (!el) return;
    el.textContent = formatTime(state.timer.remainingSeconds);
    el.classList.toggle('urgent', state.timer.remainingSeconds <= 60 && state.timer.remainingSeconds > 0);
  }

  function setTimerMinutes(mins) {
    pauseTimer();
    state.timer.totalSeconds = mins * 60;
    state.timer.remainingSeconds = mins * 60;
    updateTimerDisplay();
  }

  function startTimer() {
    if (state.timer.running) return;
    if (state.timer.remainingSeconds <= 0) {
      state.timer.remainingSeconds = state.timer.totalSeconds;
    }
    state.timer.running = true;
    state.timer.intervalId = setInterval(() => {
      state.timer.remainingSeconds--;
      updateTimerDisplay();
      if (state.timer.remainingSeconds <= 0) {
        pauseTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    state.timer.running = false;
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
  }

  // ---------- Shell Event Wiring ----------
  function bindShellEvents() {
    document.querySelectorAll('.phase-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.filter = tab.dataset.filter;
        document.querySelectorAll('.phase-tab').forEach((t) => t.classList.toggle('active', t === tab));
        renderCurrentSlide();
      });
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    document.getElementById('btn-prev').addEventListener('click', () => stepSlide(-1));
    document.getElementById('btn-next').addEventListener('click', () => stepSlide(1));
    if (hasSections) {
      const sel = document.getElementById('section-jump-select');
      if (sel) sel.addEventListener('change', () => jumpToSection(sel.value));
      const prevSec = document.getElementById('btn-prev-section');
      const nextSec = document.getElementById('btn-next-section');
      if (prevSec) prevSec.addEventListener('click', () => stepSection(-1));
      if (nextSec) nextSec.addEventListener('click', () => stepSection(1));
    }
    document.getElementById('btn-step-next').addEventListener('click', advanceSpacebar);
    document.getElementById('btn-booklet').addEventListener('click', () => openDrawer('booklet'));
    document.getElementById('btn-timer').addEventListener('click', () => openDrawer('timer'));
    document.getElementById('btn-notes').addEventListener('click', () => {
      state.notesOpen = !state.notesOpen;
      updateNotesDrawer();
    });
    document.getElementById('btn-print').addEventListener('click', () => window.print());
    document.getElementById('btn-theme').addEventListener('click', () => {
      setTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.closeDrawer, false));
    });

    document.getElementById('timer-start').addEventListener('click', startTimer);
    document.getElementById('timer-pause').addEventListener('click', pauseTimer);
    document.getElementById('timer-reset').addEventListener('click', () => {
      pauseTimer();
      state.timer.remainingSeconds = state.timer.totalSeconds;
      updateTimerDisplay();
    });
    document.querySelectorAll('[data-set-min]').forEach((b) => {
      b.addEventListener('click', () => setTimerMinutes(Number(b.dataset.setMin)));
    });

    // Keyboard shortcuts (ignored when typing inside textarea/input)
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSlide(-1);
      } else if (e.key === ' ') {
        e.preventDefault();
        advanceSpacebar();
      } else if (e.key.toLowerCase() === 'p') {
        setMode(state.mode === 'student' ? 'presenter' : 'student');
      } else if (e.key.toLowerCase() === 'd') {
        openDrawer('booklet');
      } else if (e.key.toLowerCase() === 't') {
        openDrawer('timer');
      } else if (e.key.toLowerCase() === 'n') {
        state.notesOpen = !state.notesOpen;
        updateNotesDrawer();
      }
    });
  }

  // ---------- Init ----------
  buildShell();
  setTheme(state.theme);
  setMode(state.mode);
  updateTimerDisplay();
})();
