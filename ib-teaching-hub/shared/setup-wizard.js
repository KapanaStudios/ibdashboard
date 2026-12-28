/* IB Teaching Hub — First-Time & Editable Study Setup Wizard
 * Dual-theme (Classic & Warm Academic, Light & Dark) + Phone UI support.
 */
window.IBSetupWizard = (() => {
  const I = window.IBIcons;
  const S = window.IBSettings;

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
    const enrolled = state.enrolled;
    // Keep dailyClasses within enrolled; add newly enrolled classes by default
    const nextDaily = new Set();
    for (const slug of enrolled) {
      if (!state.touchedDaily.has(slug) || state.daily.has(slug)) {
        nextDaily.add(slug);
      }
    }
    state.daily = nextDaily;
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
      close();
      if (typeof cb === 'function') cb(updated);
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
      close();
      if (typeof cb === 'function') cb(updated);
    } catch (err) {
      console.error(err);
      state.saving = false;
      render();
    }
  }

  function renderStep1Body() {
    const allSelected = state.enrolled.size === state.classes.length;
    const cardsHtml = state.classes
      .map((cls) => {
        const selected = state.enrolled.has(cls.slug);
        const qCount = cls.pastPaperCount || 0;
        const themeCount = (state.classThemes[cls.slug] || []).length;
        const meta = themeCount > 1 ? `${qCount} qs · ${themeCount} themes` : `${qCount} qs`;
        return `
          <button
            type="button"
            class="ib-setup-cls-card ${selected ? 'selected' : ''}"
            data-subject="${esc(cls.slug)}"
            data-toggle-cls="${esc(cls.slug)}"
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
        <span class="ib-settings-label">Select the subjects you take</span>
        <button type="button" class="ib-setup-link-btn" id="ib-setup-select-all">
          ${allSelected ? 'Clear all' : 'Select all'}
        </button>
      </div>
      <div class="ib-setup-class-grid">${cardsHtml}</div>
    `;
  }

  function renderStep2Body() {
    const enrolledClasses = state.classes.filter((c) => state.enrolled.has(c.slug));
    const multiThemeClasses = enrolledClasses.filter((c) => (state.classThemes[c.slug] || []).length > 1);

    let themesHtml = '';
    if (multiThemeClasses.length) {
      themesHtml = multiThemeClasses
        .map((cls) => {
          const themes = state.classThemes[cls.slug] || [];
          const selectedSet = getSelectedThemesFor(cls.slug);
          const allOn = selectedSet.size >= themes.length;
          const chips = themes
            .map((t) => {
              const active = selectedSet.has(t.theme);
              return `
                <button
                  type="button"
                  class="tag-chip ib-setup-theme-chip ${active ? 'active' : ''}"
                  data-subject="${esc(cls.slug)}"
                  data-theme-slug="${esc(cls.slug)}"
                  data-theme-name="${esc(t.theme)}"
                  aria-pressed="${active ? 'true' : 'false'}"
                >
                  <span>${esc(t.theme)}</span>
                  <span class="ib-setup-chip-count">${t.count}</span>
                </button>
              `;
            })
            .join('');

          return `
            <div class="ib-setup-theme-group" data-subject="${esc(cls.slug)}">
              <div class="ib-setup-theme-head">
                <span class="ib-setup-theme-title">
                  ${I.subject(cls.slug, 'sm')}
                  <span>${esc(cls.name)}</span>
                  <span class="meta-code">${selectedSet.size}/${themes.length}</span>
                </span>
                <button
                  type="button"
                  class="ib-setup-link-btn"
                  data-theme-all="${esc(cls.slug)}"
                >${allOn ? 'All selected' : 'Select all'}</button>
              </div>
              <div class="ib-setup-theme-chips">${chips}</div>
            </div>
          `;
        })
        .join('');
    } else {
      themesHtml = `<div class="ib-setup-note">Selected classes have a single unified syllabus bank.</div>`;
    }

    const dailyPills = enrolledClasses
      .map((cls) => {
        const on = state.daily.has(cls.slug);
        return `
          <button
            type="button"
            class="ib-setup-daily-pill ${on ? 'active' : ''}"
            data-subject="${esc(cls.slug)}"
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
      <div class="ib-setup-scroll">
        <div class="ib-setup-section-bar">
          <span class="ib-settings-label">Syllabus themes for daily practice</span>
        </div>
        <div class="ib-setup-themes-list">${themesHtml}</div>

        ${
          enrolledClasses.length > 1
            ? `
          <div class="ib-setup-subblock">
            <div class="ib-settings-label-row">
              <span class="ib-settings-label">Include in Today's Daily Questions</span>
              <span class="ib-settings-meta">${state.daily.size} of ${enrolledClasses.length}</span>
            </div>
            <div class="ib-setup-daily-pills">${dailyPills}</div>
          </div>
        `
            : ''
        }

        <div class="ib-setup-subblock">
          <div class="ib-settings-label-row">
            <span class="ib-settings-label">Daily Question Mix</span>
          </div>
          <div class="ib-seg-control cols-2 ib-setup-mix-grid" role="group" aria-label="Daily question type mix">
            ${mixBtns}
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
      restrictedClasses ? `${restrictedClasses} theme-filtered` : 'all themes',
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
          <span class="ib-settings-label">Your Setup</span>
          <span class="ib-setup-summary-val">${esc(summaryParts.join(' · '))}</span>
        </div>
      </div>
    `;
  }

  function render() {
    const modal = document.getElementById('ib-setup-modal');
    if (!modal || !state) return;

    const titles = {
      1: 'Choose Your Classes',
      2: 'Focus Themes & Daily Mix',
      3: 'Appearance'
    };

    const stepsBar = [
      { n: 1, label: 'Classes' },
      { n: 2, label: 'Themes & Mix' },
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
             ${state.saving ? 'Saving…' : state.firstRun ? 'Start Studying' : 'Save Setup'}
             ${state.saving ? '' : I.svg('check', 'ib-icon-sm')}
           </button>`;

    modal.innerHTML = `
      <div class="ib-setup-head">
        <div>
          <div class="meta-code">Study Setup · Step ${state.step} of 3</div>
          <h2 class="ib-setup-title" id="ib-setup-title">${titles[state.step]}</h2>
        </div>
        ${
          state.firstRun
            ? ''
            : `<button type="button" class="ib-settings-close" id="ib-setup-close" aria-label="Close Setup">${I.svg('x')}</button>`
        }
      </div>
      <div class="ib-setup-steps" role="tablist" aria-label="Setup steps">${stepsBar}</div>
      <div class="ib-setup-body">${bodyHtml}</div>
      <div class="ib-setup-footer">
        <div>${footerLeft}</div>
        <div class="ib-setup-footer-right">
          ${state.step === 1 && !canAdvance ? `<span class="ib-setup-hint">Pick at least 1 class</span>` : ''}
          ${footerRight}
        </div>
      </div>
    `;

    // Wire step bar
    modal.querySelectorAll('[data-jump-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.jumpStep);
        if (target > 1 && state.enrolled.size === 0) return;
        state.step = target;
        render();
      });
    });

    // Wire header close
    const closeBtn = modal.querySelector('#ib-setup-close');
    if (closeBtn) closeBtn.addEventListener('click', close);

    // Wire Step 1
    const selAllBtn = modal.querySelector('#ib-setup-select-all');
    if (selAllBtn) {
      selAllBtn.addEventListener('click', () => {
        if (state.enrolled.size === state.classes.length) {
          state.enrolled.clear();
        } else {
          state.classes.forEach((c) => state.enrolled.add(c.slug));
        }
        syncDailyWithEnrolled();
        render();
      });
    }
    modal.querySelectorAll('[data-toggle-cls]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.toggleCls;
        if (state.enrolled.has(slug)) state.enrolled.delete(slug);
        else state.enrolled.add(slug);
        syncDailyWithEnrolled();
        render();
      });
    });

    // Wire Step 2
    modal.querySelectorAll('[data-theme-slug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.themeSlug;
        const thName = btn.dataset.themeName;
        const cur = getSelectedThemesFor(slug);
        if (cur.has(thName)) {
          if (cur.size > 1) cur.delete(thName);
        } else {
          cur.add(thName);
        }
        setSelectedThemesFor(slug, cur);
        render();
      });
    });
    modal.querySelectorAll('[data-theme-all]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.themeAll;
        delete state.dailyThemes[slug];
        render();
      });
    });
    modal.querySelectorAll('[data-toggle-daily]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.toggleDaily;
        state.touchedDaily.add(slug);
        if (state.daily.has(slug)) state.daily.delete(slug);
        else state.daily.add(slug);
        render();
      });
    });
    modal.querySelectorAll('[data-set-mix]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mcqPercent = Number(btn.dataset.setMix);
        render();
      });
    });

    // Wire Step 3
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

    // Wire footer buttons
    const skipBtn = modal.querySelector('#ib-setup-skip');
    if (skipBtn) skipBtn.addEventListener('click', skipSetup);
    const cancelBtn = modal.querySelector('#ib-setup-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', close);
    const backBtn = modal.querySelector('#ib-setup-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        state.step = Math.max(1, state.step - 1);
        render();
      });
    }
    const nextBtn = modal.querySelector('#ib-setup-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.enrolled.size === 0) return;
        state.step = Math.min(3, state.step + 1);
        render();
      });
    }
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
      step: opts.initialStep || 1,
      saving: false,
      todayIso: opts.todayIso || progress.today || new Date().toISOString().slice(0, 10),
      classes,
      classThemes: progress.classThemes || {},
      enrolled: initialEnrolled,
      daily: initialDaily,
      touchedDaily,
      dailyThemes: JSON.parse(JSON.stringify(progress.dailyThemes || {})),
      mcqPercent: typeof progress.dailyMcqPercent === 'number' ? progress.dailyMcqPercent : 20,
      onSave: opts.onSave || null
    };

    const backdrop = ensureBackdrop();
    render();
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    const backdrop = document.getElementById('ib-setup-backdrop');
    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  return { open, close };
})();
