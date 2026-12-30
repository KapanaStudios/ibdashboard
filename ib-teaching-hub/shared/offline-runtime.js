/* IB Teaching Hub — Serverless Offline Runtime (iPhone / Local Static Bundle)
 * Replaces serve.py's /api/* endpoints and inline SVG/manifest fetches using
 * pre-bundled <script>-loaded data and localStorage persistence (zero CORS issues
 * even on file:// WebViews).
 */
(() => {
  const CORE = window.__IB_OFFLINE_CORE__;
  if (!CORE) return;

  const ROOT = window.__IB_ROOT__ || './';
  const STORAGE_KEY = 'ib-hub-offline-progress-v1';
  const DAILY_MCQ_PERCENT = 20;

  window.__IB_OFFLINE_BANKS__ = window.__IB_OFFLINE_BANKS__ || {};
  window.__IB_OFFLINE_SVGS__ = window.__IB_OFFLINE_SVGS__ || {};

  const scriptLoadPromises = new Map();

  function loadDataScript(relPath) {
    const fullSrc = ROOT + relPath.replace(/^\/+/, '');
    if (scriptLoadPromises.has(fullSrc)) return scriptLoadPromises.get(fullSrc);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = fullSrc;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load offline bundle: ${fullSrc}`));
      (document.head || document.documentElement).appendChild(s);
    });
    scriptLoadPromises.set(fullSrc, p);
    return p;
  }

  async function ensureClassBank(slug) {
    if (!window.__IB_OFFLINE_BANKS__[slug]) {
      await loadDataScript(`offline-data/bank-${slug}.js`);
    }
    return window.__IB_OFFLINE_BANKS__[slug] || { topics: [], questions: [] };
  }

  async function ensureClassSvgs(slug) {
    if (!window.__IB_OFFLINE_SVGS__[`__loaded_${slug}`]) {
      try {
        await loadDataScript(`offline-data/svgs-${slug}.js`);
      } catch (_) {
        // Class may have no SVGs
      }
      window.__IB_OFFLINE_SVGS__[`__loaded_${slug}`] = true;
    }
  }

  // ---------- Path Resolution (works on file://, subfolders, and localhost) ----------
  const KNOWN_SLUGS = new Set((CORE.config.classes || []).map((c) => c.slug));

  function toRelative(rawPath) {
    if (!rawPath || typeof rawPath !== 'string') return rawPath;
    if (/^(?:https?:|mailto:|tel:|data:|blob:|javascript:|#)/i.test(rawPath)) {
      return rawPath;
    }
    if (!rawPath.startsWith('/')) {
      return rawPath;
    }

    let pathPart = rawPath;
    let hashPart = '';
    const hashIdx = pathPart.indexOf('#');
    if (hashIdx >= 0) {
      hashPart = pathPart.slice(hashIdx);
      pathPart = pathPart.slice(0, hashIdx);
    }
    let queryPart = '';
    const qIdx = pathPart.indexOf('?');
    if (qIdx >= 0) {
      queryPart = pathPart.slice(qIdx);
      pathPart = pathPart.slice(0, qIdx);
    }

    if (pathPart === '/' || pathPart === '/index.html') {
      return `${ROOT}index.html${queryPart}${hashPart}`;
    }
    if (pathPart === '/past-papers' || pathPart === '/past-papers/' || pathPart === '/past-papers/index.html') {
      return `${ROOT}past-papers/index.html${queryPart}${hashPart}`;
    }
    if (pathPart === '/past-papers/pdf-library' || pathPart === '/past-papers/pdf-library/') {
      return `${ROOT}past-papers/pdf-library/index.html${queryPart}${hashPart}`;
    }
    if (pathPart === '/past-papers/pdfs' || pathPart === '/past-papers/pdfs/') {
      return `${ROOT}past-papers/pdfs/index.html${queryPart}${hashPart}`;
    }

    const trimmed = pathPart.replace(/^\/+/, '');
    const segments = trimmed.split('/').filter(Boolean);
    if (segments.length === 1 && KNOWN_SLUGS.has(segments[0])) {
      return `${ROOT}${segments[0]}/index.html${queryPart}${hashPart}`;
    }

    const normalized = trimmed.replace('/.page-cache/', '/page-cache/');
    return `${ROOT}${normalized}${queryPart}${hashPart}`;
  }

  // Safety-net click interceptor for any dynamically rendered root-relative <a href="/...">
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      const raw = a.getAttribute('href');
      if (raw && raw.startsWith('/')) {
        a.setAttribute('href', toRelative(raw));
      }
    },
    true
  );

  // Safe history.replaceState / pushState wrapper (prevents SecurityError on file://)
  function wrapHistoryMethod(methodName) {
    const orig = window.history && window.history[methodName];
    if (typeof orig !== 'function') return;
    window.history[methodName] = function (state, unused, url) {
      let safeUrl = url;
      if (typeof url === 'string' && url.startsWith('/')) {
        const qIdx = url.indexOf('?');
        const hIdx = url.indexOf('#');
        const currentBase = window.location.pathname;
        if (url.startsWith('/past-papers/?')) {
          safeUrl = currentBase + url.slice('/past-papers/'.length);
        } else if (qIdx >= 0) {
          safeUrl = currentBase + url.slice(qIdx);
        } else if (hIdx >= 0) {
          safeUrl = currentBase + url.slice(hIdx);
        } else {
          safeUrl = toRelative(url);
        }
      }
      try {
        return orig.call(window.history, state, unused, safeUrl);
      } catch (_) {
        // Ignore on strict file:// WebViews that disallow replaceState path changes
        return undefined;
      }
    };
  }
  wrapHistoryMethod('replaceState');
  wrapHistoryMethod('pushState');

  // ---------- Pure-JS Synchronous SHA-256 (works without WebCrypto / HTTPS) ----------
  const SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const bitLen = bytes.length * 8;
    const totalLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const buf = new Uint8Array(totalLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(totalLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    const w = new Int32Array(64);
    for (let offset = 0; offset < totalLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = view.getInt32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
        const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }

      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) | 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) | 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) | 0;
      }

      h0 = (h0 + a) | 0;
      h1 = (h1 + b) | 0;
      h2 = (h2 + c) | 0;
      h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0;
      h5 = (h5 + f) | 0;
      h6 = (h6 + g) | 0;
      h7 = (h7 + h) | 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((n) => (n >>> 0).toString(16).padStart(8, '0'))
      .join('');
  }

  // ---------- Date & Sorting Utilities (parity with serve.py) ----------
  function localDateISO(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function normalizeDateStr(raw) {
    if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) {
      const [y, m, d] = raw.trim().split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      if (dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d) {
        return raw.trim();
      }
    }
    return localDateISO();
  }

  function prevDateISO(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d - 1);
    return localDateISO(dt);
  }

  function topicSortKey(topicCode) {
    const tc = String(topicCode || '').trim();
    if (/^P\d+$/.test(tc)) {
      return [0, 'P', parseInt(tc.slice(1), 10), 0, tc];
    }
    const mMath = tc.match(/^(?:SL|AHL|HL)\s+(\d+)\.(\d+)/);
    if (mMath) {
      return [1, '', parseInt(mMath[1], 10), parseInt(mMath[2], 10), tc];
    }
    const mAlpha = tc.match(/^([A-Za-z]+)(\d*)\.(\d+)/);
    if (mAlpha) {
      return [2, mAlpha[1].toUpperCase(), mAlpha[2] ? parseInt(mAlpha[2], 10) : 0, parseInt(mAlpha[3], 10), tc];
    }
    return [3, tc, 0, 0, tc];
  }

  function compareTopicCode(a, b) {
    const ka = topicSortKey(a);
    const kb = topicSortKey(b);
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] < kb[i]) return -1;
      if (ka[i] > kb[i]) return 1;
    }
    return 0;
  }

  // ---------- Progress Persistence (localStorage + seedProgress) ----------
  let memoryFallbackProgress = null;

  function normalizeProgressSchema(data) {
    const out = data && typeof data === 'object' ? JSON.parse(JSON.stringify(data)) : {};
    if (!out.schemaVersion) out.schemaVersion = 1;
    if (!out.solvedQuestions || typeof out.solvedQuestions !== 'object') out.solvedQuestions = {};
    if (!out.starredQuestions || typeof out.starredQuestions !== 'object') out.starredQuestions = {};
    if (!out.dailyLog || typeof out.dailyLog !== 'object') out.dailyLog = {};

    if (out.solvedQuestions['math-aa']) {
      out.solvedQuestions['math-aa-hl'] = {
        ...out.solvedQuestions['math-aa'],
        ...(out.solvedQuestions['math-aa-hl'] || {})
      };
      delete out.solvedQuestions['math-aa'];
    }
    if (out.starredQuestions['math-aa']) {
      out.starredQuestions['math-aa-hl'] = {
        ...out.starredQuestions['math-aa'],
        ...(out.starredQuestions['math-aa-hl'] || {})
      };
      delete out.starredQuestions['math-aa'];
    }
    for (const entry of Object.values(out.dailyLog)) {
      if (!entry || typeof entry !== 'object') continue;
      if (entry.assignments && entry.assignments['math-aa']) {
        if (!entry.assignments['math-aa-hl']) {
          entry.assignments['math-aa-hl'] = entry.assignments['math-aa'];
        }
        delete entry.assignments['math-aa'];
      }
      for (const key of ['requiredClasses', 'completedClasses']) {
        if (Array.isArray(entry[key]) && entry[key].includes('math-aa')) {
          entry[key] = Array.from(new Set(entry[key].map((s) => (s === 'math-aa' ? 'math-aa-hl' : s))));
        }
      }
    }
    return out;
  }

  function loadProgressRaw() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return normalizeProgressSchema(JSON.parse(raw));
      }
      if (CORE.seedProgress) {
        const seeded = normalizeProgressSchema(CORE.seedProgress);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
    } catch (_) {
      if (memoryFallbackProgress) return normalizeProgressSchema(memoryFallbackProgress);
      if (CORE.seedProgress) {
        memoryFallbackProgress = normalizeProgressSchema(CORE.seedProgress);
        return normalizeProgressSchema(memoryFallbackProgress);
      }
    }
    return { schemaVersion: 1, solvedQuestions: {}, starredQuestions: {}, dailyLog: {} };
  }

  function saveProgressRaw(data) {
    memoryFallbackProgress = data;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Fallback already updated in memory
    }
  }

  function getDailyMcqPercent(progress) {
    const raw = progress && progress.dailyMcqPercent;
    if (typeof raw === 'number' && Number.isFinite(raw)) {
      return Math.max(0, Math.min(100, Math.round(raw)));
    }
    return DAILY_MCQ_PERCENT;
  }

  function getDailyThemesMap(progress) {
    const raw = progress && progress.dailyThemes;
    if (!raw || typeof raw !== 'object') return {};
    const out = {};
    for (const [slug, themes] of Object.entries(raw)) {
      if (typeof slug === 'string' && Array.isArray(themes)) {
        const cleaned = themes.map((t) => String(t || '').trim()).filter(Boolean);
        if (cleaned.length) out[slug] = cleaned;
      }
    }
    return out;
  }

  function isSetupCompleted(progress) {
    if (typeof progress.setupCompleted === 'boolean') return progress.setupCompleted;
    const solved = progress.solvedQuestions || {};
    if (Object.values(solved).some((v) => v && typeof v === 'object' && Object.keys(v).length > 0)) {
      return true;
    }
    const starred = progress.starredQuestions || {};
    if (Object.values(starred).some((v) => v && typeof v === 'object' && Object.keys(v).length > 0)) {
      return true;
    }
    if (Array.isArray(progress.enrolledClasses) || Array.isArray(progress.dailyClasses)) {
      return true;
    }
    return false;
  }

  function getSelectedDailyClasses(progress, activeSlugs) {
    if (Array.isArray(progress.dailyClasses)) {
      const set = new Set(progress.dailyClasses);
      return activeSlugs.filter((s) => set.has(s));
    }
    return [...activeSlugs];
  }

  function pickDeterministicDaily(dateStr, slug, questions, solvedMap, allowedThemes = null, mcqPercent = DAILY_MCQ_PERCENT) {
    if (!questions || !questions.length) return null;
    const primary = questions.filter((q) => !q.archived);
    let eligible = primary.length ? primary : questions;
    if (Array.isArray(allowedThemes) && allowedThemes.length) {
      const allowedSet = new Set(allowedThemes);
      const themed = eligible.filter((q) => allowedSet.has(q.theme || 'General'));
      if (themed.length) eligible = themed;
    }
    const unsolved = eligible.filter((q) => !(q.id in solvedMap));
    let pool = unsolved.length ? unsolved : eligible;
    if (slug === 'physics') {
      const withParts = pool.filter((q) => (q.partCount || 0) > 0);
      if (withParts.length) pool = withParts;
    }

    const structuredPool = pool.filter((q) => (q.questionType || 'structured') !== 'mcq');
    const mcqPool = pool.filter((q) => q.questionType === 'mcq');

    let chosenPool;
    if (mcqPercent <= 0) {
      chosenPool = structuredPool.length ? structuredPool : mcqPool.length ? mcqPool : pool;
    } else if (mcqPercent >= 100) {
      chosenPool = mcqPool.length ? mcqPool : structuredPool.length ? structuredPool : pool;
    } else if (structuredPool.length && mcqPool.length) {
      const typeDigest = sha256Hex(`${dateStr}::${slug}::type`);
      const roll = parseInt(typeDigest.slice(0, 8), 16) % 100;
      chosenPool = roll < mcqPercent ? mcqPool : structuredPool;
    } else {
      chosenPool = structuredPool.length ? structuredPool : mcqPool.length ? mcqPool : pool;
    }

    const digest = sha256Hex(`${dateStr}::${slug}`);
    const idx = parseInt(digest.slice(0, 12), 16) % chosenPool.length;
    return chosenPool[idx].id;
  }

  function computeStreak(dailyLog, todayStr) {
    const checkedDates = Object.entries(dailyLog)
      .filter(([, rec]) => rec && typeof rec === 'object' && rec.dayChecked)
      .map(([d]) => d)
      .sort();
    const totalChecked = checkedDates.length;
    if (!totalChecked) return [0, 0];

    const checkedSet = new Set(checkedDates);
    let cursor = checkedSet.has(todayStr) ? todayStr : prevDateISO(todayStr);
    let streak = 0;
    while (checkedSet.has(cursor)) {
      streak += 1;
      cursor = prevDateISO(cursor);
    }
    return [streak, totalChecked];
  }

  function ensureTodayDaily(progress, todayStr) {
    let changed = false;
    const cfg = CORE.config;
    const summaries = CORE.classSummaries || {};
    const solvedRoot = (progress.solvedQuestions = progress.solvedQuestions || {});
    const dailyLog = (progress.dailyLog = progress.dailyLog || {});

    const activeSlugs = (cfg.classes || [])
      .map((c) => c.slug)
      .filter((slug) => (summaries[slug]?.questions || []).length > 0);
    const selectedSlugs = getSelectedDailyClasses(progress, activeSlugs);

    let entry = dailyLog[todayStr];
    if (!entry || typeof entry !== 'object') {
      entry = {
        requiredClasses: [...selectedSlugs],
        assignments: {},
        completedClasses: [],
        dayChecked: false
      };
      dailyLog[todayStr] = entry;
      changed = true;
    } else {
      if (!Array.isArray(entry.requiredClasses)) entry.requiredClasses = [];
      if (!entry.assignments || typeof entry.assignments !== 'object') entry.assignments = {};
      if (!Array.isArray(entry.completedClasses)) entry.completedClasses = [];
      if (typeof entry.dayChecked !== 'boolean') entry.dayChecked = false;

      if (Array.isArray(progress.dailyClasses)) {
        if (JSON.stringify(entry.requiredClasses) !== JSON.stringify(selectedSlugs)) {
          entry.requiredClasses = [...selectedSlugs];
          changed = true;
        }
      } else if (!entry.dayChecked) {
        for (const slug of selectedSlugs) {
          if (!entry.requiredClasses.includes(slug)) {
            entry.requiredClasses.push(slug);
            changed = true;
          }
        }
      }
    }

    const dailyThemesMap = getDailyThemesMap(progress);
    const mcqPercent = getDailyMcqPercent(progress);

    for (const slug of selectedSlugs) {
      const qs = summaries[slug]?.questions || [];
      if (!qs.length) continue;
      const qById = new Map(qs.map((q) => [q.id, q]));
      const activeQs = qs.filter((q) => !q.archived);
      const activeIds = new Set(activeQs.map((q) => q.id));
      const allowedThemes = dailyThemesMap[slug] || null;
      const allowedSet = allowedThemes ? new Set(allowedThemes) : null;
      const themedActive = (activeQs.length ? activeQs : qs).filter(
        (q) => !allowedSet || allowedSet.has(q.theme || 'General')
      );
      const effectivePool = themedActive.length ? themedActive : activeQs.length ? activeQs : qs;

      const assignedId = entry.assignments[slug];
      const isCompleted = entry.completedClasses.includes(slug);
      const assignedQ = assignedId ? qById.get(assignedId) : null;

      const themeMismatch = Boolean(
        !isCompleted &&
          assignedQ &&
          allowedSet &&
          themedActive.length > 0 &&
          !allowedSet.has(assignedQ.theme || 'General')
      );
      let typeMismatch = false;
      if (!isCompleted && assignedQ) {
        const qType = assignedQ.questionType || 'structured';
        if (mcqPercent <= 0 && qType === 'mcq' && effectivePool.some((q) => (q.questionType || 'structured') !== 'mcq')) {
          typeMismatch = true;
        } else if (mcqPercent >= 100 && qType !== 'mcq' && effectivePool.some((q) => q.questionType === 'mcq')) {
          typeMismatch = true;
        }
      }

      const needsReassign =
        !assignedId ||
        !qById.has(assignedId) ||
        (!isCompleted && activeIds.size > 0 && !activeIds.has(assignedId)) ||
        themeMismatch ||
        typeMismatch;
      if (needsReassign) {
        const picked = pickDeterministicDaily(
          todayStr,
          slug,
          qs,
          solvedRoot[slug] || {},
          allowedThemes,
          mcqPercent
        );
        if (picked) {
          entry.assignments[slug] = picked;
          changed = true;
        }
      }
    }

    const req = entry.requiredClasses.filter((s) => Boolean(entry.assignments[s]));
    const newChecked = req.length > 0 && req.every((s) => entry.completedClasses.includes(s));
    if (newChecked !== entry.dayChecked) {
      entry.dayChecked = newChecked;
      changed = true;
    }

    return changed;
  }

  function buildProgressPayload(todayStr) {
    const cfg = CORE.config;
    const summaries = CORE.classSummaries || {};
    const progress = loadProgressRaw();
    if (ensureTodayDaily(progress, todayStr)) {
      saveProgressRaw(progress);
    }

    const solvedRoot = progress.solvedQuestions || {};
    const starredRoot = progress.starredQuestions || {};
    const dailyLog = progress.dailyLog || {};
    const todayEntry = dailyLog[todayStr] || {};

    const qLookup = {};
    for (const [slug, summary] of Object.entries(summaries)) {
      for (const q of summary.questions || []) {
        qLookup[`${slug}::${q.id}`] = {
          id: q.id,
          label: q.label || q.id,
          topicCode: q.topicCode || '',
          topicTitle: q.topicTitle || '',
          difficulty: q.difficulty || 'medium',
          questionType: q.questionType || 'structured',
          paper: q.paper,
          pdfPaper: q.pdfPaper,
          totalMarks: q.totalMarks || 0,
          partCount: q.partCount || 0
        };
      }
    }

    const activeSlugs = (cfg.classes || [])
      .map((c) => c.slug)
      .filter((slug) => (summaries[slug]?.questions || []).length > 0);
    const selectedSlugs = getSelectedDailyClasses(progress, activeSlugs);
    const selectedSet = new Set(selectedSlugs);

    const dailyCards = [];
    const dailyOptions = [];
    const classStats = {};
    const classThemes = {};

    for (const cls of cfg.classes || []) {
      const slug = cls.slug;
      const qs = summaries[slug]?.questions || [];
      const activeQs = qs.filter((q) => !q.archived);
      const archivedQs = qs.filter((q) => q.archived);
      const themeCounts = {};
      for (const q of activeQs) {
        const th = q.theme || 'General';
        themeCounts[th] = (themeCounts[th] || 0) + 1;
      }
      classThemes[slug] = Object.entries(themeCounts)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([theme, count]) => ({ theme, count }));
      const solvedIds = new Set(Object.keys(solvedRoot[slug] || {}));
      const starredIds = new Set(Object.keys(starredRoot[slug] || {}));
      let solvedValid = 0;
      for (const q of activeQs) {
        if (solvedIds.has(q.id)) solvedValid += 1;
      }
      let starredValid = 0;
      for (const q of qs) {
        if (starredIds.has(q.id)) starredValid += 1;
      }

      classStats[slug] = {
        totalQuestions: activeQs.length,
        archivedQuestions: archivedQs.length,
        structuredQuestions: activeQs.filter((q) => (q.questionType || 'structured') !== 'mcq').length,
        mcqQuestions: activeQs.filter((q) => q.questionType === 'mcq').length,
        totalMarks: activeQs.reduce((sum, q) => sum + (q.totalMarks || 0), 0),
        solvedQuestions: solvedValid,
        starredQuestions: starredValid
      };

      if (cls.hasQuestionBank === false) continue;

      dailyOptions.push({
        classSlug: slug,
        className: cls.name,
        shortCode: cls.shortCode || slug.toUpperCase(),
        icon: cls.icon || 'book',
        color: cls.color || '',
        accent: cls.accent || '#2c5282',
        hasQuestions: qs.length > 0,
        selected: selectedSet.has(slug)
      });

      if (!selectedSet.has(slug)) continue;

      const assignedId = (todayEntry.assignments || {})[slug];
      const assignedMeta = assignedId ? qLookup[`${slug}::${assignedId}`] || null : null;
      const isCompletedToday = (todayEntry.completedClasses || []).includes(slug);

      dailyCards.push({
        classSlug: slug,
        className: cls.name,
        shortCode: cls.shortCode || slug.toUpperCase(),
        icon: cls.icon || 'book',
        color: cls.color || '',
        accent: cls.accent || '#2c5282',
        accentSoft: cls.accentSoft || 'rgba(37, 99, 235, 0.14)',
        hasQuestions: qs.length > 0,
        totalQuestions: activeQs.length,
        archivedQuestions: archivedQs.length,
        solvedCount: solvedValid,
        dailyQuestion: assignedMeta,
        completedToday: isCompletedToday,
        dailyUrl: assignedId
          ? toRelative(
              `/past-papers/?class=${encodeURIComponent(slug)}&q=${encodeURIComponent(assignedId)}&mode=daily&date=${encodeURIComponent(todayStr)}`
            )
          : null,
        bankUrl: toRelative(`/past-papers/?class=${encodeURIComponent(slug)}`)
      });
    }

    const calendarLog = {};
    for (const [dStr, rec] of Object.entries(dailyLog)) {
      if (!rec || typeof rec !== 'object') continue;
      const req = rec.requiredClasses || [];
      const comp = rec.completedClasses || [];
      const assigns = rec.assignments || {};
      const items = [];
      for (const s of req) {
        const qid = assigns[s];
        if (!qid) continue;
        const clsInfo = (cfg.classes || []).find((c) => c.slug === s);
        const qmeta = qLookup[`${s}::${qid}`] || { id: qid, label: qid, topicCode: '', difficulty: '' };
        items.push({
          classSlug: s,
          className: clsInfo ? clsInfo.name : s,
          icon: clsInfo?.icon || 'book',
          color: clsInfo?.color || '',
          accent: clsInfo?.accent || '#2c5282',
          questionId: qid,
          label: qmeta.label || qid,
          topicCode: qmeta.topicCode || '',
          difficulty: qmeta.difficulty || '',
          questionType: qmeta.questionType || 'structured',
          completed: comp.includes(s),
          url: toRelative(
            `/past-papers/?class=${encodeURIComponent(s)}&q=${encodeURIComponent(qid)}&mode=daily&date=${encodeURIComponent(dStr)}`
          )
        });
      }
      calendarLog[dStr] = {
        requiredClasses: req,
        completedClasses: comp,
        dayChecked: Boolean(rec.dayChecked),
        items
      };
    }

    const [streak, totalChecked] = computeStreak(dailyLog, todayStr);
    const validSlugs = (cfg.classes || []).map((c) => c.slug);
    const enrolledClasses = Array.isArray(progress.enrolledClasses)
      ? validSlugs.filter((s) => progress.enrolledClasses.includes(s))
      : null;

    return {
      today: todayStr,
      todayChecked: Boolean(todayEntry.dayChecked),
      streak,
      totalCheckedDays: totalChecked,
      setupCompleted: isSetupCompleted(progress),
      enrolledClasses,
      dailyClasses: selectedSlugs,
      dailyThemes: getDailyThemesMap(progress),
      dailyMcqPercent: getDailyMcqPercent(progress),
      classThemes,
      dailyOptions,
      dailyCards,
      classStats,
      solvedQuestions: solvedRoot,
      starredQuestions: starredRoot,
      calendarLog
    };
  }

  function buildClassesPayload(todayStr) {
    const cfg = CORE.config;
    const summaries = CORE.classSummaries || {};
    const lessonManifests = CORE.lessonManifests || {};
    const prog = buildProgressPayload(todayStr);
    const solvedRoot = prog.solvedQuestions || {};
    const starredRoot = prog.starredQuestions || {};

    const enriched = [];
    let totalTopics = 0;
    let totalLessons = 0;
    let totalSlides = 0;
    let totalPastPapers = 0;
    let totalSolvedPastPapers = 0;

    for (const cls of cfg.classes || []) {
      const slug = cls.slug;
      const lessonTopics = (lessonManifests[slug] && lessonManifests[slug].topics) || [];
      const ppTopics = (summaries[slug] && summaries[slug].topics) || [];
      const ppQuestions = (summaries[slug] && summaries[slug].questions) || [];
      const solvedIds = new Set(Object.keys(solvedRoot[slug] || {}));
      const starredIds = new Set(Object.keys(starredRoot[slug] || {}));
      const activePP = ppQuestions.filter((q) => !q.archived);
      const ppSolvedCount = activePP.filter((q) => solvedIds.has(q.id)).length;
      const ppStarredCount = ppQuestions.filter((q) => starredIds.has(q.id)).length;

      const lessonsFlat = [];
      const mergedTopics = {};

      for (const t of lessonTopics) {
        const tc = t.topicCode || '';
        mergedTopics[tc] = {
          topicCode: tc,
          topicTitle: t.topicTitle || '',
          lessonCount: (t.lessons || []).length,
          pastPaperCount: 0,
          pastPaperMarks: 0
        };
        for (const l of t.lessons || []) {
          lessonsFlat.push({
            id: l.id || '',
            title: l.title || '',
            topicCode: l.topicCode || tc,
            topicTitle: t.topicTitle || '',
            lessonNumber: l.lessonNumber || 1,
            level: l.level || 'HL',
            goal: l.goal || '',
            slideCounts: l.slideCounts || {},
            generatedSlides: l.generatedSlides || 0,
            url: toRelative(`/${slug}/dist/${l.id || ''}.html`)
          });
        }
      }

      for (const pt of ppTopics) {
        const tc = pt.topicCode;
        if (!mergedTopics[tc]) {
          mergedTopics[tc] = {
            topicCode: tc,
            topicTitle: pt.topicTitle,
            theme: pt.theme || '',
            section: pt.section || 'past-paper',
            lessonCount: 0,
            pastPaperCount: pt.questionCount,
            pastPaperMarks: pt.totalMarks
          };
        } else {
          mergedTopics[tc].theme = mergedTopics[tc].theme || pt.theme || '';
          mergedTopics[tc].section = pt.section || 'past-paper';
          mergedTopics[tc].pastPaperCount = pt.questionCount;
          mergedTopics[tc].pastPaperMarks = pt.totalMarks;
        }
      }

      const solvedByTopic = {};
      for (const q of activePP) {
        if (solvedIds.has(q.id)) {
          solvedByTopic[q.topicCode] = (solvedByTopic[q.topicCode] || 0) + 1;
        }
      }
      for (const [code, topic] of Object.entries(mergedTopics)) {
        topic.solvedPastPaperCount = solvedByTopic[code] || 0;
      }

      const mergedTopicsList = Object.values(mergedTopics).sort((a, b) => compareTopicCode(a.topicCode, b.topicCode));
      const clsSlides = lessonsFlat.reduce((sum, l) => sum + ((l.slideCounts && l.slideCounts.total) || 0), 0);
      const clsPPCount = activePP.length;
      const clsPPMarks = activePP.reduce((sum, q) => sum + (q.totalMarks || 0), 0);

      const paperCounts = {
        paper1: activePP.filter((q) => q.paper === 'paper1').length,
        paper2: activePP.filter((q) => q.paper === 'paper2').length,
        paper3: activePP.filter((q) => q.paper === 'paper3').length,
        topic: activePP.filter((q) => q.paper === 'topic').length
      };

      const themeGroupsMap = {};
      for (const mt of mergedTopicsList) {
        const tc = mt.topicCode;
        let grpKey;
        if (slug === 'physics' && tc.includes('.')) {
          grpKey = `Theme ${tc.split('.')[0]}`;
        } else if (slug === 'chemistry' && tc.length >= 2 && (tc[0] === 'S' || tc[0] === 'R')) {
          grpKey = tc[0] === 'S' ? 'Structure' : 'Reactivity';
        } else {
          grpKey = mt.theme || tc;
        }
        if (!themeGroupsMap[grpKey]) {
          themeGroupsMap[grpKey] = { name: grpKey, topicCount: 0, pastPaperCount: 0, lessonCount: 0 };
        }
        themeGroupsMap[grpKey].topicCount += 1;
        themeGroupsMap[grpKey].pastPaperCount += mt.pastPaperCount;
        themeGroupsMap[grpKey].lessonCount += mt.lessonCount;
      }

      totalTopics += mergedTopicsList.length;
      totalLessons += lessonsFlat.length;
      totalSlides += clsSlides;
      totalPastPapers += clsPPCount;
      totalSolvedPastPapers += ppSolvedCount;

      enriched.push({
        slug,
        name: cls.name,
        shortCode: cls.shortCode || slug.toUpperCase(),
        icon: cls.icon || 'book',
        color: cls.color || '',
        accent: cls.accent || '#2c5282',
        accentSoft: cls.accentSoft || 'rgba(37, 99, 235, 0.14)',
        tagline: cls.tagline || '',
        layout: cls.layout || 'standard',
        homeUrl: toRelative(`/${slug}/`),
        pastPapersUrl: cls.hasQuestionBank === false ? null : toRelative(`/past-papers/?class=${encodeURIComponent(slug)}`),
        starredPapersUrl: cls.hasQuestionBank === false ? null : toRelative(`/past-papers/?class=${encodeURIComponent(slug)}&starred=1`),
        topicCount: mergedTopicsList.length,
        lessonCount: lessonsFlat.length,
        slideCount: clsSlides,
        pastPaperCount: clsPPCount,
        pastPaperMarks: clsPPMarks,
        solvedPastPaperCount: ppSolvedCount,
        starredPastPaperCount: ppStarredCount,
        paperCounts,
        themeGroups: Object.values(themeGroupsMap),
        topics: mergedTopicsList,
        lessons: lessonsFlat
      });
    }

    return {
      hubTitle: cfg.hubTitle || 'IB Teaching Hub',
      hubSubtitle: cfg.hubSubtitle || '',
      stats: {
        classes: enriched.length,
        topics: totalTopics,
        lessons: totalLessons,
        slides: totalSlides,
        pastPapers: totalPastPapers,
        solvedPastPapers: totalSolvedPastPapers,
        streak: prog.streak,
        checkedDays: prog.totalCheckedDays
      },
      classes: enriched
    };
  }

  function handleStar(body) {
    const slug = String(body.classSlug || '').trim();
    const qid = String(body.questionId || '').trim();
    const starred = body.starred === undefined ? true : Boolean(body.starred);
    const todayStr = normalizeDateStr(body.date);
    if (!slug || !qid) {
      return { status: 400, data: { error: 'Missing classSlug or questionId' } };
    }

    const progress = loadProgressRaw();
    const starredRoot = (progress.starredQuestions = progress.starredQuestions || {});
    const clsStarred = (starredRoot[slug] = starredRoot[slug] || {});
    if (starred) {
      clsStarred[qid] = { starredAt: todayStr };
    } else {
      delete clsStarred[qid];
    }

    saveProgressRaw(progress);
    const result = buildProgressPayload(todayStr);
    result.event = {
      classSlug: slug,
      questionId: qid,
      starred
    };
    return { status: 200, data: result };
  }

  function handleSolve(body) {
    const slug = String(body.classSlug || '').trim();
    const qid = String(body.questionId || '').trim();
    const solved = body.solved === undefined ? true : Boolean(body.solved);
    const todayStr = normalizeDateStr(body.date);
    if (!slug || !qid) {
      return { status: 400, data: { error: 'Missing classSlug or questionId' } };
    }

    const progress = loadProgressRaw();
    ensureTodayDaily(progress, todayStr);

    const solvedRoot = (progress.solvedQuestions = progress.solvedQuestions || {});
    const clsSolved = (solvedRoot[slug] = solvedRoot[slug] || {});
    if (solved) {
      const existing = clsSolved[qid] || {};
      clsSolved[qid] = {
        solvedAt: todayStr,
        count: (Number(existing.count) || 0) + 1
      };
    } else {
      delete clsSolved[qid];
    }

    const targetDate = normalizeDateStr(body.dailyDate || todayStr);
    const dailyEntry = (progress.dailyLog || {})[targetDate];
    let dailyCompletedNow = false;
    let dayCheckedNow = false;

    if (dailyEntry && typeof dailyEntry === 'object') {
      const assigned = (dailyEntry.assignments || {})[slug];
      if (assigned === qid) {
        const comp = (dailyEntry.completedClasses = dailyEntry.completedClasses || []);
        if (solved && !comp.includes(slug)) {
          comp.push(slug);
          dailyCompletedNow = true;
        } else if (!solved && comp.includes(slug) && targetDate === todayStr) {
          dailyEntry.completedClasses = comp.filter((s) => s !== slug);
        }
        const req = (dailyEntry.requiredClasses || []).filter((s) => Boolean((dailyEntry.assignments || {})[s]));
        const wasChecked = Boolean(dailyEntry.dayChecked);
        const isChecked = req.length > 0 && req.every((s) => dailyEntry.completedClasses.includes(s));
        dailyEntry.dayChecked = isChecked;
        dayCheckedNow = isChecked && !wasChecked;
      }
    }

    saveProgressRaw(progress);
    const result = buildProgressPayload(todayStr);
    result.event = {
      classSlug: slug,
      questionId: qid,
      solved,
      dailyCompletedNow,
      dayCheckedNow
    };
    return { status: 200, data: result };
  }

  function handleDailyClasses(body) {
    if (!Array.isArray(body.dailyClasses)) {
      return { status: 400, data: { error: 'dailyClasses must be a list' } };
    }
    const todayStr = normalizeDateStr(body.date);
    const requestedSet = new Set(body.dailyClasses.map((s) => String(s).trim()).filter(Boolean));
    const selected = (CORE.config.classes || []).map((c) => c.slug).filter((s) => requestedSet.has(s));

    const progress = loadProgressRaw();
    progress.dailyClasses = selected;
    ensureTodayDaily(progress, todayStr);
    saveProgressRaw(progress);

    return { status: 200, data: buildProgressPayload(todayStr) };
  }

  function handlePreferences(body) {
    const todayStr = normalizeDateStr(body.date);
    const validSlugs = (CORE.config.classes || []).map((c) => c.slug);
    const validSet = new Set(validSlugs);
    const progress = loadProgressRaw();

    if ('setupCompleted' in body) {
      progress.setupCompleted = Boolean(body.setupCompleted);
    }
    if ('enrolledClasses' in body) {
      if (body.enrolledClasses === null) {
        delete progress.enrolledClasses;
      } else if (Array.isArray(body.enrolledClasses)) {
        const reqSet = new Set(body.enrolledClasses.map((s) => String(s).trim()).filter(Boolean));
        progress.enrolledClasses = validSlugs.filter((s) => reqSet.has(s));
      }
    }
    if (Array.isArray(body.dailyClasses)) {
      const reqSet = new Set(body.dailyClasses.map((s) => String(s).trim()).filter(Boolean));
      progress.dailyClasses = validSlugs.filter((s) => reqSet.has(s));
    }
    if (body.dailyThemes && typeof body.dailyThemes === 'object' && !Array.isArray(body.dailyThemes)) {
      const cleanedThemes = {};
      for (const [slug, list] of Object.entries(body.dailyThemes)) {
        if (validSet.has(slug) && Array.isArray(list)) {
          const vals = list.map((t) => String(t || '').trim()).filter(Boolean);
          if (vals.length) cleanedThemes[slug] = vals;
        }
      }
      progress.dailyThemes = cleanedThemes;
    }
    if ('dailyMcqPercent' in body && typeof body.dailyMcqPercent === 'number' && Number.isFinite(body.dailyMcqPercent)) {
      progress.dailyMcqPercent = Math.max(0, Math.min(100, Math.round(body.dailyMcqPercent)));
    }

    ensureTodayDaily(progress, todayStr);
    saveProgressRaw(progress);
    return { status: 200, data: buildProgressPayload(todayStr) };
  }

  async function handlePastPapers(params) {
    const classesCfg = (CORE.config.classes || []).filter((c) => c.hasQuestionBank !== false);
    const reqClass = (params.get('class') || '').trim();
    const reqTopicsSet = new Set();
    for (const raw of [...params.getAll('topic'), ...params.getAll('topics')]) {
      for (const item of String(raw).split(',')) {
        const cleaned = item.trim();
        if (cleaned) reqTopicsSet.add(cleaned);
      }
    }
    const reqThemesSet = new Set();
    for (const raw of [...params.getAll('theme'), ...params.getAll('themes')]) {
      for (const item of String(raw).split(',')) {
        const cleaned = item.trim();
        if (cleaned) reqThemesSet.add(cleaned);
      }
    }
    const reqPaper = (params.get('paper') || '').trim().toLowerCase();
    const reqSection = (params.get('section') || '').trim().toLowerCase();
    const reqTag = (params.get('tag') || '').trim().toLowerCase();

    if (reqClass) {
      const cls = classesCfg.find((c) => c.slug === reqClass);
      if (!cls) {
        return { status: 404, data: { error: `Unknown class '${reqClass}'` } };
      }
      const [bank] = await Promise.all([ensureClassBank(reqClass), ensureClassSvgs(reqClass)]);
      let questions = (bank.questions || []).map((q) => ({
        ...q,
        assetBase: `${ROOT}${reqClass}/`
      }));

      if (reqTopicsSet.size || reqThemesSet.size) {
        questions = questions.filter((q) => reqTopicsSet.has(q.topicCode) || reqThemesSet.has(q.theme));
      }
      if (reqPaper) questions = questions.filter((q) => q.paper === reqPaper);
      if (reqSection) questions = questions.filter((q) => q.section === reqSection);
      if (reqTag) {
        questions = questions.filter((q) => (q.subtopics || []).some((st) => String(st).toLowerCase().includes(reqTag)));
      }

      return {
        status: 200,
        data: {
          class: {
            slug: cls.slug,
            name: cls.name,
            shortCode: cls.shortCode || cls.slug.toUpperCase(),
            icon: cls.icon || 'book',
            color: cls.color || '',
            accent: cls.accent || '#2c5282',
            accentSoft: cls.accentSoft || 'rgba(37, 99, 235, 0.14)',
            layout: cls.layout || 'standard',
            homeUrl: toRelative(`/${cls.slug}/`)
          },
          allClasses: classesCfg.map((c) => ({
            slug: c.slug,
            name: c.name,
            icon: c.icon || 'book',
            color: c.color || '',
            accent: c.accent || '#2c5282',
            layout: c.layout || 'standard'
          })),
          topics: bank.topics || [],
          questions
        }
      };
    }

    const out = classesCfg.map((c) => {
      const s = (CORE.classSummaries || {})[c.slug] || { topics: [], questions: [] };
      return {
        slug: c.slug,
        name: c.name,
        icon: c.icon || 'book',
        topics: s.topics || [],
        questionCount: (s.questions || []).length
      };
    });
    return { status: 200, data: { classes: out } };
  }

  function handleRandom(params, todayStr) {
    const classesCfg = CORE.config.classes || [];
    const reqClass = (params.get('class') || '').trim();
    const reqTopicsSet = new Set();
    for (const raw of [...params.getAll('topic'), ...params.getAll('topics')]) {
      for (const item of String(raw).split(',')) {
        const cleaned = item.trim();
        if (cleaned) reqTopicsSet.add(cleaned);
      }
    }
    const reqThemesSet = new Set();
    for (const raw of [...params.getAll('theme'), ...params.getAll('themes')]) {
      for (const item of String(raw).split(',')) {
        const cleaned = item.trim();
        if (cleaned) reqThemesSet.add(cleaned);
      }
    }
    const reqType = (params.get('type') || '').trim().toLowerCase();
    const reqPaper = (params.get('paper') || '').trim().toLowerCase();
    const reqSection = (params.get('section') || '').trim().toLowerCase();
    const reqTag = (params.get('tag') || '').trim().toLowerCase();
    const includeArchived = ['1', 'true', 'yes'].includes((params.get('includeArchived') || '0').trim().toLowerCase());
    const useSavedThemes = ['1', 'true', 'yes'].includes((params.get('useSavedThemes') || '0').trim().toLowerCase());
    const excludeId = (params.get('exclude') || '').trim();

    const targetClasses = reqClass ? classesCfg.filter((c) => c.slug === reqClass) : classesCfg;
    const prog = buildProgressPayload(todayStr);
    if (useSavedThemes && reqClass && !reqTopicsSet.size && !reqThemesSet.size) {
      const savedThemes = (prog.dailyThemes || {})[reqClass] || [];
      for (const th of savedThemes) reqThemesSet.add(th);
    }
    const solvedRoot = prog.solvedQuestions || {};
    const todayAssigns = {};
    for (const card of prog.dailyCards || []) {
      todayAssigns[card.classSlug] = card.dailyQuestion ? card.dailyQuestion.id : null;
    }

    let candidates = [];
    for (const c of targetClasses) {
      let qs = ((CORE.classSummaries || {})[c.slug]?.questions || []).map((q) => ({ ...q, classSlug: c.slug }));
      if (reqTopicsSet.size || reqThemesSet.size) {
        qs = qs.filter((q) => reqTopicsSet.has(q.topicCode) || reqThemesSet.has(q.theme));
      }
      if (reqType === 'structured' || reqType === 'mcq') {
        qs = qs.filter((q) => (q.questionType || 'structured') === reqType);
      }
      if (['paper1', 'paper2', 'paper3', 'topic'].includes(reqPaper)) {
        qs = qs.filter((q) => q.paper === reqPaper);
      }
      if (reqSection === 'past-paper' || reqSection === 'topic-practice') {
        qs = qs.filter((q) => q.section === reqSection);
      }
      if (reqTag) {
        qs = qs.filter((q) => (q.subtopics || []).some((st) => String(st).toLowerCase().includes(reqTag)));
      }
      candidates.push(...qs);
    }

    if (!includeArchived) {
      const active = candidates.filter((q) => !q.archived);
      if (active.length) candidates = active;
    }

    if (!candidates.length) {
      return { status: 404, data: { error: 'No past paper questions available for this filter' } };
    }

    let pool = candidates.filter((q) => q.id !== excludeId);
    if (!pool.length) pool = candidates;

    const nonDaily = pool.filter((q) => q.id !== todayAssigns[q.classSlug]);
    if (nonDaily.length) pool = nonDaily;

    const unsolved = pool.filter((q) => !((solvedRoot[q.classSlug] || {})[q.id]));
    if (unsolved.length) pool = unsolved;

    if (reqClass === 'physics') {
      const withParts = pool.filter((q) => (q.partCount || 0) > 0);
      if (withParts.length) pool = withParts;
    }

    const picked = pool[Math.floor(Math.random() * pool.length)];
    return {
      status: 200,
      data: {
        classSlug: picked.classSlug,
        questionId: picked.id,
        topicCode: picked.topicCode,
        questionType: picked.questionType || 'structured',
        label: picked.label || picked.id,
        url: toRelative(
          `/past-papers/?class=${encodeURIComponent(picked.classSlug)}&q=${encodeURIComponent(picked.id)}&mode=random`
        )
      }
    };
  }

  function handlePdfPages(params) {
    let rawFile = (params.get('file') || '').split('#')[0].trim();
    try {
      rawFile = decodeURIComponent(rawFile);
    } catch (_) {}
    for (const prefix of ['/past-papers/pdf-library/files/', 'past-papers/pdf-library/files/', 'files/', '/']) {
      if (rawFile.startsWith(prefix)) {
        rawFile = rawFile.slice(prefix.length);
        break;
      }
    }
    const entry = (CORE.pdfPages || {})[rawFile];
    if (!entry) {
      return { status: 404, data: { error: `Offline PDF pages not bundled for: ${rawFile}` } };
    }
    return {
      status: 200,
      data: {
        pageCount: entry.pageCount,
        pages: entry.pages.map((p) => ROOT + p.replace(/^\/+/, '')),
        pdfUrl: ROOT + entry.pdfUrl.replace(/^\/+/, '')
      }
    };
  }

  // ---------- Response Helpers & Fetch Interceptor ----------
  function jsonResponse(obj, status = 200) {
    return new Response(JSON.stringify(obj), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }

  function textResponse(text, contentType, status = 200) {
    return new Response(text, {
      status,
      headers: { 'Content-Type': contentType }
    });
  }

  const nativeFetch = window.fetch ? window.fetch.bind(window) : null;

  window.fetch = async function offlineFetch(input, init = {}) {
    const rawUrl = typeof input === 'string' ? input : input && input.url ? input.url : String(input);
    const method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();

    // Parse path & query safely (works even on file://)
    let pathOnly = rawUrl;
    let queryStr = '';
    const qIdx = rawUrl.indexOf('?');
    if (qIdx >= 0) {
      pathOnly = rawUrl.slice(0, qIdx);
      queryStr = rawUrl.slice(qIdx + 1);
    }
    const hashIdx = pathOnly.indexOf('#');
    if (hashIdx >= 0) pathOnly = pathOnly.slice(0, hashIdx);

    const params = new URLSearchParams(queryStr);
    const todayStr = normalizeDateStr(params.get('date'));

    // 1. Offline API endpoints
    if (pathOnly === '/api/classes' || pathOnly.endsWith('/api/classes')) {
      return jsonResponse(buildClassesPayload(todayStr), 200);
    }
    if (pathOnly === '/api/progress' || pathOnly.endsWith('/api/progress')) {
      return jsonResponse(buildProgressPayload(todayStr), 200);
    }
    if (pathOnly === '/api/progress/solve' && method === 'POST') {
      let body = {};
      try {
        body = JSON.parse(init.body || '{}');
      } catch (_) {}
      const res = handleSolve(body);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/progress/star' && method === 'POST') {
      let body = {};
      try {
        body = JSON.parse(init.body || '{}');
      } catch (_) {}
      const res = handleStar(body);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/progress/daily-classes' && method === 'POST') {
      let body = {};
      try {
        body = JSON.parse(init.body || '{}');
      } catch (_) {}
      const res = handleDailyClasses(body);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/progress/preferences' && method === 'POST') {
      let body = {};
      try {
        body = JSON.parse(init.body || '{}');
      } catch (_) {}
      const res = handlePreferences(body);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/past-papers/random' || pathOnly.endsWith('/api/past-papers/random')) {
      const res = handleRandom(params, todayStr);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/past-papers' || pathOnly.endsWith('/api/past-papers')) {
      const res = await handlePastPapers(params);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/pdf-pages' || pathOnly.endsWith('/api/pdf-pages')) {
      const res = handlePdfPages(params);
      return jsonResponse(res.data, res.status);
    }
    if (pathOnly === '/api/pdf-library' || pathOnly.endsWith('/api/pdf-library')) {
      const lib = CORE.pdfLibrary || { version: 1, subjects: {} };
      const reqClass = (params.get('class') || '').trim();
      if (reqClass) {
        return jsonResponse({ subject: (lib.subjects || {})[reqClass] || null, slug: reqClass }, 200);
      }
      return jsonResponse(lib, 200);
    }

    // 2. Class manifests (/physics/lessons/manifest.json, /chemistry/past-papers/manifest.json)
    const manifestMatch = pathOnly.match(/(?:^|\/)([a-z0-9-]+)\/(lessons|past-papers)\/manifest\.json$/i);
    if (manifestMatch) {
      const slug = manifestMatch[1];
      const kind = manifestMatch[2];
      const map = kind === 'lessons' ? CORE.lessonManifests || {} : CORE.ppManifests || {};
      const data = map[slug] || { topics: [] };
      return jsonResponse(data, 200);
    }

    // 3. PDF sync tags
    if (pathOnly.endsWith('/pdf-library/sync-tags.json')) {
      return jsonResponse(CORE.syncTags || {}, 200);
    }

    // 4. Inline SVG assets (avoid CORS errors on file://)
    if (pathOnly.toLowerCase().endsWith('.svg')) {
      const cleanPath = pathOnly.replace(/^(?:\.\.\/)+|^\.\//, '').replace(/^\/+/, '');
      const slugMatch = cleanPath.match(/^([a-z0-9-]+)\//);
      if (slugMatch && KNOWN_SLUGS.has(slugMatch[1])) {
        await ensureClassSvgs(slugMatch[1]);
      }
      const svgMap = window.__IB_OFFLINE_SVGS__ || {};
      const hit = svgMap[cleanPath] || svgMap['/' + cleanPath];
      if (typeof hit === 'string') {
        return textResponse(hit, 'image/svg+xml; charset=utf-8', 200);
      }
    }

    if (nativeFetch) {
      return nativeFetch(input, init);
    }
    return jsonResponse({ error: 'Offline resource unavailable' }, 404);
  };

  // ---------- Progress Export / Import Backup (integrated into IBSettings modal) ----------
  function exportProgress() {
    const data = loadProgressRaw();
    const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ib-hub-progress-${localDateISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importProgressFile(file, statusEl) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || (!parsed.solvedQuestions && !parsed.dailyLog)) {
          throw new Error('Not a valid IB Teaching Hub progress.json file.');
        }
        saveProgressRaw(normalizeProgressSchema(parsed));
        if (statusEl) statusEl.textContent = 'Restored — reloading…';
        setTimeout(() => window.location.reload(), 350);
      } catch (err) {
        if (statusEl) statusEl.textContent = err.message || 'Invalid JSON file.';
      }
    };
    reader.readAsText(file);
  }

  function attachBackupControlsToSettings() {
    if (!window.IBSettings || typeof window.IBSettings.open !== 'function') return;
    const origOpen = window.IBSettings.open;
    window.IBSettings.open = function wrappedOpen() {
      origOpen();
      const body = document.querySelector('#ib-settings-modal .ib-settings-body');
      if (!body || body.querySelector('#ib-offline-backup-group')) return;
      const I = window.IBIcons;
      const group = document.createElement('div');
      group.className = 'ib-settings-group';
      group.id = 'ib-offline-backup-group';
      group.innerHTML = `
        <div class="ib-settings-label-row">
          <span class="ib-settings-label">Offline Progress</span>
          <span class="ib-settings-meta" id="ib-offline-backup-status">Saved on device</span>
        </div>
        <div class="ib-seg-control cols-2" role="group" aria-label="Offline progress backup">
          <button type="button" class="ib-seg-btn" id="ib-offline-export-btn">
            ${I ? I.svg('file-text', 'ib-icon-sm') : ''} Export JSON
          </button>
          <button type="button" class="ib-seg-btn" id="ib-offline-import-btn">
            ${I ? I.svg('archive', 'ib-icon-sm') : ''} Import JSON
          </button>
        </div>
        <input type="file" id="ib-offline-import-input" accept="application/json,.json" hidden />
      `;
      body.appendChild(group);

      const statusEl = group.querySelector('#ib-offline-backup-status');
      const fileInput = group.querySelector('#ib-offline-import-input');
      group.querySelector('#ib-offline-export-btn').addEventListener('click', () => {
        exportProgress();
        statusEl.textContent = 'Exported progress.json';
      });
      group.querySelector('#ib-offline-import-btn').addEventListener('click', () => {
        fileInput.value = '';
        fileInput.click();
      });
      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) {
          importProgressFile(fileInput.files[0], statusEl);
        }
      });
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachBackupControlsToSettings);
  } else {
    attachBackupControlsToSettings();
  }

  window.IBOffline = {
    active: true,
    root: ROOT,
    toRelative,
    exportProgress,
    loadProgressRaw,
    saveProgressRaw
  };
})();
