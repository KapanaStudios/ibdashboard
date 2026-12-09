# IB Dashboard — Dual-Theme Design System & Agent Guide

> **For future agents:** Any new page, component, modal, card, or UI feature you add to the IB Dashboard **must** support **both** visual themes (**Classic** and **Warm Academic**) in **both Light and Dark modes**—never build a one-off hardcoded style.

---

## 1. How the Dual-Theme Architecture Works

The hub uses two orthogonal HTML attributes on `<html>` (`document.documentElement`), plus a per-subject attribute on `<body>` or individual cards:

| Attribute | Values | Stored In | Purpose |
| :--- | :--- | :--- | :--- |
| `data-style` | `"classic"` *(default, first choice)* \| `"warm"` | `localStorage['ib-hub-style']` | Selects between **Classic** and **Warm Academic** aesthetics |
| `data-theme` | `"light"` \| `"dark"` | `localStorage['ib-hub-theme']` | Selects Light or Dark mode within the active theme |
| `data-subject` | `"physics"` \| `"chemistry"` \| `"math-aa-hl"` \| `"math-ai"` \| `"computer-science"` | DOM attribute on `<body>` or card | Automatically sets `--accent`, `--accent-bg`, and `--accent-border` for the active theme + light/dark mode |

### Required Imports on Every Page
Every HTML page in the hub must load the shared tokens and icon/theme sync script:

```html
<link rel="stylesheet" href="/shared/tokens.css" />
<script src="/shared/icons.js"></script>
```

- `/shared/tokens.css` defines all variables for **Warm Academic** (base `:root` + `[data-theme="dark"]`) and **Classic** (`[data-style="classic"]` + `[data-style="classic"][data-theme="dark"]`), plus all 5 per-subject accent overrides for every combination.
- `/shared/icons.js` immediately restores `localStorage['ib-hub-style'] || 'classic'` onto `document.documentElement.dataset.style` on load, and exposes `window.IBIcons`.
- Both files are allowlisted in `ib-teaching-hub/serve.py`. If you add any new file under `ib-teaching-hub/shared/`, register its path in `serve.py`.

---

## 2. Comparing the Two Aesthetics

| Dimension | Theme 1: **Classic** (`data-style="classic"`, default) | Theme 2: **Warm Academic** (`data-style="warm"`) |
| :--- | :--- | :--- |
| **Visual Feel** | Crisp, modern blue/slate study app | Calm "Studio Notebook" / printed exam booklet |
| **Light Canvas / Surface** | Cool slate `#f6f7fb` / pure white `#ffffff` | Warm parchment `#f6f3ec` / ivory `#fffdf9` |
| **Dark Canvas / Surface** | Deep navy `#0b1120` / slate `#111827` | Warm charcoal `#151412` / espresso `#1d1b18` |
| **Headings Font (`--font-serif`)** | Crisp system sans-serif (`SF Pro Display` / `Segoe UI`) | Editorial serif (`Georgia`, `Iowan Old Style`, `Charter`) |
| **Body & Controls (`--font-sans`)** | System sans-serif | System sans-serif |
| **Codes, Marks, Stats (`--font-mono`)** | Monospace (`SF Mono` / `ui-monospace`) with `tabular-nums` | Monospace (`SF Mono` / `ui-monospace`) with `tabular-nums` |
| **Subject Accents (Light)** | Vibrant: Physics `#2563eb`, Chem `#059669`, Math AA `#7c3aed`, Math AI `#0f766e`, CS `#0369a1` | Desaturated mineral: Physics `#2c5282`, Chem `#2f6f5e`, Math AA `#6b467a`, Math AI `#1f6b6b`, CS `#2b5b7a` |
| **Geometry (Radii)** | `--radius-card: 14px`, `--radius-ctrl: 8px`, `--radius-pill: 999px` | `--radius-card: 10px`, `--radius-ctrl: 6px`, `--radius-pill: 6px` |
| **Elevation (`--shadow`)** | Soft slate ambient shadow | Whisper-light editorial shadow + crisp `1px` hairlines |

*(Note: Rendered LaTeX math equations always remain Georgia serif in both themes.)*

---

## 3. How to Author Features for Both Themes

### Rule A: Token-First CSS (90% of styling works automatically)
Never hardcode hex colors, border radii, shadows, or font families in component CSS. Always use the shared CSS variables from `shared/tokens.css`:

- **Surfaces & Borders**: `var(--bg)`, `var(--surface)`, `var(--surface-alt)`, `var(--border)`, `var(--border-strong)`
- **Ink**: `var(--text)`, `var(--muted)`, `var(--subtle)`
- **Subject Accent**: `var(--accent)`, `var(--accent-bg)`, `var(--accent-border)` (or `var(--cls-accent)` / `var(--cls-soft)` in the Past Paper Viewer)
- **Status**: `var(--ok)`, `var(--ok-bg)`, `var(--warn)`, `var(--warn-bg)`, `var(--danger)`, `var(--danger-bg)`, `var(--solid)`, `var(--solid-bg)`
- **Radii & Shadow**: `var(--radius-card)`, `var(--radius-ctrl)`, `var(--radius-pill)`, `var(--shadow)`, `var(--shadow-hover)`
- **Typography**:
  - Use `font-family: var(--font-serif)` on **all primary headings, panel titles, class names, topic titles, and question titles**. Because Classic maps `--font-serif` to clean sans-serif while Warm Academic maps it to Georgia/Charter serif, this single token automatically gives each theme its signature typographic voice!
  - Use `font-family: var(--font-mono)` with `font-variant-numeric: tabular-nums` for topic codes (`A.2`), marks (`[6]`), question counts (`28/94`), and dates.

### Rule B: Writing Explicit Theme-Specific Variations (When Needed)
When developing a new component where Classic and Warm Academic should differ structurally or stylistically beyond token swaps (e.g., accent bars, hover lift, header borders), write the **Warm Academic** rule as the base (or under `[data-style="warm"]`) and the **Classic** rule under `[data-style="classic"]`:

```css
/* Shared structure */
.my-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow);
  padding: 20px 22px;
}

/* Warm Academic-specific flourish */
[data-style="warm"] .my-panel-title {
  font-family: var(--font-serif);
  letter-spacing: -0.01em;
}

/* Classic-specific flourish */
[data-style="classic"] .my-panel-title {
  font-weight: 700;
  letter-spacing: -0.02em;
}
```

### Rule C: Dark Mode Button Contrast
Primary filled buttons (`background: var(--accent)` or `background: var(--ok)`) have lighter mineral/pastel backgrounds in Dark mode, so always pair light-mode white text with dark-mode ink text:

```css
.my-primary-btn {
  background: var(--accent);
  color: #fffdf9;
}
[data-theme="dark"] .my-primary-btn {
  color: #151412;
}
```

### Rule D: Per-Subject Scoping
On any card, banner, or page belonging to a subject, attach `data-subject="<slug>"` (e.g., `data-subject="physics"`). Do **not** inject hardcoded hex colors via inline `style="--accent:#..."`—that breaks dark mode and breaks theme switching between Classic and Warm Academic.

---

## 4. Unified Metadata & Component Grammar

Do not invent new ad-hoc pill or badge classes. Reuse the 4 primitives defined in `shared/tokens.css`:

1. **Eyebrow / Code (`.meta-code`)**: Plain uppercase tracked monospace text with no box (e.g., `PHYS HL`, `A.2`).
2. **Status Badge (`.badge`)**: Soft tinted fill with `.ok`, `.warn`, `.danger`, `.accent`, `.solid`, or `.archived` modifiers (e.g., `Solved`, `Pending`, `Medium`).
3. **Interactive Tag Chip (`.tag-chip`)**: Muted `1px` hairline outline that highlights with the subject accent on hover/active (used for clickable `subtopics`).
4. **Marks Label (`.marks-label`)**: Plain right-aligned tabular monospace text (e.g., `[4 marks]`).

---

## 5. Custom Stroke SVG Icons (No Decorative Emojis)

Never use emojis (`🔭`, `🎲`, `📝`, `🔥`, `🌙`, `⚙`, `📦`) in UI buttons, headers, badges, or metrics.

- Use `window.IBIcons.svg(name, extraClass)` for UI chrome icons (`sun`, `moon`, `hub`, `arrow-left`, `arrow-right`, `shuffle`, `book`, `file-text`, `sliders`, `check`, `calendar`, `flame`, `archive`, `pin`, `layers`, `x`, `chevron-down`, `chevron-left`, `chevron-right`).
- Use `window.IBIcons.subject(slug, size)` for mineral/classic tinted subject badges (`physics`, `chemistry`, `math-aa-hl`, `math-ai`, `computer-science`).
- **Adding a new icon**: Add its SVG inner paths to `PATHS` in `ib-teaching-hub/shared/icons.js` on a `24x24` viewBox using `stroke="currentColor"`, `fill="none"`, and `stroke-width="1.65"` so it inherits both Classic and Warm Academic colors seamlessly.

---

## 6. Layout & Minimalism Rules

- **Max 2 surface nesting layers**: Avoid cards inside bordered boxes inside panels. Separate sibling items (daily questions, exam sub-parts `(a)/(b)/(c)`, archive rows) with `1px solid var(--border)` hairlines and generous padding.
- **Responsive grids over endless horizontal shelves**: Use `display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));` for topic and class lists so items remain visible without hidden off-screen scroll.
- **Zero meta/onboarding blurbs**: Never add helper text like *"How it works..."*, *"Built to grow with you..."*, *"Ready to link..."*, or *"Attach a PDF in an Antigravity chat..."* to UI pages or empty states.

---

## 7. Pre-Ship Verification Checklist

Before committing any UI change, verify all **4 combinations**:
1. **Classic — Light** (`data-style="classic"`, `data-theme="light"`)
2. **Classic — Dark** (`data-style="classic"`, `data-theme="dark"`)
3. **Warm Academic — Light** (`data-style="warm"`, `data-theme="light"`)
4. **Warm Academic — Dark** (`data-style="warm"`, `data-theme="dark"`)

Confirm:
- Zero hardcoded colors breaking dark mode or theme switching.
- Zero emojis in UI chrome (custom SVG icons used instead).
- Clean typography hierarchy (`--font-serif` headings, `--font-sans` UI, `--font-mono` tabular metadata).
- Zero onboarding/meta blurbs.
