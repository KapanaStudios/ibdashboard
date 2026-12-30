# IB Dashboard — Dual-Theme Design System & Agent Guide

> **For future agents:** Any new page, component, modal, card, or UI feature you add to the IB Dashboard **must** support **both** visual themes (**Classic** and **Warm Academic**) in **both Light and Dark modes**—never build a one-off hardcoded style.

---

## 1. How the Dual-Theme Architecture Works

The hub uses two orthogonal HTML attributes on `<html>` (`document.documentElement`), plus a per-subject attribute on `<body>` or individual cards:

| Attribute | Values | Stored In | Purpose |
| :--- | :--- | :--- | :--- |
| `data-style` | `"classic"` *(default, first choice)* \| `"warm"` | `localStorage['ib-hub-style']` | Selects between **Classic** and **Warm Academic** aesthetics |
| `data-theme` | `"light"` \| `"dark"` | `localStorage['ib-hub-theme']` | Selects Light or Dark mode within the active theme |
| `data-subject` | `"physics"` \| `"chemistry"` \| `"math-aa-hl"` \| `"math-ai"` \| `"computer-science"` \| `"english"` \| *(any future slug)* | DOM attribute on `<body>` or card/row | Scopes all subject accent tokens (`--accent`, `--accent-subtle`, `--accent-bg`, `--accent-border`, `--accent-ring`, `--accent-ink`) locally |
| `data-color` | `"cobalt"` \| `"emerald"` \| `"violet"` \| `"teal"` \| `"copper"` \| `"rosewood"` \| `"indigo"` \| `"olive"` \| `"ochre"` \| `"magenta"` | DOM attribute paired with `data-subject` (set automatically via `window.IBSubjects`) | Binds any current or future subject to one of 10 WCAG AA-verified palette slots across all 4 theme combinations with zero new CSS |

### Required Imports on Every Page
Every HTML page in the hub must load the shared tokens and icon/theme sync script:

```html
<link rel="stylesheet" href="/shared/tokens.css" />
<script src="/shared/icons.js"></script>
```

- `/shared/tokens.css` defines all variables for **Warm Academic** (base `:root` + `[data-theme="dark"]`) and **Classic** (`[data-style="classic"]` + `[data-style="classic"][data-theme="dark"]`), plus **10 WCAG 2.1 AA-verified palette slots** (`--accent-rgb`) that automatically derive `--accent`, `--accent-subtle`, `--accent-bg`, `--accent-border`, `--accent-ring`, and rebind legacy aliases (`--cls-accent`, `--cls-soft`, `--learn`, etc.) locally on every `[data-subject]` / `[data-color]` element.
- `/shared/icons.js` immediately restores `localStorage['ib-hub-style'] || 'classic'` onto `document.documentElement.dataset.style` on load, and exposes `window.IBIcons`, `window.IBSubjects`, and `window.IBSettings`.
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
| **Subject Accents (Light)** | Vibrant AA: Physics `#2563eb`, Chem `#047857`, Math AA `#7c3aed`, Math AI `#0e7490`, CS `#b84a14`, English `#be185d` | Desaturated mineral AA: Physics `#2c5282`, Chem `#2b6b55`, Math AA `#6b467a`, Math AI `#1c6b78`, CS `#9a4e26`, English `#8d3458` |
| **Geometry (Radii)** | `--radius-card: 14px`, `--radius-ctrl: 8px`, `--radius-pill: 999px` | `--radius-card: 10px`, `--radius-ctrl: 6px`, `--radius-pill: 6px` |
| **Elevation (`--shadow`)** | Soft slate ambient shadow | Whisper-light editorial shadow + crisp `1px` hairlines |

*(Note: Rendered LaTeX math equations always remain Georgia serif in both themes.)*

---

## 3. How to Author Features for Both Themes

### Rule A: Token-First CSS (90% of styling works automatically)
Never hardcode hex colors, border radii, shadows, or font families in component CSS. Always use the shared CSS variables from `shared/tokens.css`:

- **Surfaces & Borders**: `var(--bg)`, `var(--surface)`, `var(--surface-alt)`, `var(--border)`, `var(--border-strong)`
- **Ink**: `var(--text)`, `var(--muted)`, `var(--subtle)`
- **Subject Accent Scale**:
  - `var(--accent)` — primary text, active borders, icons, filled primary CTAs, progress bars (always ≥ 4.5:1 AA on `--surface` and `--bg`)
  - `var(--accent-ink)` — guaranteed legible text color on `var(--accent)` fills (`#ffffff` / `#fffdf9` in Light, `#0b1120` / `#151412` in Dark)
  - `var(--accent-subtle)` — whisper-soft (~5%–9%) wash for active rail rows, hovered cards, and subtle banner gradients
  - `var(--accent-bg)` — soft (~10%–17%) tint for icon boxes, active pills, selected states, and tag hover fills
  - `var(--accent-border)` — crisp (~26%–36%) hairline for hovered/active cards, accordions, top/left accent bars, and active inputs
  - `var(--accent-ring)` — focus outlines and spotlight rings
  *(Legacy aliases `--cls-accent`, `--cls-soft`, `--learn`, `--learn-bg`, `--learn-border` automatically rebind locally on every `[data-subject]` and `[data-color]` element.)*
- **Status**: `var(--ok)`, `var(--ok-ink)`, `var(--ok-bg)`, `var(--warn)`, `var(--warn-bg)`, `var(--danger)`, `var(--danger-ink)`, `var(--danger-bg)`, `var(--solid)`, `var(--solid-bg)`. Reserve status pigments strictly for feedback (Solved, Pending, Starred, Difficulty, Correct/Wrong)—never use them for subject branding.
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

### Rule C: On-Accent & Status Button Contrast
Never hardcode `#fff`, `#fffdf9`, or `#151412` on filled accent/status buttons—always use `var(--accent-ink)`, `var(--ok-ink)`, or `var(--danger-ink)` so Dark Mode stays high-contrast across every subject palette:

```css
.my-primary-btn {
  background: var(--accent);
  color: var(--accent-ink);
}
```

### Rule D: Per-Subject Scoping & Named Palette Slots (10-Slot System)
On any card, row, banner, or page belonging to a subject, attach `data-subject="<slug>"` (and `data-color="<slot>"` via `window.IBSubjects.attrs(cls.slug, cls.color)` or `window.IBSubjects.apply(el, cls.slug, cls.color)`). Do **not** inject hardcoded hex colors via inline `style="--accent:#..."`—that breaks dark mode and breaks theme switching between Classic and Warm Academic.

| Subject / Reserve | Slot (`data-color`) | Classic Light | Classic Dark | Warm Light | Warm Dark |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **IB Physics HL** (`physics`) | `cobalt` | `#2563eb` | `#60a5fa` | `#2c5282` | `#7ea8d9` |
| **IB Chemistry HL** (`chemistry`) | `emerald` | `#047857` | `#34d399` | `#2b6b55` | `#6eb89a` |
| **IB Math AA HL** (`math-aa-hl`) | `violet` | `#7c3aed` | `#a78bfa` | `#6b467a` | `#b994c9` |
| **IB Math AI** (`math-ai`) | `teal` | `#0e7490` | `#22d3ee` | `#1c6b78` | `#62bcc9` |
| **IB Computer Science** (`computer-science`) | `copper` | `#b84a14` | `#fb923c` | `#9a4e26` | `#df956b` |
| **English A L&L** (`english`) | `rosewood` | `#be185d` | `#f472b6` | `#8d3458` | `#de85a7` |
| *(Future: Further Math / Philosophy / TOK)* | `indigo` | `#4338ca` | `#818cf8` | `#444b8c` | `#969ee0` |
| *(Future: Biology / ESS)* | `olive` | `#4d7c0f` | `#a3e635` | `#4d6b34` | `#98bd76` |
| *(Future: Economics / Business / History)* | `ochre` | `#a16207` | `#eab308` | `#8c621b` | `#dbb062` |
| *(Future: Psychology / Languages B / Arts)* | `magenta` | `#a21caf` | `#e879f9` | `#8a3b6c` | `#d68cb8` |

### Rule E: Adding Future Subjects & Future Pages
1. **Adding a New Subject (Zero CSS Required)**:
   - Pick an unused reserve slot (`indigo`, `olive`, `ochre`, `magenta`) and add `"color": "<slot>"` to the new entry in `ib-teaching-hub/classes.json`.
   - Add a `24×24` monochrome stroke icon (`stroke="currentColor"`, `stroke-width="1.65"`) under the class slug in `PATHS` inside `ib-teaching-hub/shared/icons.js`.
   - On the class's static HTML pages, set `<body data-subject="<slug>" data-color="<slot>">`. Dynamic views (Hub, Setup Wizard, Past Paper Viewer, Topic Libraries) bind `data-color` automatically via `window.IBSubjects`.
   - Run `python3 ib-teaching-hub/scripts/check_color_tokens.py` to confirm WCAG AA contrast and ≥ 28° OKLCH hue separation.
2. **Building Any Future Page (e.g., PDF Library v2, Flashcards, Exam Timer)**:
   - **Single-subject page**: Import `/shared/tokens.css` and `/shared/icons.js`, set `data-subject` + `data-color` on `<body>`, and style with semantic variables (`--accent`, `--accent-ink`, `--accent-subtle`, `--accent-bg`, `--accent-border`).
   - **Multi-subject page**: Keep `<body>` neutral and attach `IBSubjects.attrs(cls.slug, cls.color)` to each subject card, filter pill, table row, or accordion. Reuse the opt-in primitives in `tokens.css`: `.subject-card`, `.subject-row`, `.subject-banner`, and `.subject-chip` (or `IBSubjects.badge(slug, label, color)`).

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
- Use `window.IBIcons.subject(slug, size)` for mineral/classic tinted subject badges (`physics`, `chemistry`, `math-aa-hl`, `math-ai`, `computer-science`, `english`).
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
- `python3 ib-teaching-hub/scripts/check_color_tokens.py` exits `0`.
- Zero hardcoded colors breaking dark mode or theme switching (`var(--accent-ink)` used on all filled accent buttons).
- Zero emojis in UI chrome (custom SVG icons used instead).
- Clean typography hierarchy (`--font-serif` headings, `--font-sans` UI, `--font-mono` tabular metadata).
- Zero onboarding/meta blurbs.
