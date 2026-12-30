/* IB Teaching Hub — First-Time & Editable Study Setup Wizard
 * Smooth entrance + FLIP class-to-topic morph animations, collapsed structured
 * topic accordions, Chemistry Structure|Reactivity split, and Advanced section.
 */
window.IBSetupWizard = (() => {
  const I = window.IBIcons;
  const S = window.IBSettings;
  const Sub = window.IBSubjects;

  function subjectAttrs(slug, color) {
    return Sub ? Sub.attrs(slug, color) : `data-subject="${esc(slug)}"`;
  }

  const MIX_OPTIONS = [
    { value: 20, label: 'Balanced', sub: '80% Struct · 20% MCQ' },
    { value: 50, label: 'Equal Mix', sub: '50% Struct · 50% MCQ' },
    { value: 0, label: 'Structured', sub: 'Paper 2 / 3 only' },
    { value: 100, label: 'MCQ Only', sub: 'Paper 1A only' }
  ];

  let state = null;

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function topicIconName(slug, topicName) {
    const t = String(topicName || '').toLowerCase();
    if (slug === 'physics') {
      if (t.startsWith('theme a')) return 'trajectory';
      if (t.startsWith('theme b')) return 'thermometer';
      if (t.startsWith('theme c')) return 'wave';
      if (t.startsWith('theme d')) return 'magnet';
      if (t.startsWith('theme e')) return 'physics';
    }
    if (slug === 'chemistry') {
      if (t.startsWith('structure 1')) return 'physics';
      if (t.startsWith('structure 2')) return 'hexagon';
      if (t.startsWith('structure 3')) return 'grid';
      if (t.startsWith('reactivity 1')) return 'flame';
      if (t.startsWith('reactivity 2')) return 'gauge';
      if (t.startsWith('reactivity 3')) return 'zap';
      if (t.includes('tools')) return 'ruler';
    }
    if (slug === 'math-aa-hl') {
      if (t.startsWith('topic 1')) return 'hash';
      if (t.startsWith('topic 2')) return 'curve';
      if (t.startsWith('topic 3')) return 'triangle';
      if (t.startsWith('topic 4')) return 'bar-chart';
      if (t.startsWith('topic 5')) return 'integral';
      if (t.includes('past exam')) return 'file-text';
    }
    if (slug === 'math-ai') {
      return t.includes('hl') ? 'math-ai' : 'bar-chart';
    }
    if (slug === 'computer-science') {
      return 'computer-science';
    }
    return 'layers';
  }

  function ensureBackdrop() {
    let backdrop = document.getElementById('ib-setup-backdrop');
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.id = 'ib-setup-backdrop';
    backdrop.className = 'ib-setup-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `<div class="ib-setup-modal" id="ib-setup-modal" role="dialog" aria-modal="true" aria-labelledby="ib-setup-title"></div>`;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop && state && !state.firstRun) {
        close();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        if (state && state.firstRun) {
          skipSetup();
        } else {
          close();
        }
      }
    });

    return backdrop;
  }

  function getSelectedThemesFor(slug) {
    const allThemes = (state.classThemes[slug] || []).map((t) => t.theme);
    const saved = state.dailyThemes[slug];
    if (!saved || !saved.length) return new Set(allThemes);
    const valid = saved.filter((t) => allThemes.includes(t));
    return new Set(valid.length ? valid : allThemes);
  }

  function setSelectedThemesFor(slug, nextSet) {
    const allThemes = (state.classThemes[slug] || []).map((t) => t.theme);
    if (!allThemes.length || nextSet.size === 0 || nextSet.size >= allThemes.length) {
      delete state.dailyThemes[slug];
    } else {
      state.dailyThemes[slug] = allThemes.filter((t) => nextSet.has(t));
    }
  }

  function syncDailyWithEnrolled() {
    const nextDaily = new Set();
    for (const slug of state.enrolled) {
      if (!state.touchedDaily.has(slug) || state.daily.has(slug)) {
        nextDaily.add(slug);
      }
    }
    state.daily = nextDaily;
  }

  function captureMorphRects() {
    const modal = document.getElementById('ib-setup-modal');
    if (!modal) return {};
    const rects = {};
    modal.querySelectorAll('[data-morph-slug]').forEach((el) => {
      const slug = el.dataset.morphSlug;
      if (slug) rects[slug] = el.getBoundingClientRect();
    });
    return rects;
  }

  function runFlipMorph(prevRects) {
    if (!prevRects || !Object.keys(prevRects).length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const modal = document.getElementById('ib-setup-modal');
    if (!modal) return;
    const targets = Array.from(modal.querySelectorAll('[data-morph-slug]'));
    let staggerIdx = 0;

    targets.forEach((el) => {
      const prev = prevRects[el.dataset.morphSlug];
      if (!prev) return;
      const next = el.getBoundingClientRect();
      if (!next.width || !next.height) return;

      // Translate-only FLIP (no scaleX/scaleY distortion so text never squishes)
      const dx = Math.max(-180, Math.min(180, prev.left - next.left));
      const dy = Math.max(-220, Math.min(220, prev.top - next.top));
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      const delay = Math.min(staggerIdx * 24, 96);
      staggerIdx += 1;
      el.style.transition = 'none';
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      el.style.opacity = '0.35';

      requestAnimationFrame(() => {
        el.getBoundingClientRect();
        el.style.transition = `transform 340ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 240ms ease-out ${delay}ms`;
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.opacity = '1';
        const cleanup = () => {
          el.style.transition = '';
          el.style.transform = '';
          el.style.opacity = '';
        };
        el.addEventListener('transitionend', cleanup, { once: true });
        setTimeout(cleanup, 460 + delay);
      });
    });
  }

  function goToStep(nextStep) {
    if (!state || nextStep === state.step) return;
    if (nextStep > 1 && state.enrolled.size === 0) return;
    const prevStep = state.step;
    const shouldMorph = (prevStep === 1 && nextStep === 2) || (prevStep === 2 && nextStep === 1);
    const prevRects = shouldMorph ? captureMorphRects() : null;
    state.didIntroAnim = true;
    state.step = nextStep;
    state.transitionDir = nextStep > prevStep ? 'forward' : 'back';
    render({ animateBody: !shouldMorph });
    if (shouldMorph && prevRects) {
      runFlipMorph(prevRects);
    }
  }

  async function savePreferences(payload) {
    const res = await fetch('/api/progress/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, date: state.todayIso })
    });
    if (!res.ok) throw new Error('Failed to save preferences');
    return res.json();
  }

  async function skipSetup() {
    if (!state || state.saving) return;
    state.saving = true;
    try {
      const updated = await savePreferences({ setupCompleted: true });
      const cb = state.onSave;
      const wasFirst = state.firstRun;
      close();
      if (typeof cb === 'function') cb(updated, { fromFirstRun: wasFirst, skipped: true });
    } catch (err) {
      console.error(err);
      state.saving = false;
    }
  }

  async function finishSetup() {
    if (!state || state.saving) return;
    const allSlugs = state.classes.map((c) => c.slug);
    const enrolledArr = allSlugs.filter((s) => state.enrolled.has(s));
    if (!enrolledArr.length) return;

    const dailyArr = enrolledArr.filter((s) => state.daily.has(s));
    const cleanedThemes = {};
    for (const slug of enrolledArr) {
      const allThemes = (state.classThemes[slug] || []).map((t) => t.theme);
      const chosen = state.dailyThemes[slug];
      if (Array.isArray(chosen) && chosen.length > 0 && chosen.length < allThemes.length) {
        cleanedThemes[slug] = chosen;
      }
    }

    state.saving = true;
    render();
    try {
      const updated = await savePreferences({
        setupCompleted: true,
        enrolledClasses: enrolledArr.length === allSlugs.length ? null : enrolledArr,
        dailyClasses: dailyArr,
        dailyThemes: cleanedThemes,
        dailyMcqPercent: state.mcqPercent
      });
      const cb = state.onSave;
      const wasFirst = state.firstRun;
      close();
      if (typeof cb === 'function') cb(updated, { fromFirstRun: wasFirst, skipped: false });
    } catch (err) {
      console.error(err);
      state.saving = false;
      render();
    }
  }

  function renderStep1Body() {
    const allSelected = state.enrolled.size === state.classes.length;
    const cardsHtml = state.classes
      .map((cls, idx) => {
        const selected = state.enrolled.has(cls.slug);
        const qCount = cls.pastPaperCount || 0;
        const topicCount = (state.classThemes[cls.slug] || []).length;
        const meta = topicCount > 1 ? `${qCount} qs · ${topicCount} topics` : `${qCount} qs`;
        return `
          <button
            type="button"
            class="ib-setup-cls-card ${selected ? 'selected' : ''}"
            ${subjectAttrs(cls.slug, cls.color)}
            data-toggle-cls="${esc(cls.slug)}"
            data-morph-slug="${esc(cls.slug)}"
            style="--stagger:${idx};"
            aria-pressed="${selected ? 'true' : 'false'}"
          >
            <span class="ib-setup-cls-left">
              ${I.subject(cls.slug, 'sm')}
              <span class="ib-setup-cls-info">
                <span class="ib-setup-cls-name">${esc(cls.name)}</span>
                <span class="ib-setup-cls-meta">${esc(meta)}</span>
              </span>
            </span>
            <span class="ib-setup-check" aria-hidden="true">
              ${selected ? I.svg('check', 'ib-icon-sm') : ''}
            </span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="ib-setup-section-bar">
        <span class="ib-settings-label">Subjects</span>
        <button type="button" class="ib-setup-link-btn" id="ib-setup-select-all">
          ${allSelected ? 'Clear all' : 'Select all'}
        </button>
      </div>
      <div class="ib-setup-class-grid">${cardsHtml}</div>
    `;
  }

  function renderTopicRow(slug, item, selectedSet) {
    const active = selectedSet.has(item.theme);
    const iconName = topicIconName(slug, item.theme);
    return `
      <button
        type="button"
        class="ib-setup-topic-row ${active ? 'selected' : ''}"
        data-theme-slug="${esc(slug)}"
        data-theme-name="${esc(item.theme)}"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <span class="ib-setup-topic-left">
          <span class="ib-setup-topic-ico">${I.svg(iconName, 'ib-icon-sm')}</span>
          <span class="ib-setup-topic-name">${esc(item.theme)}</span>
        </span>
        <span class="ib-setup-topic-right">
          <span class="ib-setup-topic-count">${item.count}</span>
          <span class="ib-setup-topic-check" aria-hidden="true">${I.svg('check', 'ib-icon-sm')}</span>
        </span>
      </button>
    `;
  }

  function renderExpandedTopics(slug, themes, selectedSet) {
    if (slug === 'chemistry') {
      const structure = themes.filter((t) => t.theme.toLowerCase().startsWith('structure'));
      const reactivity = themes.filter((t) => t.theme.toLowerCase().startsWith('reactivity'));
      const other = themes.filter(
        (t) => !t.theme.toLowerCase().startsWith('structure') && !t.theme.toLowerCase().startsWith('reactivity')
      );
      return `
        <div class="ib-setup-chem-split">
          <div class="ib-setup-chem-col">
            <div class="ib-setup-col-head">Structure</div>
            ${structure.map((t) => renderTopicRow(slug, t, selectedSet)).join('')}
          </div>
          <div class="ib-setup-chem-col">
            <div class="ib-setup-col-head">Reactivity</div>
            ${reactivity.map((t) => renderTopicRow(slug, t, selectedSet)).join('')}
          </div>
        </div>
        ${
          other.length
            ? `<div class="ib-setup-chem-extra">${other.map((t) => renderTopicRow(slug, t, selectedSet)).join('')}</div>`
            : ''
        }
      `;
    }

    return `<div class="ib-setup-topic-list">${themes.map((t) => renderTopicRow(slug, t, selectedSet)).join('')}</div>`;
  }

  function renderStep2Body() {
    const enrolledClasses = state.classes.filter((c) => state.enrolled.has(c.slug));

    const accordionsHtml = enrolledClasses
      .map((cls) => {
        const themes = state.classThemes[cls.slug] || [];
        const hasMultiple = themes.length > 1;
        const selectedSet = getSelectedThemesFor(cls.slug);
        const allOn = selectedSet.size >= themes.length;
        const isOpen = hasMultiple && state.expandedClasses.has(cls.slug);
        const statusText = !hasMultiple
          ? 'All topics'
          : allOn
            ? `All ${themes.length} topics`
            : `${selectedSet.size} of ${themes.length} topics`;

        return `
          <div class="ib-setup-acc ${isOpen ? 'open' : ''}" ${subjectAttrs(cls.slug, cls.color)} data-morph-slug="${esc(cls.slug)}">
            <div
              class="ib-setup-acc-head ${hasMultiple ? '' : 'is-static'}"
              ${hasMultiple ? `role="button" tabindex="0" data-toggle-acc="${esc(cls.slug)}" aria-expanded="${isOpen ? 'true' : 'false'}"` : ''}
            >
              <span class="ib-setup-acc-left">
                ${I.subject(cls.slug, 'sm')}
                <span class="ib-setup-acc-name">${esc(cls.name)}</span>
              </span>
              <span class="ib-setup-acc-right">
                ${
                  hasMultiple
                    ? `<button type="button" class="ib-setup-link-btn ib-setup-inline-all" data-theme-all="${esc(cls.slug)}" ${allOn ? 'hidden' : ''}>Select all</button>`
                    : ''
                }
                <span class="ib-setup-acc-status ${!allOn ? 'filtered' : ''}" data-acc-status="${esc(cls.slug)}">${esc(statusText)}</span>
                ${hasMultiple ? `<span class="ib-setup-acc-chev">${I.svg('chevron-down', 'ib-icon-sm')}</span>` : ''}
              </span>
            </div>
            ${
              hasMultiple
                ? `
              <div class="ib-setup-acc-body-wrap">
                <div class="ib-setup-acc-body">
                  ${renderExpandedTopics(cls.slug, themes, selectedSet)}
                </div>
              </div>
            `
                : ''
            }
          </div>
        `;
      })
      .join('');

    const mixObj = MIX_OPTIONS.find((m) => m.value === state.mcqPercent) || MIX_OPTIONS[0];
    const dailyPills = enrolledClasses
      .map((cls) => {
        const on = state.daily.has(cls.slug);
        return `
          <button
            type="button"
            class="ib-setup-daily-pill ${on ? 'active' : ''}"
            ${subjectAttrs(cls.slug, cls.color)}
            data-toggle-daily="${esc(cls.slug)}"
            aria-pressed="${on ? 'true' : 'false'}"
          >
            ${on ? I.svg('check', 'ib-icon-sm') : I.svg(cls.slug, 'ib-icon-sm')}
            <span>${esc(cls.shortCode || cls.name)}</span>
          </button>
        `;
      })
      .join('');

    const mixBtns = MIX_OPTIONS.map((opt) => {
      const on = state.mcqPercent === opt.value;
      return `
        <button
          type="button"
          class="ib-seg-btn ib-setup-mix-btn ${on ? 'active' : ''}"
          data-set-mix="${opt.value}"
          aria-pressed="${on ? 'true' : 'false'}"
        >
          <span class="ib-setup-mix-lbl">${esc(opt.label)}</span>
          <span class="ib-setup-mix-sub">${esc(opt.sub)}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="ib-setup-acc-list">${accordionsHtml}</div>

      <div class="ib-setup-adv ${state.advancedOpen ? 'open' : ''}">
        <button
          type="button"
          class="ib-setup-adv-toggle"
          id="ib-setup-adv-toggle"
          aria-expanded="${state.advancedOpen ? 'true' : 'false'}"
        >
          <span class="ib-setup-adv-left">
            ${I.svg('sliders', 'ib-icon-sm')}
            <span>Advanced</span>
          </span>
          <span class="ib-setup-adv-right">
            <span class="meta-code">${esc(mixObj.label)}</span>
            <span class="ib-setup-acc-chev">${I.svg('chevron-down', 'ib-icon-sm')}</span>
          </span>
        </button>
        <div class="ib-setup-acc-body-wrap">
          <div class="ib-setup-adv-body">
            ${
              enrolledClasses.length > 1
                ? `
              <div class="ib-setup-adv-block">
                <div class="ib-settings-label-row">
                  <span class="ib-settings-label">Include in Daily Questions</span>
                  <span class="ib-settings-meta">${state.daily.size} of ${enrolledClasses.length}</span>
                </div>
                <div class="ib-setup-daily-pills">${dailyPills}</div>
              </div>
            `
                : ''
            }
            <div class="ib-setup-adv-block">
              <div class="ib-settings-label-row">
                <span class="ib-settings-label">Daily Question Mix</span>
              </div>
              <div class="ib-seg-control cols-2 ib-setup-mix-grid" role="group" aria-label="Daily question type mix">
                ${mixBtns}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderStep3Body() {
    const curStyle = S.getStyle();
    const curTheme = S.getTheme();
    const enrolledCount = state.enrolled.size;
    const mixObj = MIX_OPTIONS.find((m) => m.value === state.mcqPercent) || MIX_OPTIONS[0];
    const restrictedClasses = Array.from(state.enrolled).filter((slug) => {
      const all = (state.classThemes[slug] || []).length;
      const chosen = state.dailyThemes[slug];
      return Array.isArray(chosen) && chosen.length > 0 && chosen.length < all;
    }).length;

    const summaryParts = [
      `${enrolledCount} ${enrolledCount === 1 ? 'class' : 'classes'}`,
      restrictedClasses ? `${restrictedClasses} custom` : 'All topics',
      mixObj.label
    ];

    return `
      <div class="ib-setup-appear-wrap">
        <div class="ib-settings-group">
          <div class="ib-settings-label-row">
            <span class="ib-settings-label">Visual Theme</span>
          </div>
          <div class="ib-seg-control cols-2" role="group" aria-label="Visual theme">
            <button type="button" class="ib-seg-btn ${curStyle === 'classic' ? 'active' : ''}" data-wiz-style="classic" aria-pressed="${curStyle === 'classic'}">
              <span class="ib-style-swatch" aria-hidden="true">
                <i style="background:#f6f7fb;"></i>
                <i style="background:#2563eb;"></i>
              </span>
              Classic
            </button>
            <button type="button" class="ib-seg-btn ${curStyle === 'warm' ? 'active' : ''}" data-wiz-style="warm" aria-pressed="${curStyle === 'warm'}">
              <span class="ib-style-swatch" aria-hidden="true">
                <i style="background:#f6f3ec;"></i>
                <i style="background:#2c5282;"></i>
              </span>
              Warm Academic
            </button>
          </div>
        </div>

        <div class="ib-settings-group">
          <div class="ib-settings-label-row">
            <span class="ib-settings-label">Color Mode</span>
          </div>
          <div class="ib-seg-control cols-2" role="group" aria-label="Color mode">
            <button type="button" class="ib-seg-btn ${curTheme === 'light' ? 'active' : ''}" data-wiz-theme="light" aria-pressed="${curTheme === 'light'}">
              ${I.svg('sun', 'ib-icon-sm')} Light
            </button>
            <button type="button" class="ib-seg-btn ${curTheme === 'dark' ? 'active' : ''}" data-wiz-theme="dark" aria-pressed="${curTheme === 'dark'}">
              ${I.svg('moon', 'ib-icon-sm')} Dark
            </button>
          </div>
        </div>

        <div class="ib-setup-summary">
          <span class="ib-settings-label">Summary</span>
          <span class="ib-setup-summary-val">${esc(summaryParts.join(' · '))}</span>
        </div>
      </div>
    `;
  }

  function render(opts = {}) {
    const modal = document.getElementById('ib-setup-modal');
    if (!modal || !state) return;

    const prevBody = modal.querySelector('.ib-setup-body');
    const prevScrollTop = prevBody && !opts.animateBody ? prevBody.scrollTop : 0;

    const titles = {
      1: 'Choose your classes',
      2: 'Syllabus topics',
      3: 'Appearance'
    };
    const kicker = state.firstRun && state.step === 1 ? 'Welcome' : `Step ${state.step} of 3`;

    const stepsBar = [
      { n: 1, label: 'Classes' },
      { n: 2, label: 'Topics' },
      { n: 3, label: 'Appearance' }
    ]
      .map((st) => {
        const cls = st.n === state.step ? 'active' : st.n < state.step ? 'done' : '';
        const clickable = !state.firstRun || st.n <= state.step || state.enrolled.size > 0;
        return `
          <button
            type="button"
            class="ib-setup-step-pill ${cls}"
            data-jump-step="${st.n}"
            ${clickable ? '' : 'disabled'}
          >
            <span class="ib-setup-step-num">${st.n < state.step ? I.svg('check', 'ib-icon-sm') : st.n}</span>
            <span>${st.label}</span>
          </button>
        `;
      })
      .join('');

    const bodyHtml =
      state.step === 1 ? renderStep1Body() : state.step === 2 ? renderStep2Body() : renderStep3Body();

    const canAdvance = state.enrolled.size > 0;
    const footerLeft =
      state.step === 1
        ? state.firstRun
          ? `<button type="button" class="ib-setup-btn ghost" id="ib-setup-skip">Skip</button>`
          : `<button type="button" class="ib-setup-btn ghost" id="ib-setup-cancel">Cancel</button>`
        : `<button type="button" class="ib-setup-btn" id="ib-setup-back">${I.svg('arrow-left', 'ib-icon-sm')} Back</button>`;

    const footerRight =
      state.step < 3
        ? `<button type="button" class="ib-setup-btn primary" id="ib-setup-next" ${canAdvance ? '' : 'disabled'}>
             Next ${I.svg('arrow-right', 'ib-icon-sm')}
           </button>`
        : `<button type="button" class="ib-setup-btn primary" id="ib-setup-finish" ${!canAdvance || state.saving ? 'disabled' : ''}>
             ${state.saving ? 'Saving…' : state.firstRun ? 'Start' : 'Save'}
             ${state.saving ? '' : I.svg('check', 'ib-icon-sm')}
           </button>`;

    const bodyAnimClass = opts.animateBody
      ? state.transitionDir === 'back'
        ? 'anim-back'
        : 'anim-forward'
      : '';

    modal.classList.toggle('is-intro', Boolean(state.step === 1 && !state.didIntroAnim));
    modal.innerHTML = `
      <div class="ib-setup-head">
        <div>
          <div class="meta-code">${kicker}</div>
          <h2 class="ib-setup-title" id="ib-setup-title">${titles[state.step]}</h2>
        </div>
        ${
          state.firstRun
            ? ''
            : `<button type="button" class="ib-settings-close" id="ib-setup-close" aria-label="Close Setup">${I.svg('x')}</button>`
        }
      </div>
      <div class="ib-setup-steps" role="tablist" aria-label="Setup steps">${stepsBar}</div>
      <div class="ib-setup-body ${bodyAnimClass}">${bodyHtml}</div>
      <div class="ib-setup-footer">
        <div>${footerLeft}</div>
        <div class="ib-setup-footer-right">
          ${footerRight}
        </div>
      </div>
    `;

    const newBody = modal.querySelector('.ib-setup-body');
    if (newBody && prevScrollTop > 0) {
      newBody.scrollTop = prevScrollTop;
    }

    // Wire step bar
    modal.querySelectorAll('[data-jump-step]').forEach((btn) => {
      btn.addEventListener('click', () => goToStep(Number(btn.dataset.jumpStep)));
    });

    const closeBtn = modal.querySelector('#ib-setup-close');
    if (closeBtn) closeBtn.addEventListener('click', close);

    // Step 1 (in-place DOM updates — zero flicker or animation replay)
    function syncStep1Controls() {
      const canAdv = state.enrolled.size > 0;
      const nextBtnEl = modal.querySelector('#ib-setup-next');
      if (nextBtnEl) nextBtnEl.disabled = !canAdv;
      const selAllEl = modal.querySelector('#ib-setup-select-all');
      if (selAllEl) {
        selAllEl.textContent = state.enrolled.size === state.classes.length ? 'Clear all' : 'Select all';
      }
      modal.querySelectorAll('[data-jump-step]').forEach((p) => {
        const n = Number(p.dataset.jumpStep);
        p.disabled = !(!state.firstRun || n <= state.step || canAdv);
      });
    }

    const selAllBtn = modal.querySelector('#ib-setup-select-all');
    if (selAllBtn) {
      selAllBtn.addEventListener('click', () => {
        state.didIntroAnim = true;
        modal.classList.remove('is-intro');
        const selectAll = state.enrolled.size !== state.classes.length;
        if (selectAll) {
          state.classes.forEach((c) => state.enrolled.add(c.slug));
        } else {
          state.enrolled.clear();
        }
        syncDailyWithEnrolled();
        modal.querySelectorAll('[data-toggle-cls]').forEach((card) => {
          const on = state.enrolled.has(card.dataset.toggleCls);
          card.classList.toggle('selected', on);
          card.setAttribute('aria-pressed', on ? 'true' : 'false');
          const chk = card.querySelector('.ib-setup-check');
          if (chk) chk.innerHTML = on ? I.svg('check', 'ib-icon-sm') : '';
        });
        syncStep1Controls();
      });
    }
    modal.querySelectorAll('[data-toggle-cls]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.didIntroAnim = true;
        modal.classList.remove('is-intro');
        const slug = btn.dataset.toggleCls;
        const on = !state.enrolled.has(slug);
        if (on) state.enrolled.add(slug);
        else state.enrolled.delete(slug);
        syncDailyWithEnrolled();
        btn.classList.toggle('selected', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        const chk = btn.querySelector('.ib-setup-check');
        if (chk) chk.innerHTML = on ? I.svg('check', 'ib-icon-sm') : '';
        syncStep1Controls();
      });
    });

    // Step 2: accordions, topics, advanced (all in-place — zero layout jump!)
    function syncAccordionHeader(slug) {
      const themes = state.classThemes[slug] || [];
      const selectedSet = getSelectedThemesFor(slug);
      const allOn = selectedSet.size >= themes.length;
      const statusEl = modal.querySelector(`[data-acc-status="${slug}"]`);
      if (statusEl) {
        statusEl.textContent = allOn ? `All ${themes.length} topics` : `${selectedSet.size} of ${themes.length} topics`;
        statusEl.classList.toggle('filtered', !allOn);
      }
      const allBtn = modal.querySelector(`[data-theme-all="${slug}"]`);
      if (allBtn) {
        if (allOn) allBtn.setAttribute('hidden', '');
        else allBtn.removeAttribute('hidden');
      }
    }

    modal.querySelectorAll('[data-toggle-acc]').forEach((head) => {
      const toggleAcc = () => {
        const slug = head.dataset.toggleAcc;
        const acc = head.closest('.ib-setup-acc');
        if (state.expandedClasses.has(slug)) {
          state.expandedClasses.delete(slug);
          if (acc) acc.classList.remove('open');
          head.setAttribute('aria-expanded', 'false');
        } else {
          state.expandedClasses.add(slug);
          if (acc) acc.classList.add('open');
          head.setAttribute('aria-expanded', 'true');
        }
      };
      head.addEventListener('click', (e) => {
        if (e.target.closest('[data-theme-all]')) return;
        toggleAcc();
      });
      head.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleAcc();
        }
      });
    });
    modal.querySelectorAll('[data-theme-slug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.themeSlug;
        const thName = btn.dataset.themeName;
        const cur = getSelectedThemesFor(slug);
        if (cur.has(thName)) {
          if (cur.size <= 1) return;
          cur.delete(thName);
        } else {
          cur.add(thName);
        }
        setSelectedThemesFor(slug, cur);
        const isNowOn = cur.has(thName);
        btn.classList.toggle('selected', isNowOn);
        btn.setAttribute('aria-pressed', isNowOn ? 'true' : 'false');
        syncAccordionHeader(slug);
      });
    });
    modal.querySelectorAll('[data-theme-all]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const slug = btn.dataset.themeAll;
        delete state.dailyThemes[slug];
        modal.querySelectorAll(`[data-theme-slug="${slug}"]`).forEach((row) => {
          row.classList.add('selected');
          row.setAttribute('aria-pressed', 'true');
        });
        syncAccordionHeader(slug);
      });
    });
    const advBtn = modal.querySelector('#ib-setup-adv-toggle');
    if (advBtn) {
      advBtn.addEventListener('click', () => {
        state.advancedOpen = !state.advancedOpen;
        const adv = advBtn.closest('.ib-setup-adv');
        if (adv) adv.classList.toggle('open', state.advancedOpen);
        advBtn.setAttribute('aria-expanded', state.advancedOpen ? 'true' : 'false');
      });
    }
    modal.querySelectorAll('[data-toggle-daily]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.toggleDaily;
        state.touchedDaily.add(slug);
        const on = !state.daily.has(slug);
        if (on) state.daily.add(slug);
        else state.daily.delete(slug);
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        const cls = state.classes.find((c) => c.slug === slug);
        btn.innerHTML = `${on ? I.svg('check', 'ib-icon-sm') : I.svg(slug, 'ib-icon-sm')}<span>${esc((cls && cls.shortCode) || slug)}</span>`;
        const metaEl = modal.querySelector('.ib-setup-adv-block .ib-settings-meta');
        if (metaEl) metaEl.textContent = `${state.daily.size} of ${state.enrolled.size}`;
      });
    });
    modal.querySelectorAll('[data-set-mix]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mcqPercent = Number(btn.dataset.setMix);
        modal.querySelectorAll('[data-set-mix]').forEach((b) => {
          const on = Number(b.dataset.setMix) === state.mcqPercent;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        const mixObj = MIX_OPTIONS.find((m) => m.value === state.mcqPercent) || MIX_OPTIONS[0];
        const advMeta = modal.querySelector('#ib-setup-adv-toggle .meta-code');
        if (advMeta) advMeta.textContent = mixObj.label;
      });
    });

    // Step 3
    modal.querySelectorAll('[data-wiz-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        S.setStyle(btn.dataset.wizStyle);
        render();
      });
    });
    modal.querySelectorAll('[data-wiz-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        S.setTheme(btn.dataset.wizTheme);
        render();
      });
    });

    // Footer
    const skipBtn = modal.querySelector('#ib-setup-skip');
    if (skipBtn) skipBtn.addEventListener('click', skipSetup);
    const cancelBtn = modal.querySelector('#ib-setup-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', close);
    const backBtn = modal.querySelector('#ib-setup-back');
    if (backBtn) backBtn.addEventListener('click', () => goToStep(Math.max(1, state.step - 1)));
    const nextBtn = modal.querySelector('#ib-setup-next');
    if (nextBtn) nextBtn.addEventListener('click', () => goToStep(Math.min(3, state.step + 1)));
    const finishBtn = modal.querySelector('#ib-setup-finish');
    if (finishBtn) finishBtn.addEventListener('click', finishSetup);
  }

  function open(opts = {}) {
    const classes = opts.classes || [];
    const progress = opts.progress || {};
    const firstRun = Boolean(opts.firstRun);
    const allSlugs = classes.map((c) => c.slug);

    const initialEnrolled = firstRun
      ? new Set()
      : new Set(Array.isArray(progress.enrolledClasses) && progress.enrolledClasses.length ? progress.enrolledClasses : allSlugs);

    const initialDaily = firstRun
      ? new Set()
      : new Set(Array.isArray(progress.dailyClasses) ? progress.dailyClasses : Array.from(initialEnrolled));

    const touchedDaily = new Set();
    if (!firstRun) {
      allSlugs.forEach((s) => {
        if (initialEnrolled.has(s) && !initialDaily.has(s)) touchedDaily.add(s);
      });
    }

    state = {
      firstRun,
      didIntroAnim: false,
      step: opts.initialStep || 1,
      transitionDir: 'forward',
      saving: false,
      todayIso: opts.todayIso || progress.today || new Date().toISOString().slice(0, 10),
      classes,
      classThemes: progress.classThemes || {},
      enrolled: initialEnrolled,
      daily: initialDaily,
      touchedDaily,
      expandedClasses: new Set(),
      advancedOpen: false,
      dailyThemes: JSON.parse(JSON.stringify(progress.dailyThemes || {})),
      mcqPercent: typeof progress.dailyMcqPercent === 'number' ? progress.dailyMcqPercent : 20,
      onSave: opts.onSave || null
    };

    const backdrop = ensureBackdrop();
    render();
    backdrop.classList.remove('entering');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => backdrop.classList.add('entering'));
    document.body.style.overflow = 'hidden';
  }

  function close() {
    const backdrop = document.getElementById('ib-setup-backdrop');
    if (backdrop) {
      backdrop.classList.remove('open', 'entering');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  return { open, close };
})();
