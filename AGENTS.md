# Agent & Contributor Instructions — IB Dashboard

Read **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** before creating or modifying any UI page, component, CSS, or icon in this repository.

## Mandatory UI & Dual-Theme Rules

1. **Support Both Visual Themes in Light & Dark Modes**:
   - Every UI addition must work cleanly in **all 4 combinations**:
     - **Classic** (`data-style="classic"`, default) — Light & Dark
     - **Warm Academic** (`data-style="warm"`) — Light & Dark
   - Always import `/shared/tokens.css` and load `/shared/icons.js` (which syncs `localStorage['ib-hub-style']` across all pages and exposes `window.IBIcons`, `window.IBSubjects`, and `window.IBSettings`).
   - Use semantic CSS variables from `ib-teaching-hub/shared/tokens.css` (`--bg`, `--surface`, `--surface-alt`, `--border`, `--text`, `--muted`, `--subtle`, `--accent`, `--accent-ink`, `--accent-subtle`, `--accent-bg`, `--accent-border`, `--accent-ring`, `--ok`, `--ok-ink`, `--warn`, `--danger`, `--danger-ink`, `--solid`, `--radius-card`, `--radius-ctrl`, `--radius-pill`, `--shadow`, `--font-serif`, `--font-sans`, `--font-mono`). Never hardcode hex colors or override subject accents with inline styles—set `data-subject="<slug>"` (and `data-color="<slot>"` via `window.IBSubjects`) instead, and verify changes with `python3 ib-teaching-hub/scripts/check_color_tokens.py`.
   - When a component needs distinct visual treatment per theme, define Warm Academic as the base (or `[data-style="warm"]`) and Classic overrides under `[data-style="classic"]`.
   - If you add new files under `ib-teaching-hub/shared/`, allowlist them in `ib-teaching-hub/serve.py`.

2. **Custom Monochrome Stroke SVG Icons Only (No Emojis)**:
   - Never use decorative emojis in UI buttons, headers, badges, or metrics.
   - Use `window.IBIcons.svg(name)` and `window.IBIcons.subject(slug)` from `ib-teaching-hub/shared/icons.js`, or add new `24×24` `1.65px` `currentColor` stroke icons to `PATHS` in `shared/icons.js`.

3. **Minimalist Layout & Clean Content**:
   - Keep nesting shallow (max 2 surface layers) and separate sibling items with `1px solid var(--border)` hairlines instead of nested boxes or pill clouds.
   - Use the unified metadata primitives in `shared/tokens.css` (`.meta-code`, `.badge`, `.tag-chip`, `.marks-label`).
   - Do **not** add meta/onboarding blurbs (e.g., *"How it works..."*, *"Built to grow with you..."*, or AI-tool instructions) to UI pages or empty states.

4. **Exam Question Integrity (No Spoiler Diagrams)**:
   - Never place answer diagrams, filled-in graphs, or unprompted free-body diagrams in question stems—put them strictly inside the solution steps.
