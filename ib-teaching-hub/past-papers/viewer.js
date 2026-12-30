/**
 * IB Past Paper Practice Viewer — Core Interactive Controller
 */
(function () {
  const M = window.PhysicsMath;

  const COMMAND_TERMS = {
    State: 'Give a specific name, value or other brief answer without explanation or calculation.',
    Give: 'Provide a concise, specific answer without extended explanation.',
    Write: 'Present the required formula, equation, or expression clearly.',
    Calculate: 'Obtain a numerical answer showing the relevant stages in the working.',
    Determine: 'Obtain the only possible answer, showing working from given data or graphs.',
    Explain: 'Give a detailed account including reasons or causes (cause → effect).',
    Describe: 'Give a detailed account of what happens or what is observed.',
    Deduce: 'Reach a conclusion from the information given.',
    Predict: 'Give an expected result based on established theory or trends.',
    'Predict and explain': 'Give the expected result and explain the chemical/physical reasoning behind it.',
    'State and explain': 'Give a concise statement followed by a detailed cause-and-effect explanation.',
    Suggest: 'Propose a solution, hypothesis or other possible answer.',
    Outline: 'Give a brief account or summary.',
    Sketch: 'Represent by means of a diagram or graph showing key features and trends.',
    Justify: 'Give valid reasons or evidence to support an answer or conclusion.',
    Comment: 'Give a judgment based on a given statement or numerical result.'
  };

  function localDateISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  // Theme & Settings sync with Hub + custom SVG icons
  const I = window.IBIcons;
  const S = window.IBSettings;
  let theme = S ? S.getTheme() : (localStorage.getItem('ib-hub-theme') || 'light');
  function syncThemeButton() {
    theme = S ? S.getTheme() : theme;
    const btn = document.getElementById('btn-theme');
    if (btn) {
      btn.innerHTML = I
        ? (theme === 'dark'
          ? `${I.svg('sun', 'ib-icon-sm')} <span class="btn-label">Light</span>`
          : `${I.svg('moon', 'ib-icon-sm')} <span class="btn-label">Dark</span>`)
        : (theme === 'dark' ? 'Light' : 'Dark');
    }
  }
  function applyTheme(t) {
    if (S) {
      S.setTheme(t);
    } else {
      theme = t;
      document.documentElement.setAttribute('data-theme', t);
      localStorage.setItem('ib-hub-theme', t);
    }
    syncThemeButton();
  }
  syncThemeButton();

  function isPhoneUi() {
    return document.documentElement.getAttribute('data-ui') === 'phone';
  }

  function setMobileRailOpen(open) {
    const rail = document.getElementById('question-rail');
    const backdrop = document.getElementById('rail-backdrop');
    const trigger = document.getElementById('btn-mobile-rail');
    if (rail) rail.classList.toggle('mobile-open', Boolean(open));
    if (backdrop) {
      backdrop.classList.toggle('open', Boolean(open));
      backdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    }
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  // Hydrate static viewer chrome icons
  if (I) {
    const mobileRailBtn = document.getElementById('btn-mobile-rail');
    if (mobileRailBtn) mobileRailBtn.innerHTML = `${I.svg('list', 'ib-icon-sm')} <span class="btn-label">Questions</span>`;
    const railCloseBtn = document.getElementById('btn-rail-close');
    if (railCloseBtn) railCloseBtn.innerHTML = I.svg('x', 'ib-icon-sm');
    const hubBtn = document.getElementById('btn-hub-home');
    if (hubBtn) hubBtn.innerHTML = `${I.svg('home', 'ib-icon-sm')} <span class="btn-label">Hub</span>`;
    const bookletBtn = document.getElementById('btn-data-booklet');
    if (bookletBtn) bookletBtn.innerHTML = `${I.svg('book', 'ib-icon-sm')} <span class="btn-label">Data Booklet</span>`;
    const randTopBtn = document.getElementById('btn-random-top');
    if (randTopBtn) randTopBtn.innerHTML = `${I.svg('shuffle', 'ib-icon-sm')} <span class="btn-label">Random</span>`;
    const settingsBtn = document.getElementById('btn-settings');
    if (settingsBtn) settingsBtn.innerHTML = `${I.svg('settings', 'ib-icon-sm')} <span class="btn-label">Settings</span>`;
    const filtersBtn = document.getElementById('btn-toggle-filters');
    if (filtersBtn) {
      filtersBtn.innerHTML = `${I.svg('sliders', 'ib-icon-sm')} <span id="filters-toggle-label">Filters</span>`;
    }
    const prevBtn = document.getElementById('btn-prev');
    if (prevBtn) prevBtn.innerHTML = `${I.svg('arrow-left', 'ib-icon-sm')} <span class="btn-label">Previous</span>`;
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) nextBtn.innerHTML = `<span class="btn-label">Next</span> ${I.svg('arrow-right', 'ib-icon-sm')}`;
  }

  const svgCache = new Map();

  const state = {
    today: localDateISO(),
    classSlug: '',
    classInfo: null,
    allClasses: [],
    topics: [],
    questions: [],
    progress: null,
    activeQuestionId: '',
    mode: 'bank', // 'bank' | 'daily' | 'random'
    dailyDate: '',
    filters: {
      topics: new Set(),
      type: 'all',
      paper: 'all',
      section: '',
      difficulty: 'all',
      status: 'all',
      starredOnly: false,
      search: '',
      tag: '',
      showArchived: false
    },
    expandedThemes: new Set(),
    scratchpads: {},
    mcqAnswers: {},
    drawings: {},
    pinnedFormulae: {},
    pinnedBarCollapsed: false,
    bookletOpen: false,
    bookletExpandedPhone: false,
    bookletOpenSections: new Set(),
    bookletSearch: '',
    bookletPinnedOnly: false
  };

  function loadLocalScratchpads() {
    try {
      state.scratchpads = JSON.parse(localStorage.getItem('ib-pp-scratchpads') || '{}');
    } catch {
      state.scratchpads = {};
    }
    try {
      state.mcqAnswers = JSON.parse(localStorage.getItem('ib-pp-mcq-answers') || '{}');
    } catch {
      state.mcqAnswers = {};
    }
    try {
      state.drawings = JSON.parse(localStorage.getItem('ib-pp-drawings') || '{}');
    } catch {
      state.drawings = {};
    }
    try {
      state.pinnedFormulae = JSON.parse(localStorage.getItem('ib-pp-pinned-formulae') || '{}');
    } catch {
      state.pinnedFormulae = {};
    }
  }
  function savePinnedFormulae() {
    try {
      localStorage.setItem('ib-pp-pinned-formulae', JSON.stringify(state.pinnedFormulae));
    } catch {}
  }
  function saveDrawing(key, items) {
    if (!items || !items.length) {
      delete state.drawings[key];
    } else {
      state.drawings[key] = items;
    }
    try {
      localStorage.setItem('ib-pp-drawings', JSON.stringify(state.drawings));
    } catch {}
  }
  function saveScratchpad(key, val) {
    state.scratchpads[key] = val;
    try {
      localStorage.setItem('ib-pp-scratchpads', JSON.stringify(state.scratchpads));
    } catch {}
  }
  function saveMcqAnswer(key, entry) {
    if (entry === null) {
      delete state.mcqAnswers[key];
    } else {
      state.mcqAnswers[key] = entry;
    }
    try {
      localStorage.setItem('ib-pp-mcq-answers', JSON.stringify(state.mcqAnswers));
    } catch {}
  }

  function isSolved(slug, qid) {
    const map = (state.progress && state.progress.solvedQuestions && state.progress.solvedQuestions[slug]) || {};
    return Boolean(map[qid]);
  }

  function isStarred(slug, qid) {
    const map = (state.progress && state.progress.starredQuestions && state.progress.starredQuestions[slug]) || {};
    return Boolean(map[qid]);
  }

  function getTodayDailyId(slug) {
    const cards = (state.progress && state.progress.dailyCards) || [];
    const card = cards.find((c) => c.classSlug === slug);
    return card && card.dailyQuestion ? card.dailyQuestion.id : null;
  }

  function isTodayDailyCompleted(slug) {
    const cards = (state.progress && state.progress.dailyCards) || [];
    const card = cards.find((c) => c.classSlug === slug);
    return Boolean(card && card.completedToday);
  }

  function usesPaperFilter() {
    return state.classSlug === 'computer-science' || ['math-dual', 'math-ai'].includes(state.classInfo?.layout);
  }

  function matchesCoreFilters(q) {
    if (state.filters.topics.size > 0 && !state.filters.topics.has(q.topicCode)) return false;
    const qtype = q.questionType || 'structured';
    if (usesPaperFilter()) {
      const qpaper = q.paper || 'paper2';
      if (state.filters.paper !== 'all' && qpaper !== state.filters.paper) return false;
      if (state.filters.section && (q.section || 'past-paper') !== state.filters.section) return false;
    } else {
      if (state.filters.type !== 'all' && qtype !== state.filters.type) return false;
    }
    if (state.filters.difficulty !== 'all' && q.difficulty !== state.filters.difficulty) return false;
    const solved = isSolved(state.classSlug, q.id);
    if (state.filters.status === 'solved' && !solved) return false;
    if (state.filters.status === 'unsolved' && solved) return false;
    if (state.filters.starredOnly && !isStarred(state.classSlug, q.id)) return false;
    if (state.filters.tag) {
      const tNeedle = state.filters.tag.toLowerCase();
      const tags = (q.subtopics || []).map((s) => String(s).toLowerCase());
      if (!tags.some((t) => t.includes(tNeedle))) return false;
    }
    if (state.filters.search) {
      const needle = state.filters.search.toLowerCase();
      const hay = `${q.label} ${q.topicCode} ${q.topicTitle} ${qtype} ${(q.subtopics || []).join(' ')} ${q.context || ''} ${q.source || ''}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  }

  function getFilteredQuestions() {
    const matched = state.questions.filter((q) => {
      if (q.archived && !state.filters.showArchived && !state.filters.starredOnly) return false;
      return matchesCoreFilters(q);
    });
    // Ensure active (official past papers) always come before archived secondary ones
    return matched.sort((a, b) => (a.archived ? 1 : 0) - (b.archived ? 1 : 0));
  }

  function getHiddenArchivedCount() {
    if (state.filters.showArchived || state.filters.starredOnly) return 0;
    return state.questions.filter((q) => q.archived && matchesCoreFilters(q)).length;
  }

  function updateUrl() {
    const params = new URLSearchParams();
    if (state.classSlug) params.set('class', state.classSlug);
    if (state.filters.topics.size > 0) {
      const groups = getThemeGroups();
      const matchedFullThemes = groups.filter(
        (g) => g.topics.length > 0 && g.topics.every((t) => state.filters.topics.has(t.topicCode))
      );
      const matchedFullCount = matchedFullThemes.reduce((s, g) => s + g.topics.length, 0);
      if (matchedFullThemes.length === 1 && matchedFullCount === state.filters.topics.size) {
        params.set('theme', matchedFullThemes[0].theme);
      } else if (state.filters.topics.size === 1) {
        params.set('topic', Array.from(state.filters.topics)[0]);
      } else {
        params.set('topics', Array.from(state.filters.topics).join(','));
      }
    }
    if (state.filters.type && state.filters.type !== 'all') params.set('type', state.filters.type);
    if (state.filters.paper && state.filters.paper !== 'all') params.set('paper', state.filters.paper);
    if (state.filters.section) params.set('section', state.filters.section);
    if (state.filters.tag) params.set('tag', state.filters.tag);
    if (state.filters.starredOnly) params.set('starred', '1');
    if (state.activeQuestionId) params.set('q', state.activeQuestionId);
    if (state.mode && state.mode !== 'bank') params.set('mode', state.mode);
    if (state.mode === 'daily' && state.dailyDate) params.set('date', state.dailyDate);
    const nextUrl = `/past-papers/?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }

  function getQuestionFormatBadge(q) {
    if (state.classInfo && state.classInfo.layout === 'math-dual') {
      const p = q.paper || 'paper2';
      if (p === 'paper1') return { cls: 'mcq-tag', shortLabel: 'P1', longLabel: 'Paper 1 · Non-Calc' };
      if (p === 'paper2') return { cls: 'p2-tag', shortLabel: 'P2', longLabel: 'Paper 2 · GDC' };
      if (p === 'paper3') return { cls: 'daily-tag', shortLabel: 'P3', longLabel: 'Paper 3 · HL' };
      return { cls: 'p2-tag', shortLabel: 'Topic', longLabel: 'Topic Practice' };
    }
    if (state.classInfo?.layout === 'math-ai' && /^paper[123]$/.test(q.paper)) {
      const number = q.paper.at(-1);
      return { cls: 'p2-tag', shortLabel: `P${number}`, longLabel: `Paper ${number} · GDC` };
    }
    const isMcq = q.questionType === 'mcq';
    if (q.pdfPaper) {
      const cls = isMcq ? 'mcq-tag' : 'p2-tag';
      return { cls, shortLabel: `P${M.escapeHtml(q.pdfPaper)}`, longLabel: `Paper ${M.escapeHtml(q.pdfPaper)}` };
    }
    return isMcq
      ? { cls: 'mcq-tag', shortLabel: 'P1 MCQ', longLabel: 'Paper 1 · MCQ' }
      : { cls: 'p2-tag', shortLabel: 'P2', longLabel: 'Paper 2 · Structured' };
  }

  function renderTableHtml(table) {
    if (!table || !table.headers) return '';
    const head = table.headers.map((h) => `<th>${M.formatRichText(h)}</th>`).join('');
    const rows = (table.rows || [])
      .map((r) => `<tr>${r.map((c) => `<td>${M.formatRichText(c)}</td>`).join('')}</tr>`)
      .join('');
    return `<table class="rules-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  function formatTableAsText(table) {
    if (!table || !table.headers || !table.headers.length) return '';
    const headerRow = `| ${table.headers.map((h) => String(h ?? '').trim()).join(' | ')} |`;
    const sepRow = `| ${table.headers.map(() => '---').join(' | ')} |`;
    const bodyRows = (table.rows || []).map(
      (r) => `| ${r.map((c) => String(c ?? '').trim()).join(' | ')} |`
    );
    return [headerRow, sepRow, ...bodyRows].join('\n');
  }

  function formatMediaAsText(mediaList) {
    if (!mediaList || !mediaList.length) return '';
    return mediaList
      .map((item) => `[Diagram: ${(item.caption || item.alt || 'Figure').trim()}]`)
      .join('\n');
  }

  function formatQuestionAsText(q) {
    if (!q) return '';
    const fmt = getQuestionFormatBadge(q);
    const sections = [];

    const headLines = [];
    if (q.label) headLines.push(String(q.label).trim());
    const metaParts = [
      [q.topicCode, q.topicTitle].filter(Boolean).join(' · '),
      fmt.longLabel,
      q.totalMarks ? `[${q.totalMarks} ${q.totalMarks === 1 ? 'mark' : 'marks'}]` : ''
    ].filter(Boolean);
    if (metaParts.length) headLines.push(metaParts.join(' | '));
    if (q.source) headLines.push(`Source: ${String(q.source).trim()}`);
    if (headLines.length) sections.push(headLines.join('\n'));

    const stemBlocks = [];
    const stemText = q.context || q.stem || '';
    if (stemText) stemBlocks.push(String(stemText).trim());
    if (q.table) {
      const tbl = formatTableAsText(q.table);
      if (tbl) stemBlocks.push(tbl);
    }
    if (q.code) stemBlocks.push(`\`\`\`\n${String(q.code).trimEnd()}\n\`\`\``);
    const stemMedia = formatMediaAsText(q.media);
    if (stemMedia) stemBlocks.push(stemMedia);
    if (stemBlocks.length) sections.push(stemBlocks.join('\n\n'));

    if (q.parts && q.parts.length) {
      const partBlocks = q.parts.map((part) => {
        const lines = [];
        const prefix = part.part ? `${String(part.part).trim()} ` : '';
        const marks = part.marks ? ` [${part.marks} ${part.marks === 1 ? 'mark' : 'marks'}]` : '';
        const promptLine = `${prefix}${String(part.prompt || '').trim()}${marks}`.trim();
        if (promptLine) lines.push(promptLine);
        if (part.context) lines.push(String(part.context).trim());
        if (part.table) {
          const tbl = formatTableAsText(part.table);
          if (tbl) lines.push(tbl);
        }
        if (part.code) lines.push(`\`\`\`\n${String(part.code).trimEnd()}\n\`\`\``);
        const pMedia = formatMediaAsText(part.media);
        if (pMedia) lines.push(pMedia);
        if (part.options && part.options.length) {
          const opts = part.options
            .map((opt) => `${String(opt.key || '').trim()}. ${String(opt.text || '').trim()}`)
            .join('\n');
          if (opts) lines.push(opts);
        }
        return lines.join('\n\n');
      }).filter(Boolean);
      if (partBlocks.length) sections.push(partBlocks.join('\n\n'));
    }

    return sections.join('\n\n');
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function renderPracticeCode(code) {
    return code ? `<pre class="practice-code"><code>${M.escapeHtml(code)}</code></pre>` : '';
  }

  function renderMediaHtml(mediaList, assetBase) {
    if (!mediaList || !mediaList.length) return '';
    return `<div class="media-gallery">${mediaList
      .map((item) => {
        const url = item.src.startsWith('/') ? item.src : `${assetBase}${item.src}`;
        const isSvg = url.toLowerCase().endsWith('.svg');
        const cap = item.caption ? `<figcaption class="media-caption">${M.formatRichText(item.caption)}</figcaption>` : '';
        if (isSvg) {
          return `
            <figure class="media-figure" data-zoom-src="${M.escapeHtml(url)}" data-zoom-svg="1" data-zoom-cap="${M.escapeHtml(item.caption || item.alt || '')}">
              <div class="media-svg-wrap" data-svg-src="${M.escapeHtml(url)}">Loading diagram...</div>
              ${cap}
            </figure>
          `;
        }
        return `
          <figure class="media-figure" data-zoom-src="${M.escapeHtml(url)}" data-zoom-svg="0" data-zoom-cap="${M.escapeHtml(item.caption || item.alt || '')}">
            <img src="${M.escapeHtml(url)}" alt="${M.escapeHtml(item.alt || 'Diagram')}" loading="lazy" />
            ${cap}
          </figure>
        `;
      })
      .join('')}</div>`;
  }

  async function hydrateInlineSvgs(container) {
    const slots = container.querySelectorAll('[data-svg-src]');
    await Promise.all(
      Array.from(slots).map(async (slot) => {
        const url = slot.dataset.svgSrc;
        try {
          if (!svgCache.has(url)) {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            svgCache.set(url, await res.text());
          }
          slot.innerHTML = svgCache.get(url);
        } catch (err) {
          slot.innerHTML = `<span style="color:var(--danger);font-size:12px;">Could not load diagram (${M.escapeHtml(url)})</span>`;
        }
      })
    );
  }

  const DAILY_NUDGE_DISMISS_KEY = 'ib-daily-nudge-dismissed';
  const dismissedDailyBanners = new Set();

  function isDailyNudgeDismissedToday() {
    try {
      return localStorage.getItem(DAILY_NUDGE_DISMISS_KEY) === state.today;
    } catch {
      return false;
    }
  }

  function dismissDailyNudgeToday() {
    try {
      localStorage.setItem(DAILY_NUDGE_DISMISS_KEY, state.today);
    } catch {}
    renderDailyBanner();
  }

  function renderDailyBanner() {
    const banner = document.getElementById('daily-banner');
    const pill = document.getElementById('mode-pill');
    const q = state.questions.find((x) => x.id === state.activeQuestionId);
    const dailyId = getTodayDailyId(state.classSlug);
    const isTodayDailyQ = q && dailyId && q.id === dailyId;

    if (state.mode === 'daily' || isTodayDailyQ) {
      const done = isTodayDailyCompleted(state.classSlug);
      const dayChecked = Boolean(state.progress && state.progress.todayChecked);
      const bannerKey = `${state.classSlug}:${state.today}:${done ? 'done' : 'todo'}`;
      pill.style.display = 'inline-flex';
      pill.className = 'mode-pill daily';
      pill.innerHTML = `${I ? I.svg('calendar', 'ib-icon-sm') : ''} Daily · ${M.escapeHtml(state.dailyDate || state.today)}`;

      if (dismissedDailyBanners.has(bannerKey)) {
        banner.style.display = 'none';
        banner.innerHTML = '';
        return;
      }

      banner.style.display = 'flex';
      banner.className = `daily-banner${done ? ' done' : ''}`;
      if (done) {
        banner.innerHTML = `
          <div class="daily-banner-body">
            <span class="daily-banner-text daily-label-desktop">
              <strong>Daily complete (${M.escapeHtml(state.classInfo.name)}):</strong>
              ${dayChecked ? 'All active daily challenges finished.' : 'Finish your remaining class daily on the Hub.'}
            </span>
            <span class="daily-banner-text daily-label-phone">
              <strong>Daily done</strong> · ${dayChecked ? 'All finished' : 'More on Hub'}
            </span>
          </div>
          <div class="daily-banner-actions">
            <a href="/" class="btn btn-primary daily-banner-btn${dayChecked ? ' daily-desktop-only' : ''}" style="text-decoration:none;">Hub →</a>
            <button type="button" class="btn daily-banner-btn${dayChecked ? '' : ' daily-desktop-only'}" id="banner-random-btn">${I ? I.svg('shuffle', 'ib-icon-sm') : ''} Random</button>
            <button type="button" class="daily-nudge-close" id="banner-dismiss-daily-q" title="Dismiss" aria-label="Dismiss daily banner">
              ${I ? I.svg('x', 'ib-icon-sm') : '✕'}
            </button>
          </div>
        `;
      } else {
        banner.innerHTML = `
          <div class="daily-banner-body">
            <span class="daily-banner-text daily-label-desktop">
              <strong>Daily Question (${M.escapeHtml(state.classInfo.name)}):</strong>
              Mark solved below to check off today.
            </span>
            <span class="daily-banner-text daily-label-phone">
              <strong>Daily</strong> · Mark solved to check off
            </span>
          </div>
          <div class="daily-banner-actions">
            <a href="/" class="btn daily-banner-btn daily-desktop-only" style="text-decoration:none;">Hub</a>
            <button type="button" class="daily-nudge-close" id="banner-dismiss-daily-q" title="Dismiss" aria-label="Dismiss daily banner">
              ${I ? I.svg('x', 'ib-icon-sm') : '✕'}
            </button>
          </div>
        `;
      }
      const randBtn = document.getElementById('banner-random-btn');
      if (randBtn) randBtn.addEventListener('click', openRandomQuestion);
      const dismissDailyBtn = document.getElementById('banner-dismiss-daily-q');
      if (dismissDailyBtn) {
        dismissDailyBtn.addEventListener('click', () => {
          dismissedDailyBanners.add(bannerKey);
          renderDailyBanner();
        });
      }
    } else if (state.mode === 'random') {
      pill.style.display = 'inline-flex';
      pill.className = 'mode-pill random';
      pill.innerHTML = `${I ? I.svg('shuffle', 'ib-icon-sm') : ''} Random Practice`;
      const showNudge = Boolean(dailyId && !isTodayDailyCompleted(state.classSlug) && !isDailyNudgeDismissedToday());
      if (!showNudge) {
        banner.style.display = 'none';
        banner.innerHTML = '';
        return;
      }
      banner.style.display = 'flex';
      banner.className = 'daily-banner daily-nudge';
      banner.innerHTML = `
        <div class="daily-nudge-body">
          <span class="daily-nudge-text">Today's daily isn't finished yet</span>
          <button type="button" class="daily-nudge-link" id="banner-goto-daily">
            Go to Daily ${I ? I.svg('arrow-right', 'ib-icon-sm') : '→'}
          </button>
        </div>
        <button type="button" class="daily-nudge-close" id="banner-dismiss-daily" title="Dismiss for today" aria-label="Dismiss daily reminder for today">
          ${I ? I.svg('x', 'ib-icon-sm') : '✕'}
        </button>
      `;
      const gotoBtn = document.getElementById('banner-goto-daily');
      if (gotoBtn) {
        gotoBtn.addEventListener('click', () => {
          state.mode = 'daily';
          state.dailyDate = state.today;
          state.filters.topics.clear();
          state.filters.type = 'all';
          state.filters.difficulty = 'all';
          state.filters.status = 'all';
          state.filters.search = '';
          syncFilterControls();
          selectQuestion(dailyId);
        });
      }
      const dismissBtn = document.getElementById('banner-dismiss-daily');
      if (dismissBtn) {
        dismissBtn.addEventListener('click', dismissDailyNudgeToday);
      }
    } else {
      pill.style.display = 'none';
      banner.style.display = 'none';
    }
  }

  function renderRail() {
    const list = getFilteredQuestions();
    const hiddenArchived = getHiddenArchivedCount();
    const rail = document.getElementById('rail-list');
    const activeAll = state.questions.filter((q) => !q.archived);
    const total = activeAll.length || state.questions.length;
    const solvedCount = (activeAll.length ? activeAll : state.questions).filter((q) => isSolved(state.classSlug, q.id)).length;
    const starredCount = state.questions.filter((q) => isStarred(state.classSlug, q.id)).length;
    document.getElementById('rail-progress').textContent = `${solvedCount} / ${total} solved`;

    const starFilterBtn = document.getElementById('btn-filter-starred');
    const starFilterLbl = document.getElementById('starred-filter-label');
    if (starFilterBtn && starFilterLbl) {
      starFilterBtn.classList.toggle('active', state.filters.starredOnly);
      starFilterBtn.setAttribute('aria-pressed', state.filters.starredOnly ? 'true' : 'false');
      starFilterLbl.innerHTML = `${I ? I.svg('star', 'ib-icon-sm') : '★'} Starred Questions (${starredCount})`;
    }

    const totalArchivedInClass = state.questions.filter((q) => q.archived).length;
    const archBtn = document.getElementById('btn-toggle-archived');
    const archLbl = document.getElementById('archive-toggle-label');
    if (archBtn && archLbl) {
      if (totalArchivedInClass > 0) {
        archBtn.style.display = 'block';
        archBtn.classList.toggle('active', state.filters.showArchived);
        archBtn.setAttribute('aria-pressed', state.filters.showArchived ? 'true' : 'false');
        archLbl.innerHTML = state.filters.showArchived
          ? `${I ? I.svg('archive', 'ib-icon-sm') : ''} Showing Archived Secondary (${totalArchivedInClass}) — Hide`
          : `${I ? I.svg('archive', 'ib-icon-sm') : ''} Show Archived Secondary (${totalArchivedInClass})`;
      } else {
        archBtn.style.display = 'none';
      }
    }

    if (!list.length) {
      const emptyMsg = state.filters.starredOnly
        ? 'No starred questions in this class yet.'
        : 'No questions match these filters.';
      rail.innerHTML = `<div class="rail-empty">${emptyMsg}</div>` +
        (hiddenArchived > 0
          ? `<button type="button" class="rail-archive-hint" id="rail-show-archived-btn">${I ? I.svg('archive', 'ib-icon-sm') : ''} ${hiddenArchived} archived secondary ${hiddenArchived === 1 ? 'question matches' : 'questions match'} — Click to show</button>`
          : '');
      const hintBtn = document.getElementById('rail-show-archived-btn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          state.filters.showArchived = true;
          syncFilterControls();
          renderRail();
          renderStage();
        });
      }
      return;
    }

    const dailyId = getTodayDailyId(state.classSlug);
    const archivedInList = list.filter((q) => q.archived).length;
    let dividerInserted = false;
    let html = '';

    list.forEach((q) => {
      if (q.archived && !dividerInserted) {
        dividerInserted = true;
        html += `<div class="rail-divider"><span>Archived · Secondary</span><span>${archivedInList}</span></div>`;
      }
      const active = q.id === state.activeQuestionId;
      const solved = isSolved(state.classSlug, q.id);
      const starred = isStarred(state.classSlug, q.id);
      const isDaily = q.id === dailyId;
      const fmt = getQuestionFormatBadge(q);
      const subParts = [
        q.topicCode,
        fmt.shortLabel,
        q.totalMarks ? `${q.totalMarks}m` : ''
      ].filter(Boolean);
      html += `
        <button type="button" class="rail-item ${active ? 'active' : ''} ${q.archived ? 'is-archived' : ''}" data-qid="${M.escapeHtml(q.id)}">
          <span class="rail-check ${solved ? 'solved' : ''}">${solved ? '✓' : ''}</span>
          <span class="rail-meta">
            <span class="rail-title-row">
              <span class="rail-title">${M.escapeHtml(q.label)}</span>
              ${starred ? `<span class="rail-star" title="Starred question">${I ? I.svg('star', 'ib-icon-xs') : '★'}</span>` : ''}
            </span>
            <span class="rail-sub">
              <span>${M.escapeHtml(subParts.join(' · '))}</span>
              ${!q.pdfUrl && q.difficulty && q.difficulty !== 'unrated' ? `<span class="diff-badge ${M.escapeHtml(q.difficulty)}">${M.escapeHtml(q.difficulty)}</span>` : ''}
              ${isDaily ? '<span class="diff-badge daily-tag">Daily</span>' : ''}
            </span>
          </span>
        </button>
      `;
    });

    if (hiddenArchived > 0) {
      html += `<button type="button" class="rail-archive-hint" id="rail-show-archived-btn">${hiddenArchived} archived ${hiddenArchived === 1 ? 'question' : 'questions'} hidden — Show</button>`;
    }

    rail.innerHTML = html;

    const hintBtn = document.getElementById('rail-show-archived-btn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        state.filters.showArchived = true;
        syncFilterControls();
        renderRail();
        renderStage();
      });
    }

    rail.querySelectorAll('.rail-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.qid;
        if (nextId === getTodayDailyId(state.classSlug)) {
          state.mode = 'daily';
          state.dailyDate = state.today;
        } else {
          state.mode = 'bank';
        }
        selectQuestion(nextId);
      });
    });
  }

  function renderMcqHtml(padKey, part) {
    if (!part.options || !part.options.length) return '';
    const saved = state.mcqAnswers[padKey] || null;
    const chosen = saved ? saved.choice : '';
    const checked = Boolean(saved && saved.checked);
    const correctKey = String(part.correctOption || '').trim().toUpperCase();

    const optsHtml = part.options
      .map((opt) => {
        const key = String(opt.key || '').trim().toUpperCase();
        let cls = 'mcq-option';
        if (checked) {
          if (key === correctKey) cls += ' correct';
          else if (key === chosen && key !== correctKey) cls += ' wrong';
        } else if (key === chosen) {
          cls += ' selected';
        }
        return `
          <button type="button" class="${cls}" data-mcq-choice="${M.escapeHtml(key)}" ${checked ? 'disabled' : ''}>
            <span class="mcq-key">${M.escapeHtml(key)}</span>
            <span class="mcq-opt-body">${M.formatRichText(opt.text)}</span>
          </button>
        `;
      })
      .join('');

    let fbCls = 'mcq-feedback';
    let fbText = '';
    if (checked && chosen) {
      if (chosen === correctKey) {
        fbCls += ' show ok';
        fbText = `✓ Correct! Option ${correctKey} is right.`;
      } else {
        fbCls += ' show bad';
        fbText = `✗ You selected ${chosen} — the correct answer is ${correctKey}. Reveal the steps below to see why.`;
      }
    }

    return `
      <div class="mcq-box" data-mcq-box data-mcq-key="${M.escapeHtml(padKey)}" data-mcq-correct="${M.escapeHtml(correctKey)}">
        <div class="mcq-options">${optsHtml}</div>
        <div class="mcq-actions">
          <button type="button" class="btn btn-primary" data-mcq-check ${!chosen || checked ? 'disabled' : ''}>Check Answer</button>
          <button type="button" class="btn" data-mcq-reset ${!chosen ? 'disabled' : ''}>Reset Choice</button>
          <span class="${fbCls}" data-mcq-feedback>${M.escapeHtml(fbText)}</span>
        </div>
      </div>
    `;
  }

  function resolveDrawConfig(part, allowInference = true) {
    if (part.drawCanvas && typeof part.drawCanvas === 'object') {
      return {
        mode: part.drawCanvas.mode || 'graph',
        xLabel: part.drawCanvas.xLabel || 'x',
        yLabel: part.drawCanvas.yLabel || 'y',
        xMin: part.drawCanvas.xMin ?? -5,
        xMax: part.drawCanvas.xMax ?? 5,
        xStep: part.drawCanvas.xStep ?? 1,
        yMin: part.drawCanvas.yMin ?? -5,
        yMax: part.drawCanvas.yMax ?? 5,
        yStep: part.drawCanvas.yStep ?? 1,
        points: part.drawCanvas.points || [],
        backgroundImage: part.drawCanvas.backgroundImage || ''
      };
    }
    if (!allowInference || (part.options && part.options.length)) return null;
    const ct = (part.commandTerm || '').toLowerCase();
    const pr = (part.prompt || '').toLowerCase();
    const isDraw =
      ['draw', 'sketch', 'plot', 'construct', 'draw and label', 'sketch and label'].some((w) => ct === w || ct.startsWith(w)) ||
      /(draw (a|the|an)|sketch (a|the|on)|plot (the|these)|free-body|free body|on the axes|on the grid)/.test(pr);
    if (!isDraw) return null;
    const isFbdOrSketch = /(free-body|free body|diagram|circuit|ray|wave)/.test(pr) && !/(graph|plot|axes|curve|sketch the graph|line of best fit)/.test(pr);
    return {
      mode: isFbdOrSketch ? 'sketch' : 'graph',
      xLabel: 'x',
      yLabel: 'y',
      xMin: -5,
      xMax: 5,
      xStep: 1,
      yMin: -5,
      yMax: 5,
      yStep: 1,
      points: [],
      backgroundImage: ''
    };
  }

  function renderDrawCanvasHtml(padKey, cfg, assetBase) {
    if (!cfg) return '';
    const bgUrl = cfg.backgroundImage
      ? cfg.backgroundImage.startsWith('/') ? cfg.backgroundImage : `${assetBase}${cfg.backgroundImage}`
      : '';
    const cfgJson = M.escapeHtml(JSON.stringify({ ...cfg, backgroundImage: bgUrl }));
    const isGraph = cfg.mode === 'graph';
    return `
      <div class="draw-pad" data-draw-pad data-draw-key="${M.escapeHtml(padKey)}" data-draw-cfg="${cfgJson}">
        <div class="draw-toolbar">
          <div class="draw-tools-group">
            <button type="button" class="draw-tool-btn active" data-tool="pen" title="Pen" aria-label="Pen">${I ? I.svg('pencil', 'ib-icon-sm') : ''}<span class="draw-btn-label"> Pen</span></button>
            <button type="button" class="draw-tool-btn" data-tool="line" title="Line" aria-label="Line">${I ? I.svg('ruler', 'ib-icon-sm') : ''}<span class="draw-btn-label"> Line</span></button>
            <button type="button" class="draw-tool-btn" data-tool="arrow" title="Arrow" aria-label="Arrow">${I ? I.svg('arrow-up-right', 'ib-icon-sm') : '↗'}<span class="draw-btn-label"> Arrow</span></button>
            <button type="button" class="draw-tool-btn" data-tool="point" title="Plot Point" aria-label="Plot Point">${I ? I.svg('point', 'ib-icon-sm') : '⊕'}<span class="draw-btn-label"> Point</span></button>
            <button type="button" class="draw-tool-btn" data-tool="label" title="Text Label" aria-label="Text Label">${I ? I.svg('type', 'ib-icon-sm') : 'T'}<span class="draw-btn-label"> Label</span></button>
          </div>
          <div class="draw-toolbar-secondary">
            <div class="draw-colors-group">
              <button type="button" class="draw-color-dot active" data-color="#2563eb" style="background:#2563eb;" title="Blue" aria-label="Blue"></button>
              <button type="button" class="draw-color-dot" data-color="#dc2626" style="background:#dc2626;" title="Red" aria-label="Red"></button>
              <button type="button" class="draw-color-dot" data-color="#059669" style="background:#059669;" title="Green" aria-label="Green"></button>
              <button type="button" class="draw-color-dot" data-color="ink" style="background:#57534e;" title="Ink" aria-label="Ink"></button>
            </div>
            <div class="draw-actions-group">
              <button type="button" class="draw-tool-btn" data-draw-act="undo" title="Undo" aria-label="Undo">${I ? I.svg('undo', 'ib-icon-sm') : '↩'}<span class="draw-btn-label"> Undo</span></button>
              <button type="button" class="draw-tool-btn" data-draw-act="redo" title="Redo" aria-label="Redo">${I ? I.svg('redo', 'ib-icon-sm') : '↪'}<span class="draw-btn-label"> Redo</span></button>
              <button type="button" class="draw-tool-btn" data-draw-act="clear" title="Clear canvas" aria-label="Clear canvas">${I ? I.svg('trash', 'ib-icon-sm') : ''}<span class="draw-btn-label"> Clear</span></button>
            </div>
          </div>
        </div>
        <div class="draw-canvas-wrap">
          <canvas class="draw-canvas" width="640" height="${isGraph ? 380 : 300}"></canvas>
        </div>
      </div>
    `;
  }

  function renderPartHtml(q, part, pIdx) {
    const steps = part.steps || [];
    const padKey = `${q.id}::${pIdx}`;
    const savedPad = state.scratchpads[padKey] || '';
    const cmdDef = COMMAND_TERMS[part.commandTerm] || 'IB exam command term.';
    const msBullets = (part.markscheme || []).map((pt) => `<li>${M.formatRichText(pt)}</li>`).join('');
    const hasMs = Boolean(msBullets || part.examinerNotes);
    const hasMcq = Boolean(part.options && part.options.length);
    const drawCfg = resolveDrawConfig(part, !['computer-science', 'math-ai'].includes(q.classSlug));

    return `
      <section class="part-card">
        <div class="q-header">
          <div class="q-prompt-wrap">
            ${part.part ? `<span class="q-part-label">${M.escapeHtml(part.part)}</span>` : ''}
            ${part.commandTerm ? `<span class="cmd-pill" title="${M.escapeHtml(cmdDef)}">${M.escapeHtml(part.commandTerm)}</span>` : ''}
            <span>${M.formatRichText(part.prompt)}</span>
          </div>
          ${part.marks ? `<span class="marks-badge">[${part.marks} ${part.marks === 1 ? 'mark' : 'marks'}]</span>` : ''}
        </div>

        ${part.context ? `<div class="context-box">${M.formatRichText(part.context)}</div>` : ''}
        ${part.table ? `<div class="practice-table">${renderTableHtml(part.table)}</div>` : ''}
        ${renderPracticeCode(part.code)}
        ${renderMediaHtml(part.media, q.assetBase)}

        ${drawCfg ? renderDrawCanvasHtml(padKey, drawCfg, q.assetBase) : ''}

        ${
          hasMcq
            ? renderMcqHtml(padKey, part)
            : `<textarea class="student-scratchpad" data-pad-key="${M.escapeHtml(padKey)}" placeholder="Jot down your working or key bullet points before revealing the steps...">${M.escapeHtml(savedPad)}</textarea>`
        }

        <div class="stepper-box" data-stepper data-revealed="0" data-total="${steps.length}">
          <div class="stepper-controls">
            <span class="stepper-status" data-stepper-status>Showing 0 of ${steps.length} steps</span>
            <div class="stepper-btns">
              <button type="button" class="btn btn-primary" data-step-action="next">Reveal Next Step →</button>
              <button type="button" class="btn" data-step-action="all">Reveal All</button>
              <button type="button" class="btn" data-step-action="reset">Hide Steps</button>
            </div>
          </div>
          <div class="stepper-steps empty-steps" data-steps-container>
            ${steps
              .map(
                (st, sIdx) => `
              <div class="step-row hidden-step" data-step-idx="${sIdx}">
                <div class="step-head">
                  <span class="step-badge">Step ${sIdx + 1}: ${M.formatRichText(st.label)}</span>
                  ${st.markTag ? `<span class="step-mark-tag">${M.escapeHtml(st.markTag)}</span>` : ''}
                </div>
                ${st.explanation ? `<div>${M.formatRichText(st.explanation)}</div>` : ''}
                ${st.math ? M.renderBlock(st.math) : ''}
                ${renderPracticeCode(st.code)}
                ${(st.sources || []).filter((source) => source.url.startsWith('https://')).map((source) =>
                  `<div><a href="${M.escapeHtml(source.url)}" target="_blank" rel="noopener">${M.escapeHtml(source.label)}</a></div>`
                ).join('')}
                ${renderMediaHtml(st.media, q.assetBase)}
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        ${
          hasMs
            ? `
          <div class="ms-wrap">
            <button type="button" class="btn btn-accent" data-toggle-ms="ms-${pIdx}">${I ? I.svg('clipboard', 'ib-icon-sm') : ''} Official Markscheme &amp; Notes</button>
            <div class="ms-panel" id="ms-${pIdx}">
              ${msBullets ? `<div class="ms-title">Official Markscheme Points</div><ul class="ms-list">${msBullets}</ul>` : ''}
              ${part.examinerNotes ? `<div class="examiner-note"><strong>${I ? I.svg('lightbulb', 'ib-icon-sm') : ''} Examiner Tip:</strong> ${M.formatRichText(part.examinerNotes)}</div>` : ''}
            </div>
          </div>
        `
            : ''
        }
      </section>
    `;
  }

  async function renderStage() {
    const stage = document.getElementById('question-stage');
    const list = getFilteredQuestions();

    if (!state.questions.length) {
      stage.innerHTML = `
        <div class="empty-state">
          <h2>No past papers in ${M.escapeHtml(state.classInfo ? state.classInfo.name : 'this class')} yet</h2>
          <p>Questions added to this subject's past paper bank will appear here.</p>
          <p style="margin-top:16px;"><a href="/" class="btn btn-primary" style="text-decoration:none;">← Return to Hub</a></p>
        </div>
      `;
      updateBottomBar(null, list);
      renderDailyBanner();
      refreshPinnedBoxOnStage();
      return;
    }

    let q = list.find((x) => x.id === state.activeQuestionId);
    if (!q && list.length) {
      q = list[0];
      state.activeQuestionId = q.id;
    } else if (!q) {
      stage.innerHTML = `
        <div class="empty-state">
          <h2>No matching questions</h2>
          <p>Adjust or clear your topic, difficulty, or status filters on the left to view questions.</p>
        </div>
      `;
      updateBottomBar(null, list);
      renderDailyBanner();
      refreshPinnedBoxOnStage();
      return;
    }

    const solved = isSolved(state.classSlug, q.id);
    const hasInlineParts = Boolean(q.parts?.length);
    const sideBySide = !hasInlineParts && q.pdfUrl?.startsWith('/past-papers/pdf-library/files/')
      && q.markschemeUrl?.startsWith('/past-papers/pdf-library/files/');
    const fmt = getQuestionFormatBadge(q);
    const subtopicPills = (q.subtopics || [])
      .map((st) => {
        const activeTag = state.filters.tag && state.filters.tag.toLowerCase() === String(st).toLowerCase();
        return `<button type="button" class="pill tag-pill ${activeTag ? 'active-tag' : ''}" data-tag-pill="${M.escapeHtml(st)}" title="Filter by tag: ${M.escapeHtml(st)}">${M.escapeHtml(st)}</button>`;
      })
      .join('');

    stage.innerHTML = `
      <div class="q-top-head">
        <div class="q-eyebrow-row">
          <div class="q-eyebrow-meta">
            <span class="q-eyebrow-topic"><span class="q-topic-code">${M.escapeHtml(q.topicCode)}</span><span class="q-topic-title"> · ${M.escapeHtml(q.topicTitle)}</span></span>
            <span class="q-meta-fmt"><span aria-hidden="true">·</span> <span>${M.escapeHtml(fmt.longLabel)}</span></span>
            ${q.totalMarks ? `<span class="q-meta-marks"><span aria-hidden="true">·</span> <span>${q.totalMarks} ${q.totalMarks === 1 ? 'mark' : 'marks'}</span></span>` : ''}
          </div>
          <div class="q-eyebrow-badges">
            ${!q.pdfUrl && q.difficulty && q.difficulty !== 'unrated' ? `<span class="diff-badge ${M.escapeHtml(q.difficulty)}">${M.escapeHtml(q.difficulty === 'hl' ? 'HL' : q.difficulty === 'sl' ? 'SL' : q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1))}</span>` : ''}
            ${q.archived ? '<span class="diff-badge archived-tag">Archived</span>' : ''}
            ${solved ? '<span class="pill solved-pill">✓ Solved</span>' : ''}
            ${hasInlineParts || q.context || q.stem ? `<button type="button" class="q-copy-btn" id="btn-copy-question" title="Copy question as text" aria-label="Copy question as text">${I ? I.svg('copy', 'ib-icon-sm') : 'Copy'}</button>` : ''}
          </div>
        </div>
        <h1 class="q-title">${M.escapeHtml(q.label)}</h1>
        ${q.source ? `<div class="q-source">${M.escapeHtml(q.source)}</div>` : ''}
        ${subtopicPills ? `<div class="q-top-pills">${subtopicPills}</div>` : ''}
      </div>

      ${
        q.archived
          ? `<div class="archive-banner"><strong>Archived Secondary Practice:</strong> ${M.escapeHtml(q.archiveNote || 'Non-past-paper practice question kept for optional extra revision.')}</div>`
          : ''
      }

      ${
        q.context || q.table || q.code || (q.media && q.media.length)
          ? `
        <div class="context-box">
          ${q.context ? `<div>${M.formatRichText(q.context)}</div>` : ''}
          ${q.table ? `<div class="practice-table">${renderTableHtml(q.table)}</div>` : ''}
          ${renderPracticeCode(q.code)}
          ${renderMediaHtml(q.media, q.assetBase)}
        </div>
      `
          : ''
      }

      ${hasInlineParts ? q.parts.map((part, idx) => renderPartHtml(q, part, idx)).join('') : ''}
      ${q.pdfUrl ? `
        <div class="context-box practice-references">
          ${hasInlineParts ? '<strong>Reference PDFs</strong>' : ''}
          <div class="q-top-pills">
            ${sideBySide ? (() => {
              const pMatch = q.pdfUrl.match(/#page=(\d+)/);
              const mMatch = q.markschemeUrl.match(/#page=(\d+)/);
              const sideUrl = `/past-papers/pdf-library/viewer.html?paper=${encodeURIComponent(q.pdfUrl.split('#')[0])}&markscheme=${encodeURIComponent(q.markschemeUrl.split('#')[0])}${pMatch ? `&paperPage=${pMatch[1]}` : ''}${mMatch ? `&msPage=${mMatch[1]}` : ''}&title=${encodeURIComponent(q.label || 'PDF Practice')}`;
              return `<a class="icon-btn accent-btn" href="${M.escapeHtml(sideUrl)}">Side-by-Side Practice</a>`;
            })() : ''}
            <a class="icon-btn ${sideBySide || hasInlineParts ? '' : 'accent-btn'}" href="${M.escapeHtml(q.pdfUrl)}" target="_blank" rel="noopener">Open Question PDF</a>
            ${q.markschemeUrl ? `<a class="icon-btn" href="${M.escapeHtml(q.markschemeUrl)}" target="_blank" rel="noopener">Open Markscheme</a>` : ''}
            ${q.caseStudyUrl ? `<a class="icon-btn" href="${M.escapeHtml(q.caseStudyUrl)}" target="_blank" rel="noopener">Open Case Study</a>` : ''}
          </div>
          ${hasInlineParts ? '' : '<p>Work the question in the PDF, then mark it as solved here.</p>'}
        </div>
      ` : ''}
    `;

    bindStageInteractions(stage);
    await hydrateInlineSvgs(stage);
    updateBottomBar(q, list);
    renderDailyBanner();
    refreshPinnedBoxOnStage();
    renderBookletDrawer();
    document.getElementById('stage-scroll').scrollTop = 0;
  }

  function getCurrentBooklet() {
    const map = window.IB_DATA_BOOKLETS || {};
    return map[state.classSlug] || null;
  }

  function getBookletItemMap(booklet) {
    const byId = new Map();
    if (!booklet) return byId;
    (booklet.sections || []).forEach((sec) => {
      (sec.items || []).forEach((it) => byId.set(it.id, it));
    });
    return byId;
  }

  function getPinnedIdsForQuestion(qid) {
    if (!qid) return [];
    const arr = state.pinnedFormulae[qid];
    return Array.isArray(arr) ? arr : [];
  }

  function togglePinFormula(qid, formulaId) {
    if (!qid || !formulaId) return;
    const current = getPinnedIdsForQuestion(qid);
    const idx = current.indexOf(formulaId);
    if (idx === -1) {
      state.pinnedFormulae[qid] = [...current, formulaId];
    } else {
      const next = current.filter((id) => id !== formulaId);
      if (next.length) state.pinnedFormulae[qid] = next;
      else delete state.pinnedFormulae[qid];
    }
    savePinnedFormulae();
    refreshPinnedBoxOnStage();
    renderBookletDrawer();
  }

  function renderPinnedFormulaeBox(q) {
    if (!q) return '';
    const booklet = getCurrentBooklet();
    const pinnedIds = getPinnedIdsForQuestion(q.id);
    if (!booklet || !pinnedIds.length) return '';
    const itemMap = getBookletItemMap(booklet);
    const items = pinnedIds.map((id) => itemMap.get(id)).filter(Boolean);
    if (!items.length) return '';

    const collapsed = state.pinnedBarCollapsed;
    const pinIcon = I ? I.svg('pin', 'ib-icon-sm') : '';
    const xIcon = I ? I.svg('x', 'ib-icon-xs') : '✕';
    const chevIcon = I ? I.svg('chevron-down', 'ib-icon-xs') : '▾';

    return `
      <div class="pinned-formulae-box ${collapsed ? 'is-collapsed' : ''}" id="pinned-formulae-box">
        <div class="pinned-formulae-head">
          <span class="pinned-formulae-title">${pinIcon}<span>Pinned Formulae (${items.length})</span></span>
          <div class="pinned-formulae-actions">
            <button type="button" class="tp-bar-btn pinned-open-booklet-btn">Data Booklet</button>
            <button type="button" class="pinned-collapse-btn" id="btn-pinned-collapse" aria-expanded="${collapsed ? 'false' : 'true'}" title="${collapsed ? 'Expand pinned formulae' : 'Collapse pinned formulae'}">
              ${chevIcon}
            </button>
          </div>
        </div>
        <div class="pinned-formulae-list" ${collapsed ? 'hidden' : ''}>
          ${items
            .map(
              (it) => `
            <div class="pinned-formula-chip">
              <div class="pinned-formula-meta">
                <span class="pinned-formula-lbl">${M.escapeHtml(it.label)}${it.note ? ` · ${M.escapeHtml(it.note)}` : ''}</span>
                <span class="pinned-formula-expr">${M.formatRichText(it.formula)}</span>
              </div>
              <button type="button" class="pinned-unpin-btn" data-unpin-id="${M.escapeHtml(it.id)}" title="Unpin formula" aria-label="Unpin ${M.escapeHtml(it.label)}">${xIcon}</button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function refreshPinnedBoxOnStage() {
    const bar = document.getElementById('pinned-formulae-bar');
    if (!bar) return;
    const q = state.questions.find((x) => x.id === state.activeQuestionId);
    const html = renderPinnedFormulaeBox(q);
    if (html) {
      bar.innerHTML = html;
      bar.hidden = false;
      bindPinnedBoxInteractions(bar);
    } else {
      bar.innerHTML = '';
      bar.hidden = true;
    }
  }

  function bindPinnedBoxInteractions(container) {
    container.querySelectorAll('.pinned-unpin-btn').forEach((btn) => {
      btn.addEventListener('click', () => togglePinFormula(state.activeQuestionId, btn.dataset.unpinId));
    });
    container.querySelectorAll('.pinned-open-booklet-btn').forEach((btn) => {
      btn.addEventListener('click', () => setBookletOpen(true));
    });
    const colBtn = container.querySelector('#btn-pinned-collapse');
    if (colBtn) {
      colBtn.addEventListener('click', () => {
        state.pinnedBarCollapsed = !state.pinnedBarCollapsed;
        refreshPinnedBoxOnStage();
      });
    }
  }

  function setBookletExpandedPhone(expanded) {
    state.bookletExpandedPhone = Boolean(expanded);
    const drawer = document.getElementById('booklet-drawer');
    const expBtn = document.getElementById('booklet-expand');
    if (drawer) drawer.classList.toggle('phone-expanded', state.bookletExpandedPhone);
    if (expBtn) {
      expBtn.setAttribute('aria-pressed', state.bookletExpandedPhone ? 'true' : 'false');
      expBtn.setAttribute('aria-label', state.bookletExpandedPhone ? 'Return Data Booklet to split height' : 'Expand Data Booklet');
      expBtn.textContent = state.bookletExpandedPhone ? 'Split' : 'Expand';
    }
  }

  function setBookletOpen(open) {
    state.bookletOpen = Boolean(open);
    const drawer = document.getElementById('booklet-drawer');
    const btn = document.getElementById('btn-data-booklet');
    const shell = document.getElementById('app');
    if (drawer) {
      drawer.classList.toggle('open', state.bookletOpen);
      drawer.setAttribute('aria-hidden', state.bookletOpen ? 'false' : 'true');
    }
    if (shell) shell.classList.toggle('booklet-open', state.bookletOpen);
    document.body.classList.toggle('booklet-open', state.bookletOpen);
    if (btn) {
      btn.setAttribute('aria-expanded', state.bookletOpen ? 'true' : 'false');
      btn.classList.toggle('active', state.bookletOpen);
    }
    if (!state.bookletOpen) {
      setBookletExpandedPhone(false);
    } else {
      renderBookletDrawer();
    }
  }

  function renderPeriodicTableHtml(sec, pinnedSet, query, qid) {
    const els = sec.elements || [];
    const byPos = new Map();
    els.forEach((e) => byPos.set(`${e.p}-${e.g}`, e));

    function cellHtml(el) {
      if (!el) return '<div class="pt-empty"></div>';
      const isPinned = pinnedSet.has(el.id);
      const matches = !query || el.sym.toLowerCase().includes(query) || el.name.toLowerCase().includes(query) || String(el.z) === query;
      return `
        <button type="button" class="pt-cell ${isPinned ? 'pinned' : ''} ${query && matches ? 'match' : ''} ${query && !matches ? 'dim' : ''}"
          data-pt-pin="${M.escapeHtml(el.id)}"
          title="${M.escapeHtml(el.name)} (${M.escapeHtml(el.sym)}, Z=${el.z}, Ar=${M.escapeHtml(el.ar)})${qid ? ' — Click to pin' : ''}"
          ${qid ? '' : 'disabled'}>
          <span class="pt-z">${el.z}</span>
          <span class="pt-sym">${M.escapeHtml(el.sym)}</span>
          <span class="pt-ar">${M.escapeHtml(el.ar)}</span>
        </button>
      `;
    }

    let mainRows = '';
    for (let p = 1; p <= 7; p++) {
      for (let g = 1; g <= 18; g++) {
        mainRows += cellHtml(byPos.get(`${p}-${g}`));
      }
    }
    let fRows = '';
    for (let p of [8, 9]) {
      fRows += `<div class="pt-f-lbl">${p === 8 ? '†' : '‡'}</div>`;
      for (let g = 4; g <= 17; g++) {
        fRows += cellHtml(byPos.get(`${p}-${g}`));
      }
    }

    return `
      <div class="pt-scroll">
        <div class="pt-grid">${mainRows}</div>
        <div class="pt-f-grid">${fRows}</div>
        <div class="pt-legend">Click any element to pin its relative atomic mass (Ar) to this question.</div>
      </div>
    `;
  }

  function renderBookletDrawer() {
    const drawer = document.getElementById('booklet-drawer');
    if (!drawer) return;
    const booklet = getCurrentBooklet();
    const titleEl = document.getElementById('booklet-title');
    const subEl = document.getElementById('booklet-subtitle');
    const bodyEl = document.getElementById('booklet-body');
    const countEl = document.getElementById('booklet-pinned-count');
    const hintEl = document.getElementById('booklet-pin-hint');

    const qid = state.activeQuestionId;
    const pinnedSet = new Set(getPinnedIdsForQuestion(qid));
    if (countEl) countEl.textContent = String(pinnedSet.size);
    if (hintEl) {
      hintEl.textContent = qid
        ? 'Check any formula or data row to pin it to this question.'
        : 'Select a question to pin formulae to it.';
    }

    if (!booklet) {
      if (titleEl) titleEl.textContent = 'IB Data Booklet';
      if (subEl) subEl.textContent = 'No data booklet configured for this class';
      if (bodyEl) bodyEl.innerHTML = '<div class="rail-empty">No data booklet available for this subject.</div>';
      return;
    }

    if (titleEl) titleEl.textContent = booklet.title;
    if (subEl) subEl.textContent = booklet.subtitle;

    const query = state.bookletSearch.trim().toLowerCase();
    const pinnedOnly = state.bookletPinnedOnly;
    const forceOpen = Boolean(query || pinnedOnly);

    const sectionsHtml = (booklet.sections || [])
      .map((sec) => {
        const secMatchesTitle = query && sec.title.toLowerCase().includes(query);
        const allItems = sec.items || [];

        if (sec.display === 'periodic-table') {
          const matchingEls = (sec.elements || []).filter((e) => {
            if (pinnedOnly && !pinnedSet.has(e.id)) return false;
            if (!query || secMatchesTitle) return true;
            return e.sym.toLowerCase().includes(query) || e.name.toLowerCase().includes(query) || String(e.z) === query;
          });
          if (pinnedOnly && !matchingEls.length) return '';
          if (query && !secMatchesTitle && !matchingEls.length) return '';
          const isOpen = forceOpen || state.bookletOpenSections.has(sec.id) || Boolean(sec.defaultOpen);
          return `
            <details class="booklet-section" data-sec-id="${M.escapeHtml(sec.id)}" ${isOpen ? 'open' : ''}>
              <summary>
                <span>${M.escapeHtml(sec.title)}</span>
                <span class="booklet-section-count">118</span>
              </summary>
              ${renderPeriodicTableHtml(sec, pinnedSet, secMatchesTitle ? '' : query, qid)}
            </details>
          `;
        }

        const visibleItems = allItems.filter((it) => {
          if (it.hiddenFromList) return false;
          if (pinnedOnly && !pinnedSet.has(it.id)) return false;
          if (!query || secMatchesTitle) return true;
          const cellsText = Array.isArray(it.cells) ? it.cells.join(' ') : '';
          return (
            it.label.toLowerCase().includes(query) ||
            it.formula.toLowerCase().includes(query) ||
            cellsText.toLowerCase().includes(query)
          );
        });

        const hasSvgOnly = Boolean(sec.svg) && !allItems.length;
        if (hasSvgOnly) {
          if (pinnedOnly) return '';
          if (query && !secMatchesTitle) return '';
        } else if (!visibleItems.length) {
          return '';
        }

        const isOpen = forceOpen || state.bookletOpenSections.has(sec.id) || Boolean(sec.defaultOpen);
        const noteHtml = sec.note ? `<div class="booklet-sec-note">${M.formatRichText(sec.note)}</div>` : '';
        const svgHtml = sec.svg
          ? `<div class="booklet-svg-wrap" role="button" tabindex="0" data-booklet-zoom="${M.escapeHtml(sec.title)}" title="Click to enlarge diagram" aria-label="Enlarge ${M.escapeHtml(sec.title)}">${sec.svg}</div>`
          : '';

        let contentHtml = '';
        if (sec.display === 'table' && sec.columns) {
          const ths = sec.columns.map((c) => `<th>${M.escapeHtml(c)}</th>`).join('');
          const rows = visibleItems
            .map((it) => {
              const isPinned = pinnedSet.has(it.id);
              const tds = (it.cells || [])
                .map((c, cIdx) => {
                  if (cIdx === 0 && it.svg) {
                    return `<td class="bt-svg-col"><div class="booklet-nmr-wrap" role="button" tabindex="0" data-booklet-zoom="${M.escapeHtml(it.label)}" title="Click to enlarge structure" aria-label="Enlarge ${M.escapeHtml(it.label)}">${it.svg}</div></td>`;
                  }
                  return `<td>${M.formatRichText(c)}</td>`;
                })
                .join('');
              return `
                <tr class="${isPinned ? 'pinned' : ''}">
                  <td class="bt-pin-col">
                    <input type="checkbox" class="booklet-pin-cb" data-pin-id="${M.escapeHtml(it.id)}" ${isPinned ? 'checked' : ''} ${qid ? '' : 'disabled'} aria-label="Pin ${M.escapeHtml(it.label)}" />
                  </td>
                  ${tds}
                </tr>
              `;
            })
            .join('');
          contentHtml = `
            <div class="booklet-table-wrap">
              <table class="booklet-table">
                <thead><tr><th class="bt-pin-col"></th>${ths}</tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          `;
        } else if (visibleItems.length) {
          const itemsHtml = visibleItems
            .map((it) => {
              const isPinned = pinnedSet.has(it.id);
              return `
                <div class="booklet-item ${isPinned ? 'pinned' : ''}">
                  <label class="booklet-pin-label" title="${isPinned ? 'Unpin from current question' : 'Pin to current question'}">
                    <input type="checkbox" class="booklet-pin-cb" data-pin-id="${M.escapeHtml(it.id)}" ${isPinned ? 'checked' : ''} ${qid ? '' : 'disabled'} />
                  </label>
                  <div class="booklet-item-body">
                    <div class="booklet-item-head">
                      <span class="booklet-item-name">${M.escapeHtml(it.label)}</span>
                      ${it.note ? `<span class="booklet-hl-badge">${M.escapeHtml(it.note)}</span>` : ''}
                    </div>
                    <div class="booklet-item-formula">${M.formatRichText(it.formula)}</div>
                  </div>
                </div>
              `;
            })
            .join('');
          contentHtml = `<div class="booklet-items">${itemsHtml}</div>`;
        }

        const countLabel = hasSvgOnly ? 'Chart' : String(visibleItems.length);
        return `
          <details class="booklet-section" data-sec-id="${M.escapeHtml(sec.id)}" ${isOpen ? 'open' : ''}>
            <summary>
              <span>${M.escapeHtml(sec.title)}</span>
              <span class="booklet-section-count">${countLabel}</span>
            </summary>
            ${noteHtml}
            ${svgHtml}
            ${contentHtml}
          </details>
        `;
      })
      .filter(Boolean)
      .join('');

    bodyEl.innerHTML = sectionsHtml || '<div class="rail-empty">No matching formulae or data found.</div>';
    bodyEl.querySelectorAll('.booklet-pin-cb').forEach((cb) => {
      cb.addEventListener('change', () => togglePinFormula(state.activeQuestionId, cb.dataset.pinId));
    });
    bodyEl.querySelectorAll('[data-pt-pin]').forEach((btn) => {
      btn.addEventListener('click', () => togglePinFormula(state.activeQuestionId, btn.dataset.ptPin));
    });
    bodyEl.querySelectorAll('[data-booklet-zoom]').forEach((wrap) => {
      const openZoom = () => {
        const lb = document.getElementById('lightbox');
        const content = document.getElementById('lightbox-content');
        const caption = document.getElementById('lightbox-caption');
        if (!lb || !content || !caption) return;
        content.innerHTML = wrap.innerHTML;
        caption.textContent = wrap.dataset.bookletZoom || '';
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
      };
      wrap.addEventListener('click', openZoom);
      wrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openZoom();
        }
      });
    });
    bodyEl.querySelectorAll('.booklet-section[data-sec-id]').forEach((det) => {
      det.addEventListener('toggle', () => {
        if (forceOpen) return;
        const sid = det.dataset.secId;
        if (det.open) state.bookletOpenSections.add(sid);
        else state.bookletOpenSections.delete(sid);
      });
    });
  }

  function bindStageInteractions(stage) {
    bindPinnedBoxInteractions(stage);

    // Copy question as plain text
    const copyBtn = stage.querySelector('#btn-copy-question');
    if (copyBtn) {
      let resetTimer = null;
      copyBtn.addEventListener('click', async () => {
        const q = state.questions.find((x) => x.id === state.activeQuestionId);
        if (!q) return;
        const text = formatQuestionAsText(q);
        try {
          await copyTextToClipboard(text);
          copyBtn.classList.add('copied');
          copyBtn.title = 'Copied!';
          copyBtn.setAttribute('aria-label', 'Copied question as text');
          if (I) copyBtn.innerHTML = I.svg('check', 'ib-icon-sm');
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.title = 'Copy question as text';
            copyBtn.setAttribute('aria-label', 'Copy question as text');
            if (I) copyBtn.innerHTML = I.svg('copy', 'ib-icon-sm');
          }, 1800);
        } catch (err) {
          copyBtn.title = 'Could not copy';
        }
      });
    }

    // Scratchpads
    stage.querySelectorAll('.student-scratchpad').forEach((ta) => {
      ta.addEventListener('input', () => saveScratchpad(ta.dataset.padKey, ta.value));
    });

    // Interactive MCQ option pickers
    stage.querySelectorAll('[data-mcq-box]').forEach((box) => {
      const key = box.dataset.mcqKey;
      const correct = box.dataset.mcqCorrect;
      const optBtns = Array.from(box.querySelectorAll('[data-mcq-choice]'));
      const checkBtn = box.querySelector('[data-mcq-check]');
      const resetBtn = box.querySelector('[data-mcq-reset]');
      const fb = box.querySelector('[data-mcq-feedback]');

      function renderMcqState(entry) {
        const chosen = entry ? entry.choice : '';
        const checked = Boolean(entry && entry.checked);
        optBtns.forEach((btn) => {
          const k = btn.dataset.mcqChoice;
          btn.disabled = checked;
          btn.classList.remove('selected', 'correct', 'wrong');
          if (checked) {
            if (k === correct) btn.classList.add('correct');
            else if (k === chosen && k !== correct) btn.classList.add('wrong');
          } else if (k === chosen) {
            btn.classList.add('selected');
          }
        });
        checkBtn.disabled = !chosen || checked;
        resetBtn.disabled = !chosen;
        if (checked && chosen) {
          fb.className = `mcq-feedback show ${chosen === correct ? 'ok' : 'bad'}`;
          fb.textContent =
            chosen === correct
              ? `✓ Correct! Option ${correct} is right.`
              : `✗ You selected ${chosen} — the correct answer is ${correct}. Reveal the steps below to see why.`;
        } else {
          fb.className = 'mcq-feedback';
          fb.textContent = '';
        }
      }

      optBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cur = state.mcqAnswers[key];
          if (cur && cur.checked) return;
          const next = { choice: btn.dataset.mcqChoice, checked: false };
          saveMcqAnswer(key, next);
          renderMcqState(next);
        });
      });

      checkBtn.addEventListener('click', () => {
        const cur = state.mcqAnswers[key];
        if (!cur || !cur.choice) return;
        const next = { choice: cur.choice, checked: true };
        saveMcqAnswer(key, next);
        renderMcqState(next);
      });

      resetBtn.addEventListener('click', () => {
        saveMcqAnswer(key, null);
        renderMcqState(null);
      });
    });

    // Step-by-step steppers
    stage.querySelectorAll('[data-stepper]').forEach((box) => {
      const total = Number(box.dataset.total || 0);
      const statusEl = box.querySelector('[data-stepper-status]');
      const stepsContainer = box.querySelector('[data-steps-container]');
      const rows = Array.from(box.querySelectorAll('.step-row'));
      const nextBtn = box.querySelector('[data-step-action="next"]');

      function sync(revealed, highlightIdx) {
        box.dataset.revealed = String(revealed);
        statusEl.textContent = `Showing ${revealed} of ${total} ${total === 1 ? 'step' : 'steps'}`;
        stepsContainer.classList.toggle('empty-steps', revealed === 0);
        rows.forEach((r, idx) => {
          r.classList.toggle('hidden-step', idx >= revealed);
          r.classList.toggle('newly-revealed', idx === highlightIdx);
        });
        if (nextBtn) {
          nextBtn.disabled = revealed >= total;
          nextBtn.textContent = revealed >= total ? 'All Steps Revealed' : `Reveal Step ${revealed + 1} →`;
        }
      }

      sync(0, -1);

      box.querySelectorAll('[data-step-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cur = Number(box.dataset.revealed || 0);
          const act = btn.dataset.stepAction;
          if (act === 'next' && cur < total) {
            sync(cur + 1, cur);
            const targetRow = rows[cur];
            if (targetRow) {
              const scroller = document.getElementById('stage-scroll');
              if (scroller) {
                const rRect = targetRow.getBoundingClientRect();
                const sRect = scroller.getBoundingClientRect();
                if (rRect.bottom > sRect.bottom - 12 || rRect.top < sRect.top + 56) {
                  targetRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
              }
            }
          } else if (act === 'all') {
            sync(total, -1);
          } else if (act === 'reset') {
            sync(0, -1);
          }
        });
      });
    });

    // Clickable tag pills on question header
    stage.querySelectorAll('[data-tag-pill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tagVal = btn.dataset.tagPill;
        state.filters.tag = state.filters.tag.toLowerCase() === tagVal.toLowerCase() ? '' : tagVal;
        syncFilterControls();
        updateUrl();
        renderRail();
        renderStage();
      });
    });

    // Interactive Graph & Sketch Drawing Canvases
    stage.querySelectorAll('[data-draw-pad]').forEach(bindDrawCanvas);

    // Markscheme toggles
    stage.querySelectorAll('[data-toggle-ms]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(btn.dataset.toggleMs);
        if (panel) panel.classList.toggle('open');
      });
    });

    // Lightbox click-to-zoom on diagrams & images
    stage.querySelectorAll('.media-figure').forEach((fig) => {
      fig.addEventListener('click', async () => {
        const lb = document.getElementById('lightbox');
        const content = document.getElementById('lightbox-content');
        const caption = document.getElementById('lightbox-caption');
        const src = fig.dataset.zoomSrc;
        const isSvg = fig.dataset.zoomSvg === '1';
        caption.innerHTML = M.formatRichText(fig.dataset.zoomCap || '');
        if (isSvg) {
          content.innerHTML = svgCache.get(src) || '';
        } else {
          content.innerHTML = `<img src="${M.escapeHtml(src)}" alt="${M.escapeHtml(fig.dataset.zoomCap || 'Diagram')}" />`;
        }
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
      });
    });
  }

  function bindDrawCanvas(pad) {
    const key = pad.dataset.drawKey;
    const cfg = JSON.parse(pad.dataset.drawCfg || '{}');
    const canvas = pad.querySelector('canvas');
    const coordsEl = pad.querySelector('[data-draw-coords]');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const isGraph = cfg.mode === 'graph';
    const margin = isGraph
      ? (isPhoneUi() ? { l: 34, r: 12, t: 16, b: 26 } : { l: 48, r: 24, t: 24, b: 40 })
      : { l: 16, r: 16, t: 16, b: 16 };
    const plotW = W - margin.l - margin.r;
    const plotH = H - margin.t - margin.b;

    let items = Array.isArray(state.drawings[key]) ? [...state.drawings[key]] : [];
    let redoStack = [];
    let tool = 'pen';
    let color = '#2563eb';
    let drawing = false;
    let draft = null;
    let bgImg = null;

    if (cfg.backgroundImage) {
      const img = new Image();
      img.onload = () => {
        bgImg = img;
        redraw();
      };
      img.src = cfg.backgroundImage;
    }

    function toCanvasX(wx) {
      return margin.l + ((wx - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
    }
    function toCanvasY(wy) {
      return margin.t + (1 - (wy - cfg.yMin) / (cfg.yMax - cfg.yMin)) * plotH;
    }
    function toWorldX(cx) {
      return cfg.xMin + ((cx - margin.l) / plotW) * (cfg.xMax - cfg.xMin);
    }
    function toWorldY(cy) {
      return cfg.yMin + (1 - (cy - margin.t) / plotH) * (cfg.yMax - cfg.yMin);
    }

    function getCanvasPalette() {
      const isDark = theme === 'dark';
      const isWarm = document.documentElement.getAttribute('data-style') === 'warm';
      if (isWarm) {
        return isDark
          ? {
              bg: '#191714',
              grid: 'rgba(184, 176, 162, 0.14)',
              axis: '#c7bfb1',
              text: '#8c8477',
              ink: '#f2eee6'
            }
          : {
              bg: '#fffdf9',
              grid: 'rgba(120, 113, 108, 0.22)',
              axis: '#44403c',
              text: '#78716c',
              ink: '#1c1917'
            };
      }
      return isDark
        ? {
            bg: '#0f172a',
            grid: 'rgba(148, 163, 184, 0.16)',
            axis: '#cbd5e1',
            text: '#94a3b8',
            ink: '#f3f4f6'
          }
        : {
            bg: '#ffffff',
            grid: 'rgba(148, 163, 184, 0.28)',
            axis: '#334155',
            text: '#64748b',
            ink: '#111827'
          };
    }

    function resolveStrokeColor(c) {
      if (c === 'ink') return getCanvasPalette().ink;
      return c;
    }

    function drawArrowHead(x1, y1, x2, y2, col) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const len = 11;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - len * Math.cos(angle - Math.PI / 6), y2 - len * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - len * Math.cos(angle + Math.PI / 6), y2 - len * Math.sin(angle + Math.PI / 6));
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    function drawItem(it) {
      const col = resolveStrokeColor(it.color || '#2563eb');
      ctx.strokeStyle = col;
      ctx.fillStyle = col;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (it.type === 'pen' && it.pts && it.pts.length) {
        ctx.beginPath();
        ctx.moveTo(it.pts[0][0], it.pts[0][1]);
        for (let i = 1; i < it.pts.length; i++) ctx.lineTo(it.pts[i][0], it.pts[i][1]);
        ctx.stroke();
      } else if (it.type === 'line') {
        ctx.beginPath();
        ctx.moveTo(it.x1, it.y1);
        ctx.lineTo(it.x2, it.y2);
        ctx.stroke();
      } else if (it.type === 'arrow') {
        ctx.beginPath();
        ctx.moveTo(it.x1, it.y1);
        ctx.lineTo(it.x2, it.y2);
        ctx.stroke();
        drawArrowHead(it.x1, it.y1, it.x2, it.y2, col);
      } else if (it.type === 'point') {
        ctx.beginPath();
        ctx.moveTo(it.x - 5, it.y - 5);
        ctx.lineTo(it.x + 5, it.y + 5);
        ctx.moveTo(it.x + 5, it.y - 5);
        ctx.lineTo(it.x - 5, it.y + 5);
        ctx.stroke();
      } else if (it.type === 'label') {
        ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(it.text || '', it.x, it.y);
      }
    }

    function redraw() {
      const pal = getCanvasPalette();
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      if (bgImg) {
        const scale = Math.min(plotW / bgImg.width, plotH / bgImg.height);
        const dw = bgImg.width * scale;
        const dh = bgImg.height * scale;
        ctx.drawImage(bgImg, margin.l + (plotW - dw) / 2, margin.t + (plotH - dh) / 2, dw, dh);
      }

      if (isGraph) {
        const gridCol = pal.grid;
        const axisCol = pal.axis;
        const textCol = pal.text;
        ctx.font = '600 11px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';

        const xStep = cfg.xStep || 1;
        for (let gx = Math.ceil(cfg.xMin / xStep) * xStep; gx <= cfg.xMax + 1e-9; gx += xStep) {
          const px = toCanvasX(gx);
          ctx.beginPath();
          ctx.moveTo(px, margin.t);
          ctx.lineTo(px, margin.t + plotH);
          ctx.strokeStyle = gridCol;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = textCol;
          ctx.fillText(Number(gx.toFixed(2)), px, margin.t + plotH + 6);
        }

        const yStep = cfg.yStep || 1;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        for (let gy = Math.ceil(cfg.yMin / yStep) * yStep; gy <= cfg.yMax + 1e-9; gy += yStep) {
          const py = toCanvasY(gy);
          ctx.beginPath();
          ctx.moveTo(margin.l, py);
          ctx.lineTo(margin.l + plotW, py);
          ctx.strokeStyle = gridCol;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = textCol;
          ctx.fillText(Number(gy.toFixed(2)), margin.l - 6, py);
        }

        // Axes (at 0 if in range, else box edges)
        const ox = cfg.xMin <= 0 && cfg.xMax >= 0 ? toCanvasX(0) : margin.l;
        const oy = cfg.yMin <= 0 && cfg.yMax >= 0 ? toCanvasY(0) : margin.t + plotH;
        ctx.strokeStyle = axisCol;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(margin.l, oy);
        ctx.lineTo(margin.l + plotW, oy);
        ctx.moveTo(ox, margin.t);
        ctx.lineTo(ox, margin.t + plotH);
        ctx.stroke();

        // Axis labels
        ctx.fillStyle = axisCol;
        ctx.font = '700 12px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText(cfg.xLabel || 'x', margin.l + plotW, oy - 6);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(cfg.yLabel || 'y', ox + 6, margin.t);

        // Pre-plotted exam data points
        if (Array.isArray(cfg.points)) {
          cfg.points.forEach(([px, py]) => {
            const cx = toCanvasX(px);
            const cy = toCanvasY(py);
            ctx.beginPath();
            ctx.arc(cx, cy, 4, 0, Math.PI * 2);
            ctx.fillStyle = axisCol;
            ctx.fill();
          });
        }
      }

      items.forEach(drawItem);
      if (draft) drawItem(draft);
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return [
        ((e.clientX - rect.left) / rect.width) * W,
        ((e.clientY - rect.top) / rect.height) * H
      ];
    }

    canvas.addEventListener('pointerdown', (e) => {
      const [x, y] = getPos(e);
      if (tool === 'point') {
        redoStack = [];
        items.push({ type: 'point', x, y, color });
        saveDrawing(key, items);
        redraw();
        return;
      }
      if (tool === 'label') {
        const txt = window.prompt('Enter label text (e.g. T, mg, y = 2x):');
        if (txt && txt.trim()) {
          redoStack = [];
          items.push({ type: 'label', x, y, text: txt.trim(), color });
          saveDrawing(key, items);
          redraw();
        }
        return;
      }
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      redoStack = [];
      if (tool === 'pen') {
        draft = { type: 'pen', pts: [[x, y]], color };
      } else if (tool === 'line' || tool === 'arrow') {
        draft = { type: tool, x1: x, y1: y, x2: x, y2: y, color };
      }
      redraw();
    });

    canvas.addEventListener('pointermove', (e) => {
      const [x, y] = getPos(e);
      if (isGraph && coordsEl) {
        const wx = toWorldX(x);
        const wy = toWorldY(y);
        coordsEl.textContent = `(${wx.toFixed(1)}, ${wy.toFixed(1)})`;
      }
      if (!drawing || !draft) return;
      if (draft.type === 'pen') {
        draft.pts.push([x, y]);
      } else {
        draft.x2 = x;
        draft.y2 = y;
      }
      redraw();
    });

    function finishStroke() {
      if (!drawing || !draft) return;
      drawing = false;
      items.push(draft);
      draft = null;
      saveDrawing(key, items);
      redraw();
    }
    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);

    pad.querySelectorAll('[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tool = btn.dataset.tool;
        pad.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    pad.querySelectorAll('[data-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        color = btn.dataset.color;
        pad.querySelectorAll('[data-color]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    pad.querySelectorAll('[data-draw-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.drawAct;
        if (act === 'undo' && items.length) {
          redoStack.push(items.pop());
          saveDrawing(key, items);
          redraw();
        } else if (act === 'redo' && redoStack.length) {
          items.push(redoStack.pop());
          saveDrawing(key, items);
          redraw();
        } else if (act === 'clear') {
          if (items.length) {
            redoStack = [];
            items = [];
            saveDrawing(key, items);
            redraw();
          }
        }
      });
    });

    redraw();
  }

  function updateBottomBar(activeQ, list) {
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    const starBtn = document.getElementById('btn-toggle-star');
    const solveBtn = document.getElementById('btn-toggle-solved');
    const counter = document.getElementById('q-counter');

    if (!activeQ || !list.length) {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      if (starBtn) {
        starBtn.disabled = true;
        starBtn.classList.remove('is-starred');
        starBtn.setAttribute('aria-pressed', 'false');
        starBtn.innerHTML = `${I ? I.svg('star', 'ib-icon-sm') : '★'} <span class="btn-label">Star</span>`;
      }
      solveBtn.disabled = true;
      counter.textContent = '0 / 0';
      return;
    }

    const idx = list.findIndex((x) => x.id === activeQ.id);
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx < 0 || idx >= list.length - 1;
    const phone = isPhoneUi();
    counter.textContent = phone ? `${idx + 1}/${list.length}` : `Question ${idx + 1} / ${list.length}`;

    if (starBtn) {
      const starred = isStarred(state.classSlug, activeQ.id);
      starBtn.disabled = false;
      starBtn.classList.toggle('is-starred', starred);
      starBtn.setAttribute('aria-pressed', starred ? 'true' : 'false');
      starBtn.title = starred ? 'Remove from Starred Questions' : 'Add to Starred Questions';
      starBtn.innerHTML = `${I ? I.svg('star', 'ib-icon-sm') : '★'} <span class="btn-label">${starred ? 'Starred' : 'Star'}</span>`;
    }

    const solved = isSolved(state.classSlug, activeQ.id);
    solveBtn.disabled = false;
    solveBtn.classList.toggle('is-solved', solved);
    solveBtn.textContent = phone
      ? (solved ? '✓ Solved' : 'Mark Solved')
      : (solved ? '✓ Solved (Click to Undo)' : '✓ Mark Question as Solved');
  }

  function selectQuestion(qid) {
    state.activeQuestionId = qid;
    if (isPhoneUi()) setMobileRailOpen(false);
    updateUrl();
    renderRail();
    renderStage();
  }

  async function toggleStarred() {
    const q = state.questions.find((x) => x.id === state.activeQuestionId);
    if (!q) return;
    const currentlyStarred = isStarred(state.classSlug, q.id);
    const nextStarred = !currentlyStarred;

    const res = await fetch('/api/progress/star', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        classSlug: state.classSlug,
        questionId: q.id,
        starred: nextStarred,
        date: state.today
      })
    });
    if (res.ok) {
      state.progress = await res.json();
      const filtered = getFilteredQuestions();
      if (state.filters.starredOnly && !nextStarred && !filtered.some((x) => x.id === state.activeQuestionId)) {
        state.activeQuestionId = filtered.length ? filtered[0].id : '';
        updateUrl();
      }
      renderRail();
      renderStage();
    }
  }

  async function toggleSolved() {
    const q = state.questions.find((x) => x.id === state.activeQuestionId);
    if (!q) return;
    const currentlySolved = isSolved(state.classSlug, q.id);
    const nextSolved = !currentlySolved;

    const res = await fetch('/api/progress/solve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        classSlug: state.classSlug,
        questionId: q.id,
        solved: nextSolved,
        date: state.today,
        dailyDate: state.mode === 'daily' && state.dailyDate ? state.dailyDate : state.today
      })
    });
    if (res.ok) {
      state.progress = await res.json();
      renderRail();
      renderStage();
    }
  }

  async function openRandomQuestion() {
    const params = new URLSearchParams({
      class: state.classSlug,
      date: state.today
    });
    if (state.filters.topics.size > 0) params.set('topics', Array.from(state.filters.topics).join(','));
    if (usesPaperFilter()) {
      if (state.filters.paper && state.filters.paper !== 'all') params.set('paper', state.filters.paper);
      if (state.filters.section) params.set('section', state.filters.section);
    } else if (state.filters.type && state.filters.type !== 'all') {
      params.set('type', state.filters.type);
    }
    if (state.filters.tag) params.set('tag', state.filters.tag);
    if (state.activeQuestionId) params.set('exclude', state.activeQuestionId);

    const res = await fetch(`/api/past-papers/random?${params.toString()}`);
    if (!res.ok) return;
    const data = await res.json();
    state.mode = 'random';
    state.dailyDate = '';
    if (state.filters.status === 'solved' || state.filters.difficulty !== 'all') {
      state.filters.status = 'all';
      state.filters.difficulty = 'all';
      syncFilterControls();
    }
    selectQuestion(data.questionId);
  }

  function renderTypeFilterPills() {
    const wrap = document.getElementById('filter-type');
    if (!wrap) return;
    const isMathDual = Boolean(state.classInfo && state.classInfo.layout === 'math-dual');
    wrap.classList.toggle('math-pills', isMathDual);
    wrap.classList.toggle('math-ai-pills', state.classInfo?.layout === 'math-ai');
    if (usesPaperFilter()) {
      wrap.innerHTML = isMathDual
        ? `
          <button type="button" class="f-pill" data-paper="all" data-section="">All</button>
          <button type="button" class="f-pill" data-paper="paper1" data-section="past-paper">P1</button>
          <button type="button" class="f-pill" data-paper="paper2" data-section="past-paper">P2</button>
          <button type="button" class="f-pill" data-paper="paper3" data-section="past-paper">P3</button>
          <button type="button" class="f-pill" data-paper="topic" data-section="topic-practice">Topics</button>
        `
        : `
          <button type="button" class="f-pill" data-paper="all">All Papers</button>
          <button type="button" class="f-pill" data-paper="paper1">Paper 1</button>
          <button type="button" class="f-pill" data-paper="paper2">Paper 2</button>
          ${state.classInfo?.layout === 'math-ai'
            ? '<button type="button" class="f-pill" data-paper="paper3">Paper 3</button>'
            : ''}
        `;
      wrap.querySelectorAll('.f-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.filters.paper = btn.dataset.paper || 'all';
          state.filters.section = btn.dataset.section || '';
          syncFilterControls();
          updateUrl();
          renderRail();
          renderStage();
        });
      });
    } else {
      wrap.innerHTML = `
        <button type="button" class="f-pill" data-type="all">All Papers</button>
        <button type="button" class="f-pill" data-type="structured">${state.classSlug === 'physics' ? 'Structured (1B &amp; 2)' : 'Paper 2'}</button>
        <button type="button" class="f-pill" data-type="mcq">Paper 1 (MCQ)</button>
      `;
      wrap.querySelectorAll('.f-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.filters.type = btn.dataset.type || 'all';
          syncFilterControls();
          updateUrl();
          renderRail();
          renderStage();
        });
      });
    }
  }

  function populateTagSuggestions() {
    const dl = document.getElementById('tag-suggestions');
    if (!dl) return;
    const tagSet = new Set();
    state.questions.forEach((q) => {
      (q.subtopics || []).forEach((st) => {
        if (st && String(st).trim()) tagSet.add(String(st).trim());
      });
    });
    dl.innerHTML = Array.from(tagSet)
      .sort((a, b) => a.localeCompare(b))
      .map((t) => `<option value="${M.escapeHtml(t)}"></option>`)
      .join('');
  }

  const THEME_ORDER_HINTS = [
    'Topic 1 — Number & Algebra',
    'Topic 2 — Functions',
    'Topic 3 — Geometry & Trigonometry',
    'Topic 4 — Statistics & Probability',
    'Topic 5 — Calculus',
    'Theme A: Space, Time and Motion',
    'Theme B: The Particulate Nature of Matter',
    'Theme C: Wave Behaviour',
    'Theme D: Fields',
    'Theme E: Nuclear and Quantum Physics'
  ];

  function getThemeGroups() {
    const map = new Map();
    state.topics.forEach((t) => {
      const th = t.theme || 'Other Topics';
      if (!map.has(th)) map.set(th, []);
      map.get(th).push(t);
    });
    const keys = Array.from(map.keys()).sort((a, b) => {
      if (a === 'Past Exam Papers' && b !== 'Past Exam Papers') return 1;
      if (b === 'Past Exam Papers' && a !== 'Past Exam Papers') return -1;
      const ia = THEME_ORDER_HINTS.indexOf(a);
      const ib = THEME_ORDER_HINTS.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
    return keys.map((theme) => {
      const topics = map.get(theme) || [];
      const count = topics.reduce((s, t) => s + (t.questionCount || 0), 0);
      return { theme, topics, count };
    });
  }

  function setTopicPickerOpen(isOpen) {
    const picker = document.getElementById('topic-picker');
    const trigger = document.getElementById('topic-picker-trigger');
    const panel = document.getElementById('topic-picker-panel');
    if (!picker || !trigger || !panel) return;
    picker.classList.toggle('open', isOpen);
    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    panel.hidden = !isOpen;
  }

  function renderTopicPicker() {
    const labelEl = document.getElementById('topic-picker-label');
    const triggerEl = document.getElementById('topic-picker-trigger');
    const clearEl = document.getElementById('topic-picker-clear');
    const expandBtn = document.getElementById('tp-expand-btn');
    const treeEl = document.getElementById('topic-picker-tree');
    if (!labelEl || !triggerEl || !treeEl) return;

    const groups = getThemeGroups();
    const selected = state.filters.topics;
    const activeCountAll = state.questions.filter((q) => !q.archived).length;

    // Trigger summary label
    if (selected.size === 0) {
      labelEl.textContent = `All Topics (${activeCountAll})`;
      triggerEl.classList.remove('has-filter');
      if (clearEl) clearEl.style.display = 'none';
    } else {
      triggerEl.classList.add('has-filter');
      if (clearEl) clearEl.style.display = 'inline-flex';
      const selectedCount = state.topics
        .filter((t) => selected.has(t.topicCode))
        .reduce((s, t) => s + (t.questionCount || 0), 0);
      const fullGroups = groups.filter(
        (g) => g.topics.length > 0 && g.topics.every((t) => selected.has(t.topicCode))
      );
      const fullTopicCount = fullGroups.reduce((s, g) => s + g.topics.length, 0);
      if (fullGroups.length === 1 && fullTopicCount === selected.size) {
        labelEl.textContent = `${fullGroups[0].theme} (${selectedCount})`;
      } else if (fullGroups.length > 1 && fullTopicCount === selected.size) {
        labelEl.textContent = `${fullGroups.length} sections (${selectedCount})`;
      } else if (selected.size === 1) {
        const onlyCode = Array.from(selected)[0];
        const t = state.topics.find((x) => x.topicCode === onlyCode);
        labelEl.textContent = t
          ? `${t.topicCode} — ${t.topicTitle} (${t.questionCount})`
          : `${onlyCode} (${selectedCount})`;
      } else {
        labelEl.textContent = `${selected.size} topics selected (${selectedCount})`;
      }
    }

    if (expandBtn) {
      const allExpanded = groups.length > 0 && groups.every((g) => state.expandedThemes.has(g.theme));
      expandBtn.textContent = allExpanded ? 'Collapse all' : 'Expand all';
    }

    treeEl.innerHTML = groups
      .map((g, gi) => {
        const expanded = state.expandedThemes.has(g.theme);
        const selInGroup = g.topics.filter((t) => selected.has(t.topicCode)).length;
        const allChecked = g.topics.length > 0 && selInGroup === g.topics.length;
        const childrenHtml = g.topics
          .map((t) => {
            const isChecked = selected.has(t.topicCode);
            return `
              <div class="tp-child-row">
                <label class="tp-check-label" title="${M.escapeHtml(t.topicCode)} — ${M.escapeHtml(t.topicTitle)}">
                  <input type="checkbox" class="tp-topic-cb" data-topic="${M.escapeHtml(t.topicCode)}" ${isChecked ? 'checked' : ''} />
                  <span class="tp-child-text"><span class="tp-child-code">${M.escapeHtml(t.topicCode)}</span> — ${M.escapeHtml(t.topicTitle)}</span>
                  <span class="tp-count">${t.questionCount}</span>
                </label>
              </div>
            `;
          })
          .join('');
        return `
          <div class="tp-group" data-group-idx="${gi}">
            <div class="tp-group-row">
              <button type="button" class="tp-expand" data-theme="${M.escapeHtml(g.theme)}" aria-label="${expanded ? 'Collapse' : 'Expand'} ${M.escapeHtml(g.theme)}" aria-expanded="${expanded ? 'true' : 'false'}">${expanded ? '▾' : '▸'}</button>
              <label class="tp-check-label" title="${M.escapeHtml(g.theme)}">
                <input type="checkbox" class="tp-theme-cb" data-theme="${M.escapeHtml(g.theme)}" ${allChecked ? 'checked' : ''} />
                <span class="tp-group-name">${M.escapeHtml(g.theme)}</span>
                <span class="tp-count">${g.count}</span>
              </label>
            </div>
            <div class="tp-children" ${expanded ? '' : 'hidden'}>
              ${childrenHtml}
            </div>
          </div>
        `;
      })
      .join('');

    // Set indeterminate state on partially selected overarching sections
    treeEl.querySelectorAll('.tp-theme-cb').forEach((cb) => {
      const themeName = cb.dataset.theme;
      const grp = groups.find((g) => g.theme === themeName);
      if (!grp) return;
      const selInGroup = grp.topics.filter((t) => selected.has(t.topicCode)).length;
      cb.indeterminate = selInGroup > 0 && selInGroup < grp.topics.length;
    });

    // Bind expand/collapse buttons
    treeEl.querySelectorAll('.tp-expand').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const th = btn.dataset.theme;
        if (state.expandedThemes.has(th)) {
          state.expandedThemes.delete(th);
        } else {
          state.expandedThemes.add(th);
        }
        renderTopicPicker();
      });
    });

    // Bind overarching section checkboxes
    treeEl.querySelectorAll('.tp-theme-cb').forEach((cb) => {
      cb.addEventListener('change', () => {
        const th = cb.dataset.theme;
        const grp = groups.find((g) => g.theme === th);
        if (!grp) return;
        const allCurrentlySelected = grp.topics.every((t) => state.filters.topics.has(t.topicCode));
        if (allCurrentlySelected) {
          grp.topics.forEach((t) => state.filters.topics.delete(t.topicCode));
        } else {
          grp.topics.forEach((t) => state.filters.topics.add(t.topicCode));
        }
        onTopicFilterChanged();
      });
    });

    // Bind individual subsection checkboxes
    treeEl.querySelectorAll('.tp-topic-cb').forEach((cb) => {
      cb.addEventListener('change', () => {
        const code = cb.dataset.topic;
        if (cb.checked) {
          state.filters.topics.add(code);
        } else {
          state.filters.topics.delete(code);
        }
        onTopicFilterChanged();
      });
    });
  }

  function onTopicFilterChanged() {
    const filtered = getFilteredQuestions();
    if (filtered.length && !filtered.some((q) => q.id === state.activeQuestionId)) {
      state.activeQuestionId = filtered[0].id;
    }
    renderTopicPicker();
    updateUrl();
    renderRail();
    renderStage();
  }

  function syncFilterControls() {
    renderTopicPicker();
    document.getElementById('filter-status').value = state.filters.status;
    document.getElementById('filter-search').value = state.filters.search;
    const tagEl = document.getElementById('filter-tag');
    if (tagEl) tagEl.value = state.filters.tag;
    if (usesPaperFilter()) {
      document.querySelectorAll('#filter-type .f-pill').forEach((b) => {
        const matchPaper = (b.dataset.paper || 'all') === state.filters.paper;
        const matchSec = !state.filters.section || (b.dataset.section || '') === state.filters.section;
        b.classList.toggle('active', matchPaper && matchSec);
      });
    } else {
      document.querySelectorAll('#filter-type .f-pill').forEach((b) => {
        b.classList.toggle('active', b.dataset.type === state.filters.type);
      });
    }
    document.querySelectorAll('#filter-diff .f-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.diff === state.filters.difficulty);
    });
    updateFiltersToggleBadge();
  }

  function updateFiltersToggleBadge() {
    const btn = document.getElementById('btn-toggle-filters');
    const lbl = document.getElementById('filters-toggle-label');
    if (!btn || !lbl) return;
    let count = 0;
    if (usesPaperFilter()) {
      if (state.filters.paper !== 'all' || state.filters.section) count++;
    } else if (state.filters.type !== 'all') {
      count++;
    }
    if (state.filters.difficulty !== 'all') count++;
    if (state.filters.status !== 'all') count++;
    if (state.filters.tag) count++;
    if (state.filters.showArchived) count++;
    lbl.textContent = count > 0 ? `Filters (${count})` : 'Filters';
    btn.classList.toggle('has-active', count > 0);
  }

  async function loadClass(
    slug,
    initialQid,
    initialTopics = [],
    initialType = 'all',
    initialPaper = 'all',
    initialSection = '',
    initialTag = '',
    initialThemes = [],
    initialStarred = false
  ) {
    if (slug === 'math-aa') slug = 'math-aa-hl';
    state.classSlug = slug;
    state.bookletOpenSections.clear();
    state.pinnedBarCollapsed = false;
    const [bankRes, progRes] = await Promise.all([
      fetch(`/api/past-papers?class=${encodeURIComponent(slug)}`),
      fetch(`/api/progress?date=${encodeURIComponent(state.today)}`)
    ]);
    if (!bankRes.ok) {
      document.getElementById('question-stage').innerHTML = `<div class="empty-state"><h2>Class not found</h2></div>`;
      return;
    }

    const bank = await bankRes.json();
    state.progress = progRes.ok ? await progRes.json() : null;
    state.classInfo = bank.class;
    state.allClasses = bank.allClasses || [];
    state.topics = bank.topics || [];
    state.questions = bank.questions || [];

    // Apply class subject theme (automatically adapts Classic/Warm Light & Dark accents via tokens.css)
    if (window.IBSubjects) {
      window.IBSubjects.apply(document.body, slug, state.classInfo && state.classInfo.color);
    } else {
      document.body.dataset.subject = slug;
    }
    document.documentElement.style.removeProperty('--cls-accent');
    document.documentElement.style.removeProperty('--cls-soft');
    document.title = `${state.classInfo.name} — Past Paper Practice`;

    const subjectIconEl = document.getElementById('topbar-subject-icon');
    if (subjectIconEl && I) {
      subjectIconEl.innerHTML = I.subject(slug, 'sm');
    }

    const backLink = document.getElementById('btn-class-home');
    backLink.href = state.classInfo.homeUrl || `/${slug}/`;
    backLink.innerHTML = `${I ? I.svg('arrow-left', 'ib-icon-sm') : '←'} ${M.escapeHtml(state.classInfo.shortCode || state.classInfo.name)}`;

    const sourceSection = slug === 'physics' || slug === 'english';
    const subjectLibrary = ['computer-science', 'math-ai', 'english'].includes(slug);
    const paperLibraryLink = document.getElementById('paper-library-link');
    paperLibraryLink.href = sourceSection ? `${backLink.href}#source-papers`
      : subjectLibrary ? backLink.href : '/past-papers/pdf-library/index.html';
    paperLibraryLink.innerHTML = `${I ? I.svg('file-text', 'ib-icon-sm') : ''} ${subjectLibrary ? 'Papers' : 'PDFs'}`;
    const hasRatedQuestions = state.questions.some((q) => ['easy', 'medium', 'hard'].includes(q.difficulty));
    document.getElementById('filter-diff').style.display = subjectLibrary && !hasRatedQuestions ? 'none' : '';


    // Populate class dropdown (clean names, no emojis)
    const clsSelect = document.getElementById('class-select');
    clsSelect.innerHTML = state.allClasses
      .map((c) => `<option value="${M.escapeHtml(c.slug)}" ${c.slug === slug ? 'selected' : ''}>${M.escapeHtml(c.name)}</option>`)
      .join('');

    const targetInitialQ = initialQid ? state.questions.find((x) => x.id === initialQid) : null;
    const validTopicCodes = new Set(state.topics.map((t) => t.topicCode));
    const nextSelected = new Set();
    (initialTopics || []).forEach((tc) => {
      if (validTopicCodes.has(tc)) nextSelected.add(tc);
    });
    if (initialThemes && initialThemes.length) {
      const themeSet = new Set(initialThemes.map((th) => th.toLowerCase()));
      state.topics.forEach((t) => {
        if (themeSet.has(String(t.theme || '').toLowerCase())) {
          nextSelected.add(t.topicCode);
        }
      });
    }
    state.filters.topics = nextSelected;
    state.expandedThemes = new Set();
    const groups = getThemeGroups();
    if (groups.length <= 2) {
      groups.forEach((g) => state.expandedThemes.add(g.theme));
    } else {
      // Auto-expand any section that has a partial selection so checked subsections are visible
      groups.forEach((g) => {
        const sel = g.topics.filter((t) => nextSelected.has(t.topicCode)).length;
        if (sel > 0 && sel < g.topics.length) {
          state.expandedThemes.add(g.theme);
        }
      });
    }
    setTopicPickerOpen(false);

    state.filters.type = initialType && ['structured', 'mcq'].includes(initialType) ? initialType : 'all';
    state.filters.paper = initialPaper && ['paper1', 'paper2', 'paper3', 'topic'].includes(initialPaper) ? initialPaper : 'all';
    state.filters.section = initialSection || '';
    state.filters.tag = initialTag || '';
    state.filters.difficulty = 'all';
    state.filters.status = 'all';
    state.filters.starredOnly = Boolean(initialStarred);
    state.filters.search = '';
    state.filters.showArchived = Boolean(targetInitialQ && targetInitialQ.archived);
    renderTypeFilterPills();
    populateTagSuggestions();
    syncFilterControls();

    const filtered = getFilteredQuestions();
    if (targetInitialQ) {
      state.activeQuestionId = initialQid;
    } else if (filtered.length) {
      state.activeQuestionId = filtered[0].id;
    } else {
      state.activeQuestionId = '';
    }

    updateUrl();
    renderRail();
    await renderStage();
  }

  function bindGlobalEvents() {
    document.getElementById('btn-theme').addEventListener('click', () => {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
    });

    const settingsBtn = document.getElementById('btn-settings');
    if (settingsBtn && S) {
      settingsBtn.addEventListener('click', () => S.open());
    }

    const mobileRailBtn = document.getElementById('btn-mobile-rail');
    if (mobileRailBtn) {
      mobileRailBtn.addEventListener('click', () => {
        const rail = document.getElementById('question-rail');
        setMobileRailOpen(!(rail && rail.classList.contains('mobile-open')));
      });
    }
    const railCloseBtn = document.getElementById('btn-rail-close');
    if (railCloseBtn) railCloseBtn.addEventListener('click', () => setMobileRailOpen(false));
    const railBackdrop = document.getElementById('rail-backdrop');
    if (railBackdrop) railBackdrop.addEventListener('click', () => setMobileRailOpen(false));

    window.addEventListener('ib-settings-change', (e) => {
      const changed = e.detail && e.detail.changed;
      syncThemeButton();
      if (changed === 'theme' || changed === 'style') {
        renderStage();
      } else if (changed === 'ui') {
        if (!isPhoneUi()) setMobileRailOpen(false);
        const list = getFilteredQuestions();
        const activeQ = list.find((x) => x.id === state.activeQuestionId) || null;
        updateBottomBar(activeQ, list);
      }
    });

    const toggleFiltersBtn = document.getElementById('btn-toggle-filters');
    const moreFiltersPanel = document.getElementById('rail-more-filters');
    if (toggleFiltersBtn && moreFiltersPanel) {
      toggleFiltersBtn.addEventListener('click', () => {
        const isHidden = moreFiltersPanel.hasAttribute('hidden');
        if (isHidden) {
          moreFiltersPanel.removeAttribute('hidden');
          toggleFiltersBtn.setAttribute('aria-expanded', 'true');
        } else {
          moreFiltersPanel.setAttribute('hidden', '');
          toggleFiltersBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    document.getElementById('class-select').addEventListener('change', (e) => {
      state.mode = 'bank';
      state.dailyDate = '';
      loadClass(e.target.value, '', [], 'all', 'all', '', '', []);
    });

    const picker = document.getElementById('topic-picker');
    const pickerTrigger = document.getElementById('topic-picker-trigger');
    const pickerClear = document.getElementById('topic-picker-clear');
    const tpClearBtn = document.getElementById('tp-clear-btn');
    const tpExpandBtn = document.getElementById('tp-expand-btn');

    if (pickerTrigger && picker) {
      pickerTrigger.addEventListener('click', (e) => {
        if (pickerClear && (e.target === pickerClear || pickerClear.contains(e.target))) return;
        setTopicPickerOpen(!picker.classList.contains('open'));
      });
    }
    if (pickerClear) {
      const clearHandler = (e) => {
        e.stopPropagation();
        state.filters.topics.clear();
        onTopicFilterChanged();
      };
      pickerClear.addEventListener('click', clearHandler);
      pickerClear.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          clearHandler(e);
        }
      });
    }
    if (tpClearBtn) {
      tpClearBtn.addEventListener('click', () => {
        state.filters.topics.clear();
        onTopicFilterChanged();
      });
    }
    if (tpExpandBtn) {
      tpExpandBtn.addEventListener('click', () => {
        const groups = getThemeGroups();
        const allExpanded = groups.length > 0 && groups.every((g) => state.expandedThemes.has(g.theme));
        if (allExpanded) {
          state.expandedThemes.clear();
        } else {
          groups.forEach((g) => state.expandedThemes.add(g.theme));
        }
        renderTopicPicker();
      });
    }
    document.addEventListener('click', (e) => {
      if (picker && picker.classList.contains('open') && !picker.contains(e.target)) {
        setTopicPickerOpen(false);
      }
    });

    document.querySelectorAll('#filter-diff .f-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filters.difficulty = btn.dataset.diff;
        syncFilterControls();
        renderRail();
        renderStage();
      });
    });

    document.getElementById('filter-status').addEventListener('change', (e) => {
      state.filters.status = e.target.value;
      renderRail();
      renderStage();
    });

    document.getElementById('filter-search').addEventListener('input', (e) => {
      state.filters.search = e.target.value.trim();
      renderRail();
      renderStage();
    });

    const tagInput = document.getElementById('filter-tag');
    if (tagInput) {
      tagInput.addEventListener('input', (e) => {
        state.filters.tag = e.target.value.trim();
        updateUrl();
        renderRail();
        renderStage();
      });
    }

    const archBtn = document.getElementById('btn-toggle-archived');
    if (archBtn) {
      archBtn.addEventListener('click', () => {
        state.filters.showArchived = !state.filters.showArchived;
        syncFilterControls();
        renderRail();
        renderStage();
      });
    }

    document.getElementById('btn-prev').addEventListener('click', () => {
      const list = getFilteredQuestions();
      const idx = list.findIndex((x) => x.id === state.activeQuestionId);
      if (idx > 0) {
        state.mode = 'bank';
        selectQuestion(list[idx - 1].id);
      }
    });

    document.getElementById('btn-next').addEventListener('click', () => {
      const list = getFilteredQuestions();
      const idx = list.findIndex((x) => x.id === state.activeQuestionId);
      if (idx >= 0 && idx < list.length - 1) {
        state.mode = 'bank';
        selectQuestion(list[idx + 1].id);
      }
    });

    const starBtn = document.getElementById('btn-toggle-star');
    if (starBtn) starBtn.addEventListener('click', toggleStarred);
    const starFilterBtn = document.getElementById('btn-filter-starred');
    if (starFilterBtn) {
      starFilterBtn.addEventListener('click', () => {
        state.filters.starredOnly = !state.filters.starredOnly;
        const filtered = getFilteredQuestions();
        if (filtered.length && !filtered.some((q) => q.id === state.activeQuestionId)) {
          state.activeQuestionId = filtered[0].id;
        } else if (!filtered.length) {
          state.activeQuestionId = '';
        }
        updateUrl();
        renderRail();
        renderStage();
      });
    }
    document.getElementById('btn-toggle-solved').addEventListener('click', toggleSolved);
    document.getElementById('btn-random-top').addEventListener('click', openRandomQuestion);

    // Data Booklet drawer
    const bookletBtn = document.getElementById('btn-data-booklet');
    if (bookletBtn) bookletBtn.addEventListener('click', () => setBookletOpen(!state.bookletOpen));
    const bookletClose = document.getElementById('booklet-close');
    if (bookletClose) {
      if (I) bookletClose.innerHTML = I.svg('x', 'ib-icon-sm');
      bookletClose.addEventListener('click', () => setBookletOpen(false));
    }
    const bookletExpand = document.getElementById('booklet-expand');
    if (bookletExpand) {
      bookletExpand.addEventListener('click', () => setBookletExpandedPhone(!state.bookletExpandedPhone));
    }
    const bookletHandle = document.getElementById('booklet-sheet-handle');
    if (bookletHandle) {
      bookletHandle.addEventListener('click', () => setBookletExpandedPhone(!state.bookletExpandedPhone));
    }
    const bookletSearch = document.getElementById('booklet-search');
    if (bookletSearch) {
      bookletSearch.addEventListener('input', (e) => {
        state.bookletSearch = e.target.value;
        renderBookletDrawer();
      });
    }
    const bookletPinnedBtn = document.getElementById('booklet-pinned-only');
    if (bookletPinnedBtn) {
      bookletPinnedBtn.addEventListener('click', () => {
        state.bookletPinnedOnly = !state.bookletPinnedOnly;
        bookletPinnedBtn.classList.toggle('active', state.bookletPinnedOnly);
        bookletPinnedBtn.setAttribute('aria-pressed', state.bookletPinnedOnly ? 'true' : 'false');
        renderBookletDrawer();
      });
    }

    // Lightbox close
    const lb = document.getElementById('lightbox');
    function closeLb() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
    }
    document.getElementById('lightbox-close').addEventListener('click', closeLb);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lb.classList.contains('open')) {
          closeLb();
          return;
        }
        setTopicPickerOpen(false);
        setBookletOpen(false);
        setMobileRailOpen(false);
      } else if (
        (e.key === 'b' || e.key === 'B') &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')
      ) {
        setBookletOpen(!state.bookletOpen);
      }
    });
  }

  async function init() {
    loadLocalScratchpads();
    bindGlobalEvents();

    const params = new URLSearchParams(window.location.search);
    let slug = params.get('class') || '';
    const qid = params.get('q') || '';
    const initialTopics = [];
    params.getAll('topic').concat(params.getAll('topics')).forEach((raw) => {
      String(raw).split(',').forEach((item) => {
        const cleaned = item.trim();
        if (cleaned) initialTopics.push(cleaned);
      });
    });
    const initialThemes = [];
    params.getAll('theme').concat(params.getAll('themes')).forEach((raw) => {
      String(raw).split(',').forEach((item) => {
        const cleaned = item.trim();
        if (cleaned) initialThemes.push(cleaned);
      });
    });
    const qtype = (params.get('type') || 'all').toLowerCase();
    const paper = (params.get('paper') || 'all').toLowerCase();
    const section = (params.get('section') || '').toLowerCase();
    const tag = params.get('tag') || '';
    const initialStarred = params.get('starred') === '1' || params.get('starred') === 'true';
    state.mode = params.get('mode') || 'bank';
    state.dailyDate = params.get('date') || (state.mode === 'daily' ? state.today : '');

    if (!slug) {
      // Default to first class that has past papers, or first registered class
      const res = await fetch(`/api/classes?date=${encodeURIComponent(state.today)}`);
      if (res.ok) {
        const data = await res.json();
        const withPP = (data.classes || []).find((c) => c.pastPaperCount > 0);
        slug = (withPP || (data.classes || [])[0] || { slug: 'chemistry' }).slug;
      } else {
        slug = 'chemistry';
      }
    }

    await loadClass(slug, qid, initialTopics, qtype, paper, section, tag, initialThemes, initialStarred);
  }

  init();
})();
