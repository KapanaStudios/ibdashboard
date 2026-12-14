/* IB Teaching Hub — Custom Minimalist Stroke SVG Icon Library + Global Style Sync */
(() => {
  const savedStyle = localStorage.getItem('ib-hub-style') || 'classic';
  document.documentElement.setAttribute('data-style', savedStyle);
})();

window.IBIcons = (() => {
  const PATHS = {
    // Subject Icons
    physics: `
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/>
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/>
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)"/>
    `,
    chemistry: `
      <path d="M9 3h6"/>
      <path d="M10 3v5.2L4.6 18.4A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.8-2.6L14 8.2V3"/>
      <path d="M7.5 14.5h9"/>
    `,
    'math-aa-hl': `
      <path d="M15.5 4.5c-1.4 0-2.1 1-2.5 3.2l-2 8.6c-.4 2.2-1.1 3.2-2.5 3.2"/>
      <path d="M8.5 12h7"/>
    `,
    'math-ai': `
      <path d="M4 20h16"/>
      <path d="M4 4v16"/>
      <path d="M6.5 16.5l4-4.5 3.5 2.5 5-7"/>
      <circle cx="10.5" cy="12" r="1.2" fill="currentColor" stroke="none"/>
      <circle cx="14" cy="14.5" r="1.2" fill="currentColor" stroke="none"/>
      <circle cx="19" cy="7.5" r="1.2" fill="currentColor" stroke="none"/>
    `,
    'computer-science': `
      <polyline points="8 7 3 12 8 17"/>
      <polyline points="16 7 21 12 16 17"/>
      <line x1="14" y1="5" x2="10" y2="19"/>
    `,

    // UI Chrome Icons
    sun: `
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
    `,
    moon: `
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>
    `,
    hub: `
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/>
    `,
    'arrow-left': `<path d="M19 12H5"/><polyline points="11 18 5 12 11 6"/>`,
    'arrow-right': `<path d="M5 12h14"/><polyline points="13 6 19 12 13 18"/>`,
    shuffle: `
      <polyline points="16 3 21 3 21 8"/>
      <line x1="4" y1="20" x2="21" y2="3"/>
      <polyline points="21 16 21 21 16 21"/>
      <line x1="15" y1="15" x2="21" y2="21"/>
      <line x1="4" y1="4" x2="9" y2="9"/>
    `,
    book: `
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      <line x1="8" y1="7" x2="16" y2="7"/>
      <line x1="8" y1="11" x2="14" y2="11"/>
    `,
    'file-text': `
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="8" y1="13" x2="16" y2="13"/>
      <line x1="8" y1="17" x2="13" y2="17"/>
    `,
    sliders: `
      <line x1="4" y1="7" x2="20" y2="7"/>
      <line x1="4" y1="17" x2="20" y2="17"/>
      <circle cx="9" cy="7" r="2" fill="var(--surface, #fff)"/>
      <circle cx="15" cy="17" r="2" fill="var(--surface, #fff)"/>
    `,
    check: `<polyline points="20 6 9 17 4 12"/>`,
    calendar: `
      <rect x="3" y="4.5" width="18" height="16.5" rx="2"/>
      <line x1="16" y1="2.5" x2="16" y2="6.5"/>
      <line x1="8" y1="2.5" x2="8" y2="6.5"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    `,
    flame: `
      <path d="M12 2.5c1.5 3.2 4.5 5 4.5 9a4.5 4.5 0 1 1-9 0c0-2.1 1-3.8 2.2-5.2.3 1.4 1.1 2.2 2.1 2.4-.5-2-.6-4.1.2-6.2z"/>
    `,
    archive: `
      <rect x="3" y="4" width="18" height="4" rx="1"/>
      <path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
      <line x1="10" y1="13" x2="14" y2="13"/>
    `,
    pin: `
      <path d="M12 17v5"/>
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1V4H8v2a1 1 0 0 1 1 1z"/>
    `,
    layers: `
      <polygon points="12 3 3 8 12 13 21 8 12 3"/>
      <polyline points="3 13 12 18 21 13"/>
    `,
    x: `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
    copy: `
      <rect x="9" y="9" width="13" height="13" rx="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    `,
    'chevron-down': `<polyline points="6 9 12 15 18 9"/>`,
    'chevron-left': `<polyline points="15 18 9 12 15 6"/>`,
    'chevron-right': `<polyline points="9 18 15 12 9 6"/>`
  };

  function svg(name, extraClass = '') {
    const inner = PATHS[name] || PATHS['file-text'];
    const cls = extraClass ? `ib-icon ${extraClass}` : 'ib-icon';
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
  }

  function subject(slug, size = '') {
    const key = PATHS[slug] ? slug : 'book';
    return `<span class="subject-icon-box ${size}">${svg(key)}</span>`;
  }

  return { svg, subject };
})();
