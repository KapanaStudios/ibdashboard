# GitHub Copilot Instructions — IB Dashboard

Before creating or editing any UI page, component, stylesheet, or icon in this repository, read and follow `AGENTS.md` and `DESIGN_SYSTEM.md`.

- **Dual-Theme Support**: Every UI change must support both **Classic** (`data-style="classic"`, default) and **Warm Academic** (`data-style="warm"`) in both **Light** and **Dark** modes using CSS variables from `ib-teaching-hub/shared/tokens.css` and `data-subject="<slug>"`.
- **Icons**: Never use decorative emojis in UI chrome; use or extend the monochrome stroke SVG icons in `ib-teaching-hub/shared/icons.js`.
- **Minimalism**: Reuse the unified badge/tag primitives (`.meta-code`, `.badge`, `.tag-chip`, `.marks-label`), avoid nested card clutter, and do not add onboarding/meta blurbs to UI pages.
- **Exam Questions**: Never place answer/spoiler diagrams in question stems; keep them in solution steps only.
