/* IB Teaching Hub — Custom Minimalist Stroke SVG Icon Library + Global Preferences & Settings */
(() => {
  const savedStyle = localStorage.getItem('ib-hub-style') || 'classic';
  document.documentElement.setAttribute('data-style', savedStyle === 'warm' ? 'warm' : 'classic');

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('ib-hub-theme') || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', savedTheme === 'dark' ? 'dark' : 'light');

  function detectPhoneDevice() {
    const narrow = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    const coarseSmall =
      window.matchMedia && window.matchMedia('(pointer: coarse) and (max-width: 920px)').matches;
    const mobileUA =
      (navigator.userAgentData && navigator.userAgentData.mobile) ||
      /Mobi|Android|iPhone|iPod/i.test(navigator.userAgent || '');
    return Boolean(narrow || coarseSmall || (mobileUA && window.innerWidth <= 920));
  }

  function resolveUiMode(pref) {
    if (pref === 'phone') return 'phone';
    if (pref === 'desktop') return 'desktop';
    return detectPhoneDevice() ? 'phone' : 'desktop';
  }

  const savedUiPref = localStorage.getItem('ib-hub-ui') || 'auto';
  const validUiPref = ['auto', 'desktop', 'phone'].includes(savedUiPref) ? savedUiPref : 'auto';
  document.documentElement.setAttribute('data-ui-pref', validUiPref);
  document.documentElement.setAttribute('data-ui', resolveUiMode(validUiPref));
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
    english: `
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5v-15z"/>
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5v-15z"/>
      <line x1="5.5" y1="8" x2="9" y2="8"/>
      <line x1="5.5" y1="11.5" x2="9" y2="11.5"/>
      <line x1="15" y1="8" x2="18.5" y2="8"/>
      <line x1="15" y1="11.5" x2="18.5" y2="11.5"/>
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
    home: `
      <path d="M3.5 10.5L12 3.5l8.5 7"/>
      <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/>
      <path d="M9.5 21v-6a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v6"/>
    `,
    'arrow-left': `<path d="M19 12H5"/><polyline points="11 18 5 12 11 6"/>`,
    'arrow-right': `<path d="M5 12h14"/><polyline points="13 6 19 12 13 18"/>`,
    'arrow-up-right': `<line x1="6" y1="18" x2="18" y2="6"/><polyline points="9 6 18 6 18 15"/>`,
    point: `
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>
      <line x1="12" y1="3.5" x2="12" y2="7"/>
      <line x1="12" y1="17" x2="12" y2="20.5"/>
      <line x1="3.5" y1="12" x2="7" y2="12"/>
      <line x1="17" y1="12" x2="20.5" y2="12"/>
    `,
    type: `
      <polyline points="5 7 5 4.5 19 4.5 19 7"/>
      <line x1="12" y1="4.5" x2="12" y2="19.5"/>
      <line x1="8.5" y1="19.5" x2="15.5" y2="19.5"/>
    `,
    undo: `
      <polyline points="8 7 4 11 8 15"/>
      <path d="M4 11h10a5 5 0 1 1 0 10h-2"/>
    `,
    redo: `
      <polyline points="16 7 20 11 16 15"/>
      <path d="M20 11H10a5 5 0 1 0 0 10h2"/>
    `,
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
    'chevron-right': `<polyline points="9 18 15 12 9 6"/>`,
    settings: `
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    `,
    monitor: `
      <rect x="2.5" y="3.5" width="19" height="13" rx="2"/>
      <line x1="8" y1="20.5" x2="16" y2="20.5"/>
      <line x1="12" y1="16.5" x2="12" y2="20.5"/>
    `,
    smartphone: `
      <rect x="6" y="2.5" width="12" height="19" rx="2.2"/>
      <line x1="10.5" y1="18" x2="13.5" y2="18"/>
    `,
    list: `
      <line x1="4" y1="7" x2="20" y2="7"/>
      <line x1="4" y1="12" x2="20" y2="12"/>
      <line x1="4" y1="17" x2="14" y2="17"/>
    `,
    star: `
      <polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5"/>
    `,
    clipboard: `
      <path d="M9 4.5h6a1.5 1.5 0 0 1 1.5 1.5V7H7.5V6A1.5 1.5 0 0 1 9 4.5z"/>
      <path d="M7.5 6H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-1.5"/>
      <line x1="8" y1="12" x2="16" y2="12"/>
      <line x1="8" y1="16" x2="13" y2="16"/>
    `,
    lightbulb: `
      <path d="M9 18h6"/>
      <path d="M10 21h4"/>
      <path d="M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.2 2.3h5c0-.9.5-1.7 1.2-2.3A6 6 0 0 0 12 3z"/>
    `,
    pencil: `
      <path d="M12 20h9"/>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>
    `,
    ruler: `
      <rect x="3" y="8" width="18" height="8" rx="1.2" transform="rotate(-45 12 12)"/>
      <line x1="8" y1="12" x2="9.5" y2="13.5"/>
      <line x1="11" y1="9" x2="12.5" y2="10.5"/>
      <line x1="14" y1="6" x2="15.5" y2="7.5"/>
    `,
    trash: `
      <polyline points="3 6 5 6 21 6"/>
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
      <line x1="10" y1="11" x2="10" y2="17"/>
      <line x1="14" y1="11" x2="14" y2="17"/>
    `,
    // Syllabus Topic Icons
    trajectory: `
      <path d="M4 18c3-9 10-12 16-12"/>
      <polyline points="16 3.5 20 6 17 9.5"/>
      <circle cx="4" cy="18" r="1.4" fill="currentColor" stroke="none"/>
    `,
    thermometer: `
      <path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a3.5 3.5 0 1 0 4 0z"/>
      <line x1="12" y1="9" x2="12" y2="16"/>
    `,
    wave: `
      <path d="M2.5 12c2.2-6 4.8-6 7 0s4.8 6 7 0 3.2-4 5 0"/>
    `,
    magnet: `
      <path d="M6 4v7a6 6 0 0 0 12 0V4"/>
      <line x1="6" y1="8" x2="9.5" y2="8"/>
      <line x1="14.5" y1="8" x2="18" y2="8"/>
    `,
    hexagon: `
      <polygon points="12 3 19.5 7.5 19.5 16.5 12 21 4.5 16.5 4.5 7.5 12 3"/>
      <circle cx="12" cy="12" r="2.2"/>
    `,
    grid: `
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/>
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/>
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/>
      <rect x="14" y="14" width="6.5" height="6.5" rx="1"/>
    `,
    gauge: `
      <path d="M4.5 17a8.5 8.5 0 1 1 15 0"/>
      <line x1="12" y1="15" x2="16" y2="10"/>
      <circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none"/>
    `,
    clock: `
      <circle cx="12" cy="12" r="9"/>
      <polyline points="12 7 12 12 15.5 14"/>
    `,
    lock: `
      <rect x="4.5" y="11" width="15" height="9.5" rx="2"/>
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>
    `,
    unlock: `
      <rect x="4.5" y="11" width="15" height="9.5" rx="2"/>
      <path d="M8 11V7.5a4 4 0 0 1 7.4-2.1"/>
    `,
    eye: `
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/>
      <circle cx="12" cy="12" r="2.75"/>
    `,
    'eye-off': `
      <path d="M17.9 17.9A10.4 10.4 0 0 1 12 19.5c-6 0-9.5-7.5-9.5-7.5a18 18 0 0 1 4.1-5.1"/>
      <path d="M9.9 4.9A9.3 9.3 0 0 1 12 4.5c6 0 9.5 7.5 9.5 7.5a18.3 18.3 0 0 1-2.5 3.6"/>
      <line x1="3" y1="3" x2="21" y2="21"/>
    `,
    'external-link': `
      <path d="M15 3.5h5.5V9"/>
      <line x1="10.5" y1="13.5" x2="20.5" y2="3.5"/>
      <path d="M18.5 13.5v5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h5"/>
    `,
    search: `
      <circle cx="11" cy="11" r="7"/>
      <line x1="20.5" y1="20.5" x2="16.2" y2="16.2"/>
    `,
    'zoom-in': `
      <circle cx="11" cy="11" r="7"/>
      <line x1="20.5" y1="20.5" x2="16.2" y2="16.2"/>
      <line x1="11" y1="8" x2="11" y2="14"/>
      <line x1="8" y1="11" x2="14" y2="11"/>
    `,
    'zoom-out': `
      <circle cx="11" cy="11" r="7"/>
      <line x1="20.5" y1="20.5" x2="16.2" y2="16.2"/>
      <line x1="8" y1="11" x2="14" y2="11"/>
    `,
    play: `
      <polygon points="7 4.5 19.5 12 7 19.5 7 4.5"/>
    `,
    pause: `
      <rect x="6.5" y="5" width="3.8" height="14" rx="1"/>
      <rect x="13.7" y="5" width="3.8" height="14" rx="1"/>
    `,
    'rotate-ccw': `
      <polyline points="4 4 4 9.5 9.5 9.5"/>
      <path d="M4.6 14.5A8 8 0 1 0 6.5 6.5L4 9.5"/>
    `,
    'alert-circle': `
      <circle cx="12" cy="12" r="9"/>
      <line x1="12" y1="8" x2="12" y2="12.5"/>
      <circle cx="12" cy="16" r="0.9" fill="currentColor" stroke="none"/>
    `,
    'split-view': `
      <rect x="3.5" y="4.5" width="17" height="15" rx="2"/>
      <line x1="12" y1="4.5" x2="12" y2="19.5"/>
    `,
    folder: `
      <path d="M3.5 6.5a2 2 0 0 1 2-2h4.2l2 2.2H18.5a2 2 0 0 1 2 2v8.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11z"/>
    `,
    zap: `
      <polygon points="13 2.5 4.5 13.5 11.5 13.5 10.5 21.5 19.5 10.5 12.5 10.5 13 2.5"/>
    `,
    hash: `
      <line x1="5" y1="9" x2="19" y2="9"/>
      <line x1="5" y1="15" x2="19" y2="15"/>
      <line x1="10" y1="4" x2="8" y2="20"/>
      <line x1="16" y1="4" x2="14" y2="20"/>
    `,
    curve: `
      <path d="M4 19.5h16"/>
      <path d="M4 4.5v15"/>
      <path d="M5.5 16.5c3-1 4-8.5 7-8.5s3.5 5 6.5-1.5"/>
    `,
    triangle: `
      <polygon points="4 19 19 19 4 5 4 19"/>
      <path d="M4 15.5h3.5V19"/>
    `,
    'bar-chart': `
      <line x1="4" y1="19.5" x2="20" y2="19.5"/>
      <rect x="6" y="12" width="3" height="7.5" rx="0.6"/>
      <rect x="10.5" y="7" width="3" height="12.5" rx="0.6"/>
      <rect x="15" y="10" width="3" height="9.5" rx="0.6"/>
    `,
    integral: `
      <path d="M16.2 4.2c-1.8 0-2.8 1.2-3.2 3.9l-2 7.8c-.4 2.7-1.4 3.9-3.2 3.9"/>
      <circle cx="16.8" cy="4.6" r="1" fill="currentColor" stroke="none"/>
      <circle cx="7.2" cy="19.4" r="1" fill="currentColor" stroke="none"/>
    `,
    // Physics Topic Icons
    'force-vectors': `
      <rect x="7.5" y="8.5" width="7" height="7" rx="1.2"/>
      <line x1="14.5" y1="12" x2="21" y2="12"/>
      <polyline points="18.2 9.2 21 12 18.2 14.8"/>
      <line x1="7.5" y1="12" x2="3" y2="12"/>
    `,
    rotation: `
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/>
      <polyline points="17.5 3.5 17.5 7.2 13.8 7.2"/>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>
    `,
    lightcone: `
      <line x1="12" y1="3" x2="12" y2="21"/>
      <line x1="3.5" y1="12" x2="20.5" y2="12"/>
      <line x1="5" y1="5" x2="19" y2="19"/>
      <line x1="19" y1="5" x2="5" y2="19"/>
    `,
    'globe-rays': `
      <path d="M4.5 18.5a8.5 8.5 0 0 1 15 0"/>
      <line x1="3" y1="18.5" x2="21" y2="18.5"/>
      <line x1="8" y1="4.5" x2="10.5" y2="9"/>
      <polyline points="8.3 8.5 10.6 9.1 11.2 6.8"/>
      <line x1="16" y1="4.5" x2="13.5" y2="9"/>
    `,
    piston: `
      <path d="M6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V5"/>
      <line x1="6" y1="10" x2="18" y2="10"/>
      <line x1="12" y1="3.5" x2="12" y2="10"/>
      <circle cx="9.5" cy="15.5" r="1" fill="currentColor" stroke="none"/>
      <circle cx="14.5" cy="14" r="1" fill="currentColor" stroke="none"/>
      <circle cx="12.5" cy="17.2" r="1" fill="currentColor" stroke="none"/>
    `,
    'pv-cycle': `
      <path d="M4.5 4v15.5H20"/>
      <path d="M8.5 8.5c4.5.2 7.2 2.2 8.8 5.2l-1.3 2.3c-3.8-.5-6.2-2.2-7.5-4.5z"/>
    `,
    circuit: `
      <path d="M4 12h3.5l1.3-3 2.2 6 2.2-6 1.3 3H20"/>
      <path d="M4 12v6h6.5"/>
      <path d="M20 12v6h-6.5"/>
      <line x1="10.5" y1="15.5" x2="10.5" y2="20.5"/>
      <line x1="13.5" y1="16.8" x2="13.5" y2="19.2"/>
    `,
    pendulum: `
      <line x1="6" y1="4" x2="18" y2="4"/>
      <line x1="12" y1="4" x2="15.5" y2="15"/>
      <circle cx="16.3" cy="17.4" r="2.5"/>
      <path d="M7 16.5a8.5 8.5 0 0 0 5.5 2.5" stroke-dasharray="2 2"/>
    `,
    diffraction: `
      <line x1="6" y1="4" x2="6" y2="9.5"/>
      <line x1="6" y1="14.5" x2="6" y2="20"/>
      <path d="M9.5 9a4.5 4.5 0 0 1 0 6"/>
      <path d="M13 6.5a8 8 0 0 1 0 11"/>
      <path d="M16.5 4.5a11.2 11.2 0 0 1 0 15"/>
    `,
    'standing-wave': `
      <line x1="3" y1="12" x2="21" y2="12" stroke-dasharray="2 2"/>
      <path d="M3 12c2.2-5 6.8-5 9 0s6.8 5 9 0"/>
      <path d="M3 12c2.2 5 6.8 5 9 0s6.8-5 9 0"/>
    `,
    doppler: `
      <circle cx="15.5" cy="12" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="14" cy="12" r="4"/>
      <circle cx="12" cy="12" r="7.5"/>
      <line x1="18.5" y1="12" x2="21.5" y2="12"/>
    `,
    orbit: `
      <circle cx="12" cy="12" r="3"/>
      <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-25 12 12)"/>
      <circle cx="19" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
    `,
    dipole: `
      <circle cx="6.5" cy="12" r="2.6"/>
      <circle cx="17.5" cy="12" r="2.6"/>
      <path d="M8.5 9.8c2-2.8 5-2.8 7 0"/>
      <path d="M8.5 14.2c2 2.8 5 2.8 7 0"/>
      <line x1="9.1" y1="12" x2="14.9" y2="12"/>
    `,
    lorentz: `
      <path d="M4 18.5c0-6.5 4.8-11 11.5-11h3"/>
      <polyline points="15.5 4.8 18.5 7.5 15.5 10.2"/>
      <circle cx="12" cy="16" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="17" cy="16" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="17" cy="12" r="1.1" fill="currentColor" stroke="none"/>
    `,
    coil: `
      <path d="M3 12h3.5c0-4 2.5-4 2.5 0s2.5 4 2.5 0 2.5-4 2.5 0 2.5 4 2.5 0H21"/>
      <path d="M7.5 6.5h9"/>
      <polyline points="14 4.2 16.5 6.5 14 8.8"/>
    `,
    'bohr-atom': `
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>
      <circle cx="12" cy="12" r="5.2"/>
      <circle cx="12" cy="12" r="8.8"/>
      <circle cx="18.2" cy="5.8" r="1.4" fill="currentColor" stroke="none"/>
    `,
    photon: `
      <path d="M3.5 7l2-1.8 2 3.2 2-3.2 2 1.8"/>
      <line x1="12" y1="4" x2="12" y2="20"/>
      <line x1="12" y1="12" x2="20" y2="7.5"/>
      <polyline points="17 6.8 20 7.5 19.2 10.5"/>
    `,
    'decay-curve': `
      <path d="M4.5 4v15.5H20"/>
      <path d="M6.5 6c2 7.5 5.5 11.5 12.5 12.2"/>
    `,
    fission: `
      <circle cx="9.5" cy="12" r="2.8"/>
      <line x1="3" y1="12" x2="6.7" y2="12"/>
      <line x1="12" y1="10.2" x2="16.2" y2="7.5"/>
      <line x1="12" y1="13.8" x2="16.2" y2="16.5"/>
      <circle cx="18" cy="6.5" r="2"/>
      <circle cx="18" cy="17.5" r="2"/>
    `,
    'star-fusion': `
      <circle cx="12" cy="12" r="3.5"/>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>
    `,
    // Math AA HL Paper & Cluster Icons
    calculator: `
      <rect x="5" y="3" width="14" height="18" rx="2"/>
      <rect x="8" y="6" width="8" height="3.5" rx="0.6"/>
      <circle cx="8.8" cy="13" r="0.9" fill="currentColor" stroke="none"/>
      <circle cx="12" cy="13" r="0.9" fill="currentColor" stroke="none"/>
      <circle cx="15.2" cy="13" r="0.9" fill="currentColor" stroke="none"/>
      <circle cx="8.8" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>
      <circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>
      <circle cx="15.2" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>
    `,
    sigma: `
      <polyline points="18 5.5 6.5 5.5 13 12 6.5 18.5 18 18.5"/>
    `,
    'exp-log': `
      <path d="M4.5 4v15.5H20"/>
      <path d="M6 17.5c5.5-.4 9-3.8 11.8-12"/>
    `,
    'proof-tree': `
      <circle cx="12" cy="5.5" r="1.8"/>
      <circle cx="7.5" cy="12" r="1.8"/>
      <circle cx="16.5" cy="12" r="1.8"/>
      <circle cx="5" cy="18.5" r="1.8"/>
      <circle cx="12" cy="18.5" r="1.8"/>
      <circle cx="19" cy="18.5" r="1.8"/>
      <line x1="10.8" y1="7" x2="8.5" y2="10.5"/>
      <line x1="13.2" y1="7" x2="15.5" y2="10.5"/>
    `,
    argand: `
      <line x1="4" y1="16.5" x2="20" y2="16.5"/>
      <line x1="7.5" y1="4" x2="7.5" y2="20"/>
      <line x1="7.5" y1="16.5" x2="17" y2="7"/>
      <circle cx="17" cy="7" r="1.6" fill="currentColor" stroke="none"/>
      <path d="M11.5 16.5a4 4 0 0 0-1.2-2.8"/>
    `,
    mapping: `
      <ellipse cx="6.8" cy="12" rx="3" ry="6.5"/>
      <ellipse cx="17.2" cy="12" rx="3" ry="6.5"/>
      <line x1="9.8" y1="9.5" x2="14.2" y2="9.5"/>
      <polyline points="12.5 7.8 14.2 9.5 12.5 11.2"/>
      <line x1="9.8" y1="14.5" x2="14.2" y2="14.5"/>
    `,
    parabola: `
      <path d="M4 18.5h16"/>
      <path d="M12 4.5v15"/>
      <path d="M5.5 6.5c2.2 12 10.8 12 13 0"/>
    `,
    asymptote: `
      <line x1="12" y1="4" x2="12" y2="20" stroke-dasharray="2.2 2.2"/>
      <line x1="4" y1="12" x2="20" y2="12" stroke-dasharray="2.2 2.2"/>
      <path d="M13.8 4.8c.5 4.2 2 5.4 5.8 5.7"/>
      <path d="M10.2 19.2c-.5-4.2-2-5.4-5.8-5.7"/>
    `,
    transform: `
      <path d="M4.5 16.5c2-6 4.5-6 6.5 0"/>
      <path d="M12.5 12.5c2-6 4.5-6 6.5 0"/>
      <line x1="9" y1="9.5" x2="13.5" y2="7"/>
      <polyline points="11.2 6.3 13.5 7 12.8 9.2"/>
    `,
    'cube-3d': `
      <polygon points="12 3.5 19.5 7.8 19.5 16.2 12 20.5 4.5 16.2 4.5 7.8 12 3.5"/>
      <polyline points="4.5 7.8 12 12 19.5 7.8"/>
      <line x1="12" y1="12" x2="12" y2="20.5"/>
    `,
    'unit-circle': `
      <circle cx="12" cy="12" r="7.8"/>
      <line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="12" y1="3" x2="12" y2="21"/>
      <line x1="12" y1="12" x2="17.5" y2="6.5"/>
    `,
    'vector-3d': `
      <line x1="8" y1="15.5" x2="8" y2="4.5"/>
      <line x1="8" y1="15.5" x2="20" y2="15.5"/>
      <line x1="8" y1="15.5" x2="4" y2="19.5"/>
      <line x1="8" y1="15.5" x2="17.5" y2="6.5"/>
      <polyline points="13.8 6.3 17.5 6.5 17.2 10.2"/>
    `,
    'scatter-reg': `
      <path d="M4.5 4v15.5H20"/>
      <line x1="6.5" y1="16.5" x2="18.5" y2="6.5"/>
      <circle cx="8" cy="13.2" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="11.5" cy="14" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="13" cy="9.2" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="16.8" cy="10.2" r="1.1" fill="currentColor" stroke="none"/>
    `,
    venn: `
      <circle cx="9.2" cy="12" r="5.8"/>
      <circle cx="14.8" cy="12" r="5.8"/>
    `,
    'bell-curve': `
      <line x1="3.5" y1="18.5" x2="20.5" y2="18.5"/>
      <path d="M4 18c3 0 4.5-12 8-12s5 12 8 12"/>
    `,
    'tangent-slope': `
      <path d="M4.5 18c2.8-8.5 7.5-12 14.5-12"/>
      <line x1="5" y1="12.5" x2="16.5" y2="4.5"/>
      <circle cx="10.6" cy="8.6" r="1.5" fill="currentColor" stroke="none"/>
    `,
    extrema: `
      <path d="M3.5 16.5c2.2-9 5.2-9 7.8-2.5s5.6 6.5 9.2-6.5"/>
      <circle cx="7.4" cy="9.8" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="14.5" cy="15.8" r="1.5" fill="currentColor" stroke="none"/>
    `,
    'area-curve': `
      <path d="M4.5 4.5v15H20"/>
      <path d="M6.5 14c3-6 7.5-7 11.5-3.5"/>
      <line x1="9" y1="11.2" x2="9" y2="19.5"/>
      <line x1="12.5" y1="9.2" x2="12.5" y2="19.5"/>
      <line x1="16" y1="9.6" x2="16" y2="19.5"/>
    `,
    'slope-field': `
      <line x1="4.5" y1="8.5" x2="7.5" y2="6.5"/>
      <line x1="10.5" y1="8.5" x2="13.5" y2="7.2"/>
      <line x1="16.5" y1="7.5" x2="19.5" y2="5.5"/>
      <line x1="4.5" y1="17.5" x2="7.5" y2="15.5"/>
      <line x1="16.5" y1="17.5" x2="19.5" y2="15.5"/>
      <path d="M5 15.5c4.5-2.2 8.5-3 14-6.5"/>
    `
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

  function has(name) {
    return Boolean(PATHS[name]);
  }

  return { svg, subject, has };
})();

/* Shared Subject Color & Metadata Helper (Zero-CSS Future Class Support) */
window.IBSubjects = (() => {
  const PALETTES = [
    'cobalt',
    'emerald',
    'violet',
    'teal',
    'copper',
    'rosewood',
    'indigo',
    'olive',
    'ochre',
    'magenta'
  ];

  const DEFAULT_COLORS = {
    physics: 'cobalt',
    chemistry: 'emerald',
    'math-aa-hl': 'violet',
    'math-ai': 'teal',
    'computer-science': 'copper',
    english: 'rosewood'
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveColor(slug, explicitColor) {
    const raw = String(explicitColor || '').trim().toLowerCase();
    if (raw && PALETTES.includes(raw)) return raw;
    return DEFAULT_COLORS[String(slug || '').trim().toLowerCase()] || '';
  }

  function attrs(slug, explicitColor) {
    const safeSlug = String(slug || '').trim();
    const color = resolveColor(safeSlug, explicitColor);
    const parts = [];
    if (safeSlug) parts.push(`data-subject="${esc(safeSlug)}"`);
    if (color) parts.push(`data-color="${esc(color)}"`);
    return parts.join(' ');
  }

  function apply(el, slug, explicitColor) {
    if (!el) return;
    const safeSlug = String(slug || '').trim();
    const color = resolveColor(safeSlug, explicitColor);
    if (safeSlug) el.dataset.subject = safeSlug;
    else delete el.dataset.subject;
    if (color) el.dataset.color = color;
    else delete el.dataset.color;
  }

  function badge(slug, label, explicitColor) {
    const I = window.IBIcons;
    const iconHtml = I ? I.svg(I.has(slug) ? slug : 'book', 'ib-icon-sm') : '';
    return `<span class="subject-chip" ${attrs(slug, explicitColor)}>${iconHtml}<span>${esc(label || slug)}</span></span>`;
  }

  return { PALETTES, DEFAULT_COLORS, resolveColor, attrs, apply, badge };
})();

/* Shared Settings Controller (Visual Theme, Color Mode, Desktop/Phone UI Mode) */
window.IBSettings = (() => {
  const I = window.IBIcons;

  function detectPhone() {
    const narrow = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    const coarseSmall =
      window.matchMedia && window.matchMedia('(pointer: coarse) and (max-width: 920px)').matches;
    const mobileUA =
      (navigator.userAgentData && navigator.userAgentData.mobile) ||
      /Mobi|Android|iPhone|iPod/i.test(navigator.userAgent || '');
    return Boolean(narrow || coarseSmall || (mobileUA && window.innerWidth <= 920));
  }

  function getStyle() {
    const s = localStorage.getItem('ib-hub-style') || 'classic';
    return s === 'warm' ? 'warm' : 'classic';
  }

  function getTheme() {
    const saved = localStorage.getItem('ib-hub-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  function getUiPref() {
    const raw = localStorage.getItem('ib-hub-ui') || 'auto';
    return ['auto', 'desktop', 'phone'].includes(raw) ? raw : 'auto';
  }

  function getResolvedUi(pref = getUiPref()) {
    if (pref === 'phone') return 'phone';
    if (pref === 'desktop') return 'desktop';
    return detectPhone() ? 'phone' : 'desktop';
  }

  function emitChange(changedKey) {
    const detail = {
      changed: changedKey,
      style: getStyle(),
      theme: getTheme(),
      uiPref: getUiPref(),
      ui: getResolvedUi()
    };
    window.dispatchEvent(new CustomEvent('ib-settings-change', { detail }));
  }

  function syncModalUI() {
    const modal = document.getElementById('ib-settings-modal');
    if (!modal) return;
    const curStyle = getStyle();
    const curTheme = getTheme();
    const curUiPref = getUiPref();
    const detected = detectPhone() ? 'Phone' : 'Desktop';

    modal.querySelectorAll('[data-set-style]').forEach((btn) => {
      const on = btn.dataset.setStyle === curStyle;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    modal.querySelectorAll('[data-set-theme]').forEach((btn) => {
      const on = btn.dataset.setTheme === curTheme;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    modal.querySelectorAll('[data-set-ui]').forEach((btn) => {
      const on = btn.dataset.setUi === curUiPref;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const autoBadge = modal.querySelector('#ib-settings-auto-detected');
    if (autoBadge) autoBadge.textContent = detected;
  }

  function setStyle(next) {
    const val = next === 'warm' ? 'warm' : 'classic';
    localStorage.setItem('ib-hub-style', val);
    document.documentElement.setAttribute('data-style', val);
    syncModalUI();
    emitChange('style');
  }

  function setTheme(next) {
    const val = next === 'dark' ? 'dark' : 'light';
    localStorage.setItem('ib-hub-theme', val);
    document.documentElement.setAttribute('data-theme', val);
    syncModalUI();
    emitChange('theme');
  }

  function setUiPref(next) {
    const val = ['auto', 'desktop', 'phone'].includes(next) ? next : 'auto';
    localStorage.setItem('ib-hub-ui', val);
    document.documentElement.setAttribute('data-ui-pref', val);
    document.documentElement.setAttribute('data-ui', getResolvedUi(val));
    syncModalUI();
    emitChange('ui');
  }

  function refreshAutoUi() {
    if (getUiPref() !== 'auto') return;
    const prev = document.documentElement.getAttribute('data-ui');
    const next = getResolvedUi('auto');
    if (prev !== next) {
      document.documentElement.setAttribute('data-ui', next);
      emitChange('ui');
    }
    syncModalUI();
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refreshAutoUi, 80);
  });

  function ensureModal() {
    let backdrop = document.getElementById('ib-settings-backdrop');
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.id = 'ib-settings-backdrop';
    backdrop.className = 'ib-settings-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
      <div class="ib-settings-modal" id="ib-settings-modal" role="dialog" aria-modal="true" aria-labelledby="ib-settings-title">
        <div class="ib-settings-head">
          <div class="ib-settings-title-wrap">
            ${I.svg('settings')}
            <h2 class="ib-settings-title" id="ib-settings-title">Settings</h2>
          </div>
          <button type="button" class="ib-settings-close" id="ib-settings-close" aria-label="Close Settings">
            ${I.svg('x')}
          </button>
        </div>

        <div class="ib-settings-body">
          <div class="ib-settings-group">
            <div class="ib-settings-label-row">
              <span class="ib-settings-label">Interface Layout</span>
              <span class="ib-settings-meta">Detected: <strong id="ib-settings-auto-detected">Desktop</strong></span>
            </div>
            <div class="ib-seg-control cols-3" role="group" aria-label="Interface layout mode">
              <button type="button" class="ib-seg-btn" data-set-ui="auto" aria-pressed="false">
                ${I.svg('sliders', 'ib-icon-sm')} Auto
              </button>
              <button type="button" class="ib-seg-btn" data-set-ui="desktop" aria-pressed="false">
                ${I.svg('monitor', 'ib-icon-sm')} Desktop
              </button>
              <button type="button" class="ib-seg-btn" data-set-ui="phone" aria-pressed="false">
                ${I.svg('smartphone', 'ib-icon-sm')} Phone
              </button>
            </div>
          </div>

          <div class="ib-settings-group">
            <div class="ib-settings-label-row">
              <span class="ib-settings-label">Visual Theme</span>
            </div>
            <div class="ib-seg-control cols-2" role="group" aria-label="Visual theme">
              <button type="button" class="ib-seg-btn" data-set-style="classic" aria-pressed="false">
                <span class="ib-style-swatch" aria-hidden="true">
                  <i style="background:#f6f7fb;"></i>
                  <i style="background:#2563eb;"></i>
                </span>
                Classic
              </button>
              <button type="button" class="ib-seg-btn" data-set-style="warm" aria-pressed="false">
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
              <button type="button" class="ib-seg-btn" data-set-theme="light" aria-pressed="false">
                ${I.svg('sun', 'ib-icon-sm')} Light
              </button>
              <button type="button" class="ib-seg-btn" data-set-theme="dark" aria-pressed="false">
                ${I.svg('moon', 'ib-icon-sm')} Dark
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    backdrop.querySelector('#ib-settings-close').addEventListener('click', close);
    backdrop.querySelectorAll('[data-set-style]').forEach((btn) => {
      btn.addEventListener('click', () => setStyle(btn.dataset.setStyle));
    });
    backdrop.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.dataset.setTheme));
    });
    backdrop.querySelectorAll('[data-set-ui]').forEach((btn) => {
      btn.addEventListener('click', () => setUiPref(btn.dataset.setUi));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        close();
      }
    });

    syncModalUI();
    return backdrop;
  }

  function open() {
    const backdrop = ensureModal();
    syncModalUI();
    const body = backdrop.querySelector('.ib-settings-body');
    if (body && window.IBSetupWizard && typeof window.IBHubOpenSetup === 'function' && !body.querySelector('#ib-settings-setup-group')) {
      const group = document.createElement('div');
      group.className = 'ib-settings-group';
      group.id = 'ib-settings-setup-group';
      const hasTour = typeof window.IBHubStartTour === 'function';
      group.innerHTML = `
        <div class="ib-settings-label-row">
          <span class="ib-settings-label">Study Setup</span>
        </div>
        <div class="ib-seg-control ${hasTour ? 'cols-2' : ''}" role="group" aria-label="Study setup">
          <button type="button" class="ib-seg-btn active" id="ib-settings-open-setup">
            ${I.svg('sliders', 'ib-icon-sm')} Classes &amp; Topics
          </button>
          ${
            hasTour
              ? `<button type="button" class="ib-seg-btn" id="ib-settings-start-tour">
                   ${I.svg('lightbulb', 'ib-icon-sm')} Quick Tour
                 </button>`
              : ''
          }
        </div>
      `;
      body.appendChild(group);
      group.querySelector('#ib-settings-open-setup').addEventListener('click', () => {
        close();
        window.IBHubOpenSetup(1);
      });
      const tourBtn = group.querySelector('#ib-settings-start-tour');
      if (tourBtn) {
        tourBtn.addEventListener('click', () => {
          close();
          setTimeout(() => window.IBHubStartTour(true), 120);
        });
      }
    }
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    const closeBtn = backdrop.querySelector('#ib-settings-close');
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    const backdrop = document.getElementById('ib-settings-backdrop');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function toggle() {
    const backdrop = document.getElementById('ib-settings-backdrop');
    if (backdrop && backdrop.classList.contains('open')) close();
    else open();
  }

  return {
    detectPhone,
    getStyle,
    setStyle,
    getTheme,
    setTheme,
    getUiPref,
    getResolvedUi,
    setUiPref,
    open,
    close,
    toggle
  };
})();
