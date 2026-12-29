/* IB Teaching Hub — Lightweight Spotlight Product Tour
 * Zero-dependency SVG-masked gliding spotlight + anchored dual-theme popover.
 * Supports Desktop + Phone UI, Classic & Warm Academic, Light & Dark, keyboard nav.
 */
window.IBProductTour = (() => {
  const I = window.IBIcons;
  const DONE_KEY = 'ib-hub-tour-done';
  const PAD = 10;
  const RADIUS = 12;

  let active = false;
  let steps = [];
  let idx = 0;
  let tourOpts = {};
  let currentRect = null;
  let animRaf = 0;
  let trackRaf = 0;
  let rootEl = null;
  let maskRectEl = null;
  let ringEl = null;
  let popEl = null;
  let arrowEl = null;
  let hintEl = null;
  let hintTimer = 0;

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isDone() {
    try {
      return localStorage.getItem(DONE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function markDone() {
    try {
      localStorage.setItem(DONE_KEY, '1');
    } catch (_) {}
  }

  function reducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function isPhoneUi() {
    return document.documentElement.getAttribute('data-ui') === 'phone' || window.innerWidth <= 640;
  }

  function ensureDom() {
    if (rootEl) return rootEl;
    rootEl = document.createElement('div');
    rootEl.id = 'ib-tour-root';
    rootEl.className = 'ib-tour-root';
    rootEl.setAttribute('aria-hidden', 'true');
    rootEl.innerHTML = `
      <svg class="ib-tour-overlay" aria-hidden="true">
        <defs>
          <mask id="ib-tour-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <rect id="ib-tour-cutout" x="0" y="0" width="0" height="0" rx="${RADIUS}" ry="${RADIUS}" fill="black" />
          </mask>
        </defs>
        <rect class="ib-tour-backdrop" x="0" y="0" width="100%" height="100%" mask="url(#ib-tour-mask)" />
      </svg>
      <div class="ib-tour-ring" id="ib-tour-ring" aria-hidden="true"></div>
      <div class="ib-tour-popover" id="ib-tour-popover" role="dialog" aria-modal="true" aria-labelledby="ib-tour-title">
        <div class="ib-tour-arrow" id="ib-tour-arrow" aria-hidden="true"></div>
        <div class="ib-tour-pop-inner" id="ib-tour-pop-inner"></div>
      </div>
    `;
    document.body.appendChild(rootEl);

    maskRectEl = rootEl.querySelector('#ib-tour-cutout');
    ringEl = rootEl.querySelector('#ib-tour-ring');
    popEl = rootEl.querySelector('#ib-tour-popover');
    arrowEl = rootEl.querySelector('#ib-tour-arrow');

    rootEl.querySelector('.ib-tour-overlay').addEventListener('click', () => stop(true, true));

    window.addEventListener('resize', onViewportChange);
    window.addEventListener('scroll', onViewportChange, true);
    document.addEventListener('keydown', onKeyDown);

    return rootEl;
  }

  function onKeyDown(e) {
    if (!active) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      stop(true, true);
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  }

  function onViewportChange() {
    if (!active) return;
    cancelAnimationFrame(trackRaf);
    trackRaf = requestAnimationFrame(() => {
      const target = getTargetEl(steps[idx]);
      if (!target) return;
      const r = measureTarget(target);
      currentRect = r;
      applyCutout(r);
      positionPopover(r, steps[idx].side || 'auto');
    });
  }

  function getTargetEl(step) {
    if (!step) return null;
    if (typeof step.element === 'string') return document.querySelector(step.element);
    return step.element || null;
  }

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 2 && r.height > 2;
  }

  function measureTarget(el) {
    const raw = el.getBoundingClientRect();
    const pad = PAD;
    const x = Math.max(6, raw.left - pad);
    const y = Math.max(6, raw.top - pad);
    const bottomLimit = isPhoneUi() ? window.innerHeight - 210 : window.innerHeight - 6;
    const maxW = window.innerWidth - x - 6;
    const maxH = Math.max(36, bottomLimit - y);
    const w = Math.min(raw.width + pad * 2, Math.max(24, maxW));
    const h = Math.min(raw.height + pad * 2, maxH);
    return { x, y, w, h };
  }

  function applyCutout(r) {
    if (!maskRectEl || !ringEl || !r) return;
    maskRectEl.setAttribute('x', String(r.x));
    maskRectEl.setAttribute('y', String(r.y));
    maskRectEl.setAttribute('width', String(r.w));
    maskRectEl.setAttribute('height', String(r.h));
    ringEl.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
    ringEl.style.width = `${r.w}px`;
    ringEl.style.height = `${r.h}px`;
  }

  function animateCutoutTo(targetEl, onDone) {
    cancelAnimationFrame(animRaf);
    const initialTo = measureTarget(targetEl);
    if (!currentRect || reducedMotion()) {
      currentRect = initialTo;
      applyCutout(initialTo);
      if (onDone) onDone(initialTo);
      return;
    }
    const from = { ...currentRect };
    const duration = 380;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      // Re-measure live on every frame so smooth scrolling never causes an offset
      const to = measureTarget(targetEl);
      const cur = {
        x: from.x + (to.x - from.x) * ease,
        y: from.y + (to.y - from.y) * ease,
        w: from.w + (to.w - from.w) * ease,
        h: from.h + (to.h - from.h) * ease
      };
      currentRect = cur;
      applyCutout(cur);
      if (t < 1) {
        animRaf = requestAnimationFrame(frame);
      } else {
        const finalRect = measureTarget(targetEl);
        currentRect = finalRect;
        applyCutout(finalRect);
        if (onDone) onDone(finalRect);
      }
    }
    animRaf = requestAnimationFrame(frame);
  }

  function positionPopover(rect, preferredSide) {
    if (!popEl || !arrowEl) return;
    if (isPhoneUi()) {
      popEl.classList.add('is-sheet');
      popEl.style.left = '';
      popEl.style.top = '';
      arrowEl.style.display = 'none';
      return;
    }
    popEl.classList.remove('is-sheet');
    arrowEl.style.display = '';

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 14;
    const margin = 16;
    const pw = popEl.offsetWidth || 320;
    const ph = popEl.offsetHeight || 160;

    const spaceBottom = vh - (rect.y + rect.h) - margin;
    const spaceTop = rect.y - margin;
    const spaceRight = vw - (rect.x + rect.w) - margin;
    const spaceLeft = rect.x - margin;

    let side = preferredSide;
    if (side === 'auto') {
      if (spaceBottom >= ph + gap) side = 'bottom';
      else if (spaceTop >= ph + gap) side = 'top';
      else if (spaceRight >= pw + gap) side = 'right';
      else if (spaceLeft >= pw + gap) side = 'left';
      else side = spaceBottom >= spaceTop ? 'bottom' : 'top';
    } else {
      if (side === 'bottom' && spaceBottom < ph + gap && spaceTop >= ph + gap) side = 'top';
      if (side === 'top' && spaceTop < ph + gap && spaceBottom >= ph + gap) side = 'bottom';
      if (side === 'right' && spaceRight < pw + gap && spaceLeft >= pw + gap) side = 'left';
      if (side === 'left' && spaceLeft < pw + gap && spaceRight >= pw + gap) side = 'right';
    }

    let left = 0;
    let top = 0;
    const centerX = rect.x + rect.w / 2;
    const centerY = rect.y + rect.h / 2;

    if (side === 'bottom') {
      top = Math.min(vh - ph - margin, rect.y + rect.h + gap);
      left = Math.max(margin, Math.min(vw - pw - margin, centerX - pw / 2));
      arrowEl.dataset.side = 'top';
      arrowEl.style.left = `${Math.max(18, Math.min(pw - 18, centerX - left))}px`;
      arrowEl.style.top = '';
    } else if (side === 'top') {
      top = Math.max(margin, rect.y - ph - gap);
      left = Math.max(margin, Math.min(vw - pw - margin, centerX - pw / 2));
      arrowEl.dataset.side = 'bottom';
      arrowEl.style.left = `${Math.max(18, Math.min(pw - 18, centerX - left))}px`;
      arrowEl.style.top = '';
    } else if (side === 'right') {
      left = Math.min(vw - pw - margin, rect.x + rect.w + gap);
      top = Math.max(margin, Math.min(vh - ph - margin, centerY - ph / 2));
      arrowEl.dataset.side = 'left';
      arrowEl.style.top = `${Math.max(18, Math.min(ph - 18, centerY - top))}px`;
      arrowEl.style.left = '';
    } else {
      left = Math.max(margin, rect.x - pw - gap);
      top = Math.max(margin, Math.min(vh - ph - margin, centerY - ph / 2));
      arrowEl.dataset.side = 'right';
      arrowEl.style.top = `${Math.max(18, Math.min(ph - 18, centerY - top))}px`;
      arrowEl.style.left = '';
    }

    popEl.style.left = `${Math.round(left)}px`;
    popEl.style.top = `${Math.round(top)}px`;
  }

  function renderPopoverContent(step) {
    const inner = popEl.querySelector('#ib-tour-pop-inner');
    const isFirst = idx === 0;
    const isLast = idx === steps.length - 1;
    const dots = steps
      .map((_, i) => `<span class="ib-tour-dot ${i === idx ? 'active' : i < idx ? 'done' : ''}"></span>`)
      .join('');

    inner.innerHTML = `
      <div class="ib-tour-head">
        <span class="meta-code">${idx + 1} / ${steps.length}</span>
        <button type="button" class="ib-tour-close" id="ib-tour-close" aria-label="Close tour">
          ${I ? I.svg('x', 'ib-icon-sm') : '×'}
        </button>
      </div>
      <h3 class="ib-tour-title" id="ib-tour-title">${esc(step.title)}</h3>
      <p class="ib-tour-desc">${step.description}</p>
      <div class="ib-tour-foot">
        <div class="ib-tour-dots" aria-hidden="true">${dots}</div>
        <div class="ib-tour-actions">
          ${
            isFirst
              ? `<button type="button" class="ib-tour-btn ghost" id="ib-tour-skip">Skip</button>`
              : `<button type="button" class="ib-tour-btn" id="ib-tour-prev">${I ? I.svg('arrow-left', 'ib-icon-sm') : ''} Back</button>`
          }
          <button type="button" class="ib-tour-btn primary" id="ib-tour-next">
            ${isLast ? (step.doneLabel || 'Done') : (step.nextLabel || 'Next')}
            ${isLast ? (I ? I.svg('check', 'ib-icon-sm') : '') : (I ? I.svg('arrow-right', 'ib-icon-sm') : '')}
          </button>
        </div>
      </div>
    `;

    inner.querySelector('#ib-tour-close').addEventListener('click', () => stop(true, true));
    const skipBtn = inner.querySelector('#ib-tour-skip');
    if (skipBtn) skipBtn.addEventListener('click', () => stop(true, true));
    const prevBtn = inner.querySelector('#ib-tour-prev');
    if (prevBtn) prevBtn.addEventListener('click', prev);
    inner.querySelector('#ib-tour-next').addEventListener('click', next);
  }

  function showStep(stepIndex) {
    if (!active) return;
    idx = stepIndex;
    const step = steps[idx];
    const target = getTargetEl(step);
    if (!target) {
      if (idx + 1 < steps.length) showStep(idx + 1);
      else stop(true);
      return;
    }

    popEl.classList.remove('visible');

    // Scroll target into comfortable view if needed
    const preRect = target.getBoundingClientRect();
    const safeBottom = isPhoneUi() ? window.innerHeight - 230 : window.innerHeight - 90;
    const outOfView = preRect.top < 70 || preRect.bottom > safeBottom;
    if (outOfView) {
      target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: isPhoneUi() ? 'start' : 'center' });
    }

    const settleMs = outOfView && !reducedMotion() ? 220 : 20;
    const stepToken = idx;
    setTimeout(() => {
      if (!active || idx !== stepToken) return;
      renderPopoverContent(step);
      animateCutoutTo(target, (finalRect) => {
        if (!active || idx !== stepToken) return;
        positionPopover(finalRect, step.side || 'auto');
        requestAnimationFrame(() => popEl.classList.add('visible'));
      });
      // Safety re-snap in case native smooth scroll settles after animation completes
      setTimeout(() => {
        if (!active || idx !== stepToken) return;
        const settled = measureTarget(target);
        currentRect = settled;
        applyCutout(settled);
        positionPopover(settled, step.side || 'auto');
      }, 420);
    }, settleMs);
  }

  function next() {
    if (!active) return;
    if (idx + 1 < steps.length) showStep(idx + 1);
    else stop(true, false);
  }

  function prev() {
    if (!active || idx <= 0) return;
    showStep(idx - 1);
  }

  function dismissRevisitHint() {
    clearTimeout(hintTimer);
    if (!hintEl) return;
    const el = hintEl;
    hintEl = null;
    el.classList.remove('visible');
    setTimeout(() => el.remove(), 220);
  }

  function showRevisitHint(anchorSelector, message) {
    const anchor = typeof anchorSelector === 'string' ? document.querySelector(anchorSelector) : anchorSelector;
    if (!isElementVisible(anchor)) return;

    dismissRevisitHint();

    // Subtle non-blocking pulse ring on the Settings button
    anchor.classList.remove('ib-tour-anchor-pulse');
    void anchor.offsetWidth;
    anchor.classList.add('ib-tour-anchor-pulse');
    setTimeout(() => anchor.classList.remove('ib-tour-anchor-pulse'), 1400);

    const hint = document.createElement('div');
    hint.className = 'ib-tour-hint';
    hint.setAttribute('role', 'status');
    hint.setAttribute('aria-live', 'polite');
    hint.innerHTML = `
      <span class="ib-tour-hint-arrow" aria-hidden="true"></span>
      <span class="ib-tour-hint-ico" aria-hidden="true">${I ? I.svg('lightbulb', 'ib-icon-sm') : ''}</span>
      <span class="ib-tour-hint-text">${message}</span>
      <button type="button" class="ib-tour-hint-close" aria-label="Dismiss">${I ? I.svg('x', 'ib-icon-sm') : '×'}</button>
    `;
    document.body.appendChild(hint);
    hintEl = hint;

    const positionHint = () => {
      if (!hintEl || !isElementVisible(anchor)) return;
      const r = anchor.getBoundingClientRect();
      const hw = hint.offsetWidth || 240;
      const margin = 12;
      const anchorCx = r.left + r.width / 2;
      const left = Math.max(margin, Math.min(window.innerWidth - hw - margin, anchorCx - hw / 2));
      const top = Math.max(margin, Math.min(window.innerHeight - 60, r.bottom + 10));
      hint.style.left = `${Math.round(left)}px`;
      hint.style.top = `${Math.round(top)}px`;
      const arrow = hint.querySelector('.ib-tour-hint-arrow');
      if (arrow) {
        arrow.style.left = `${Math.round(Math.max(16, Math.min(hw - 16, anchorCx - left)))}px`;
      }
    };

    if (anchor.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
      setTimeout(positionHint, 260);
    }
    positionHint();
    requestAnimationFrame(() => hint.classList.add('visible'));

    const scheduleAutoHide = (ms = 4800) => {
      clearTimeout(hintTimer);
      hintTimer = setTimeout(dismissRevisitHint, ms);
    };
    scheduleAutoHide();

    hint.addEventListener('mouseenter', () => clearTimeout(hintTimer));
    hint.addEventListener('mouseleave', () => scheduleAutoHide(2400));
    hint.querySelector('.ib-tour-hint-close').addEventListener('click', (e) => {
      e.stopPropagation();
      dismissRevisitHint();
    });

    const onOutside = (e) => {
      if (!hintEl) {
        document.removeEventListener('pointerdown', onOutside, true);
        return;
      }
      if (!hintEl.contains(e.target)) {
        dismissRevisitHint();
        document.removeEventListener('pointerdown', onOutside, true);
      }
    };
    setTimeout(() => document.addEventListener('pointerdown', onOutside, true), 50);
  }

  function start(rawSteps, opts = {}) {
    const valid = (rawSteps || []).filter((s) => isElementVisible(getTargetEl(s)));
    if (!valid.length) return;
    if (!opts.force && isDone()) return;

    dismissRevisitHint();
    ensureDom();
    steps = valid;
    tourOpts = opts || {};
    idx = 0;
    active = true;
    currentRect = null;

    rootEl.classList.add('open');
    rootEl.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => rootEl.classList.add('entering'));
    showStep(0);
  }

  function stop(complete = true, skipped = false) {
    if (!active) return;
    active = false;
    cancelAnimationFrame(animRaf);
    cancelAnimationFrame(trackRaf);
    if (complete) markDone();
    if (popEl) popEl.classList.remove('visible');
    if (rootEl) {
      rootEl.classList.remove('entering');
      setTimeout(() => {
        if (!active && rootEl) {
          rootEl.classList.remove('open');
          rootEl.setAttribute('aria-hidden', 'true');
        }
      }, 220);
    }
    if (skipped && tourOpts.revisitAnchor) {
      const anchor = tourOpts.revisitAnchor;
      const msg = tourOpts.revisitText || 'Continue tour anytime in <strong>Settings</strong>';
      setTimeout(() => showRevisitHint(anchor, msg), 240);
    }
  }

  return { start, stop, isDone, markDone };
})();
