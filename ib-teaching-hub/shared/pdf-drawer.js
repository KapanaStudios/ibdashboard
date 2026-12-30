/* IB Teaching Hub — Shared Per-Class Past Paper PDF Drawer (Plan A: Exam-Type Shelf + Smooth Shared Tray) */
(() => {
  const COMPLETED_KEY = 'ib-pdf-completed-v1';

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCompletedMap() {
    try {
      const raw = localStorage.getItem(COMPLETED_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function toAppUrl(path) {
    if (window.IBOffline && typeof window.IBOffline.toRelative === 'function') {
      return window.IBOffline.toRelative(path);
    }
    return path;
  }

  async function fetchSubjectPdfData(slug) {
    // 1. Offline static bundle embedded data
    if (window.__IB_OFFLINE_CORE__ && window.__IB_OFFLINE_CORE__.pdfLibrary?.subjects?.[slug]) {
      return window.__IB_OFFLINE_CORE__.pdfLibrary.subjects[slug];
    }
    // 2. Local / hosted server dynamic merged API (local library + inbox + ibdocs)
    try {
      const res = await fetch(`/api/pdf-library?class=${encodeURIComponent(slug)}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.subject) return data.subject;
      }
    } catch (_) {
      // Fall through to static catalog
    }
    // 3. Static catalog fallback (e.g., Cloudflare Pages static deploy)
    try {
      const res = await fetch(toAppUrl('/shared/pdf-catalog.json'));
      if (res.ok) {
        const data = await res.json();
        const subj = data?.subjects?.[slug];
        if (subj) {
          const items = (subj.items || []).filter((it) => (it.syllabus || 'current') === 'current');
          const counts = {};
          items.forEach((it) => {
            counts[it.paperType] = (counts[it.paperType] || 0) + 1;
          });
          const paperTypes = (subj.paperTypes || [])
            .map((pt) => ({ ...pt, count: counts[pt.id] || 0 }))
            .filter((pt) => !(pt.hideIfEmpty && pt.count === 0));
          return {
            ...subj,
            items,
            paperTypes,
            totalCount: items.length,
            localCount: items.filter((it) => it.localAvailable).length,
          };
        }
      }
    } catch (_) {
      // Unavailable
    }
    return null;
  }

  function buildViewerUrl(slug, item, paperTypeMeta) {
    const params = new URLSearchParams();
    params.set('subject', slug);
    params.set('id', item.id || '');
    params.set('paper', item.paperUrl || item.paperDocUrl || '');
    if (item.markschemeUrl || item.markschemeDocUrl) {
      params.set('markscheme', item.markschemeUrl || item.markschemeDocUrl);
    }
    if (item.paperPage) params.set('paperPage', String(item.paperPage));
    if (item.msPage) params.set('msPage', String(item.msPage));
    const displayTitle = [item.session, item.title].filter(Boolean).join(' · ');
    params.set('title', displayTitle || 'Past Paper PDF');
    if (paperTypeMeta?.durationMin) {
      params.set('duration', String(paperTypeMeta.durationMin));
    }
    if (item.paperDocUrl) params.set('paperDoc', item.paperDocUrl);
    if (item.markschemeDocUrl) params.set('msDoc', item.markschemeDocUrl);
    return toAppUrl(`/past-papers/pdfs/viewer.html?${params.toString()}`);
  }

  function sessionFilterKey(item) {
    if (item.paperType === 'topics') return item.session || 'Topics';
    if (String(item.session || '').toLowerCase().includes('specimen')) return 'Specimen';
    return item.year ? String(item.year) : item.session || 'Other';
  }

  function sortSessionFilterKeys(keys) {
    return keys.sort((a, b) => {
      if (a === 'Specimen') return 1;
      if (b === 'Specimen') return -1;
      const na = Number(a);
      const nb = Number(b);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return nb - na;
      return a.localeCompare(b, undefined, { numeric: true });
    });
  }

  async function mountDrawer(root) {
    const slug = root.dataset.pdfDrawer || document.body.dataset.subject;
    if (!slug) return;

    const I = window.IBIcons;
    const svg = (name, cls = 'ib-icon-sm') => (I ? I.svg(name, cls) : '');

    root.classList.add('pdf-drawer-section');
    const data = await fetchSubjectPdfData(slug);
    if (!data || !data.paperTypes || !data.paperTypes.length) {
      root.innerHTML = '';
      return;
    }

    let activeTypeId = null;
    let selectedYear = 'all';
    let selectedLevel = 'all';
    let completedMap = getCompletedMap();

    const paperTypes = data.paperTypes;
    const allItems = data.items || [];

    root.innerHTML = `
      <div class="pdf-drawer-head">
        <div class="pdf-drawer-head-left">
          <span class="accent-tick"></span>
          <h2 id="source-paper-title">Past Paper PDFs</h2>
        </div>
        <span class="pdf-drawer-meta">${esc(data.syllabusNote || '')}${data.totalCount ? ` · ${data.totalCount} ${data.totalCount === 1 ? 'paper' : 'papers'}` : ''}</span>
      </div>
      <div class="pdf-type-grid" role="tablist" aria-label="Exam paper types"></div>
      <div class="pdf-tray-shell" id="pdf-tray-shell" aria-live="polite">
        <div class="pdf-tray-overflow">
          <div class="pdf-tray-panel" id="pdf-tray-panel"></div>
        </div>
      </div>
    `;

    const gridEl = root.querySelector('.pdf-type-grid');
    const shellEl = root.querySelector('#pdf-tray-shell');
    const panelEl = root.querySelector('#pdf-tray-panel');

    function renderCards() {
      gridEl.innerHTML = paperTypes
        .map((pt) => {
          const isActive = pt.id === activeTypeId;
          const cnt = pt.count || 0;
          const countLabel = `${cnt} ${cnt === 1 ? 'PDF' : 'PDFs'}`;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${isActive ? 'true' : 'false'}"
              aria-expanded="${isActive ? 'true' : 'false'}"
              aria-controls="pdf-tray-panel"
              class="pdf-type-card ${isActive ? 'is-active' : ''}"
              data-paper-type="${esc(pt.id)}"
            >
              <div class="pdf-type-top">
                <span class="pdf-type-code">${esc(pt.code || pt.label)}</span>
                <span class="pdf-type-count">${esc(countLabel)}</span>
              </div>
              <h3 class="pdf-type-title">${esc(pt.label)}</h3>
              <p class="pdf-type-sub">${esc(pt.subtitle || '')}</p>
              <div class="pdf-type-foot">
                <span>${isActive ? 'Viewing papers' : 'Show papers'}</span>
                <span class="pdf-type-chev">${svg('chevron-down')}</span>
              </div>
            </button>
          `;
        })
        .join('');

      gridEl.querySelectorAll('.pdf-type-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const typeId = btn.dataset.paperType;
          if (activeTypeId === typeId) {
            activeTypeId = null;
            shellEl.classList.remove('is-open');
            renderCards();
          } else {
            activeTypeId = typeId;
            selectedYear = 'all';
            selectedLevel = 'all';
            completedMap = getCompletedMap();
            renderCards();
            renderTray();
            requestAnimationFrame(() => {
              shellEl.classList.add('is-open');
            });
          }
        });
      });
    }

    function renderTray() {
      if (!activeTypeId) return;
      const pt = paperTypes.find((x) => x.id === activeTypeId);
      if (!pt) return;

      const typeItems = allItems.filter((it) => it.paperType === activeTypeId);
      const yearKeys = sortSessionFilterKeys([...new Set(typeItems.map(sessionFilterKey))]);
      const levels = [...new Set(typeItems.map((it) => it.level).filter((l) => l === 'HL' || l === 'SL'))];

      const showYearFilters = typeItems.length > 8 && yearKeys.length > 1;
      const showLevelFilters = levels.length > 1;

      const filtered = typeItems.filter((it) => {
        if (selectedYear !== 'all' && sessionFilterKey(it) !== selectedYear) return false;
        if (selectedLevel !== 'all' && it.level !== selectedLevel && it.level !== 'HLSL' && it.level !== 'HL & SL') {
          return false;
        }
        return true;
      });

      // Group filtered items by session preserving order
      const groups = new Map();
      filtered.forEach((it) => {
        const key = it.session || 'Papers';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(it);
      });

      const filtersHtml =
        showYearFilters || showLevelFilters
          ? `
            <div class="pdf-tray-filters">
              ${
                showYearFilters
                  ? `<div class="pdf-filter-group" role="group" aria-label="Filter by year">
                      <button type="button" class="pdf-filter-pill ${selectedYear === 'all' ? 'is-active' : ''}" data-filter-year="all">All (${typeItems.length})</button>
                      ${yearKeys
                        .map(
                          (yk) =>
                            `<button type="button" class="pdf-filter-pill ${selectedYear === yk ? 'is-active' : ''}" data-filter-year="${esc(yk)}">${esc(yk)}</button>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }
              ${
                showLevelFilters
                  ? `<div class="pdf-filter-group" role="group" aria-label="Filter by level">
                      <button type="button" class="pdf-filter-pill ${selectedLevel === 'all' ? 'is-active' : ''}" data-filter-level="all">HL &amp; SL</button>
                      ${levels
                        .map(
                          (lv) =>
                            `<button type="button" class="pdf-filter-pill ${selectedLevel === lv ? 'is-active' : ''}" data-filter-level="${esc(lv)}">${esc(lv)}</button>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }
            </div>
          `
          : '';

      const groupsHtml =
        groups.size > 0
          ? [...groups.entries()]
              .map(([sessionName, rows]) => {
                const rowsHtml = rows
                  .map((item) => {
                    const hasMs = Boolean(item.markschemeUrl || item.markschemeDocUrl);
                    const viewerUrl = buildViewerUrl(slug, item, pt);
                    const rawPaperHref = item.localAvailable
                      ? toAppUrl(item.paperUrl)
                      : item.paperDocUrl || item.paperUrl;
                    const rawMsHref = hasMs
                      ? item.localAvailable && item.markschemeUrl?.startsWith('/')
                        ? toAppUrl(item.markschemeUrl)
                        : item.markschemeDocUrl || item.markschemeUrl
                      : '';
                    const isDone = Boolean(completedMap[item.id]);

                    const primaryLabel = hasMs ? 'Practice' : 'Open Viewer';
                    const primaryIcon = hasMs ? svg('split-view') : svg('file-text');

                    return `
                      <div class="pdf-row">
                        <div class="pdf-row-info">
                          ${item.paperType === 'topics' && item.zone ? `<span class="pdf-row-code">${esc(item.zone)}</span>` : ''}
                          <span class="pdf-row-title">${esc(item.title)}</span>
                          ${item.note ? `<span class="pdf-row-note">· ${esc(item.note)}</span>` : ''}
                          ${item.localAvailable ? `<span class="pdf-row-badge local">Local</span>` : ''}
                          ${isDone ? `<span class="pdf-row-badge done">${svg('check')} Done</span>` : ''}
                        </div>
                        <div class="pdf-row-actions">
                          <a class="pdf-act-btn primary" href="${esc(viewerUrl)}">${primaryIcon} ${primaryLabel}</a>
                          <a class="pdf-act-btn" href="${esc(rawPaperHref)}" target="_blank" rel="noopener" title="Open Question PDF directly">PDF ${svg('external-link')}</a>
                          ${
                            hasMs
                              ? `<a class="pdf-act-btn" href="${esc(rawMsHref)}" target="_blank" rel="noopener" title="Open Markscheme directly">MS ${svg('external-link')}</a>`
                              : ''
                          }
                        </div>
                      </div>
                    `;
                  })
                  .join('');

                return `
                  <div class="pdf-session-group">
                    <div class="pdf-session-label">${esc(sessionName)}</div>
                    <div class="pdf-row-list">${rowsHtml}</div>
                  </div>
                `;
              })
              .join('')
          : `<div class="pdf-empty-msg">No papers match the selected filter.</div>`;

      panelEl.innerHTML = `
        <div class="pdf-tray-header">
          <div class="pdf-tray-heading">
            <h3>${esc(pt.label)}</h3>
            <span class="pdf-tray-sub">${esc(pt.subtitle || '')} · ${filtered.length} shown</span>
          </div>
          <button type="button" class="pdf-tray-close" aria-label="Collapse paper list">${svg('x')} Close</button>
        </div>
        ${filtersHtml}
        ${groupsHtml}
        ${
          data.ibdocsCatalogUrl
            ? `<div class="pdf-tray-foot">
                <span>${esc(data.syllabusNote || 'Current syllabus papers')}</span>
                <a href="${esc(data.ibdocsCatalogUrl)}" target="_blank" rel="noopener">Full subject archive on IB Docs ${svg('external-link')}</a>
              </div>`
            : ''
        }
      `;

      panelEl.querySelector('.pdf-tray-close')?.addEventListener('click', () => {
        activeTypeId = null;
        shellEl.classList.remove('is-open');
        renderCards();
      });

      panelEl.querySelectorAll('[data-filter-year]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedYear = btn.dataset.filterYear;
          renderTray();
        });
      });

      panelEl.querySelectorAll('[data-filter-level]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLevel = btn.dataset.filterLevel;
          renderTray();
        });
      });
    }

    renderCards();
  }

  function initAll() {
    document.querySelectorAll('[data-pdf-drawer]').forEach((el) => {
      mountDrawer(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
