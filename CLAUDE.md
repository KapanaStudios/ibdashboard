# Claude Code Instructions — IB Dashboard

Follow **[AGENTS.md](./AGENTS.md)** and **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** for all work in this repository.

Key requirements before making any UI changes:
- Every new page, component, or style must support **both** themes (**Classic** `data-style="classic"` as default and **Warm Academic** `data-style="warm"`) in **both Light and Dark modes** via `/shared/tokens.css` and `/shared/icons.js`.
- Never hardcode colors or inline subject hex overrides—use CSS tokens and `data-subject="<slug>"`.
- Never use decorative emojis in UI chrome; use or extend `window.IBIcons` in `ib-teaching-hub/shared/icons.js`.
- Do not add meta/onboarding helper blurbs to UI pages, and never put spoiler/answer diagrams in exam question stems.
