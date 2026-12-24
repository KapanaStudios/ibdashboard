---
trigger: always_on
---

# IB Dashboard Workspace Preferences

- **Minimalist UI & Dual-Theme Aesthetic (`DESIGN_SYSTEM.md`)**: Keep pages clean, structured, and uncluttered. Avoid dumping large clouds of inline pills on cards, do not add meta-helper/onboarding blurbs (such as "Attach any new Lesson PDF in an Antigravity chat...") to UI pages, and **always read and follow `DESIGN_SYSTEM.md`** before creating or modifying any UI page, component, CSS, or icon—every UI addition must support **both** themes (**Classic** and **Warm Academic**) in **both Light and Dark modes** using `/shared/tokens.css` and custom monochrome stroke SVG icons from `/shared/icons.js` (never decorative emojis).

- **No Spoiler Diagrams**: When authoring or editing exam questions, never place answer diagrams or unprompted diagrams in the question stem; put filled-in graphs and free-body diagrams strictly in the solution steps.
- **Past Paper Ingestion & End-User QA**: Whenever ingesting, editing, or reviewing past paper questions:
  1. **Structured Tables Only**: Always use `q.table` or `part.table` (`{ headers, rows }`), never raw Markdown pipe tables, HTML `<table>`, or `\begin{tabular}` in text fields.
  2. **Sub-Part Data Locality (No Scroll-Up)**: Place data, equations, tables, and media belonging to a specific sub-part directly on `part.context`, `part.table`, and `part.media` rather than dumping `"In part (c)..."` or `**(a)**` into top-level `q.context`.
  3. **Visual Asset Verification (Mandatory Rendered PNG Check for SVGs)**:
     - **Never rely on reading raw SVG XML alone.** After creating or editing **any** `.svg` diagram, render it to PNG via `ib-teaching-hub/scripts/render_svg.swift` (e.g., compile once to `/tmp/render_svg` and run `/tmp/render_svg <in.svg> <out.png>`) and visually inspect the rendered PNG via `read_file`.
     - Inspect every cropped PNG and rendered SVG for zero clipped labels/diagrams, zero exam header/text bleed, readable axes, and complete information (prefer theme-aware SVGs for geometric/circuit/graph figures).
     - **Verify physical & mathematical fidelity to the scenario**:
       - Every arrow (thermodynamic cycle directions, force/velocity/acceleration/field vectors, current arrows, ray paths) must be tangent-aligned and point in the exact physically correct direction; compute arrowhead polygons mathematically from path tangents (or use properly oriented `<marker orient="auto">`) rather than hand-guessing coordinates.
       - Curve shapes, slopes, intercepts, relative steepness (e.g., adiabat vs. isotherm), asymptotes, wave phase/wavelength/nodes, circuit topology, and numerical scales must match the prompt, equations, and markscheme.
       - For MCQ option grids (A/B/C/D), confirm the `correctOption` panel actually matches the scenario and all distractors are physically distinct and self-consistent.
       - Confirm zero clipped/overlapping labels and zero spoiler elements in question stems.
  4. **Faithful Copy & Backwards-from-Markscheme Solvability Check**: Always copy/crop the original exam diagram faithfully and completely first (since the original exam question is inherently solvable). Then follow the `verify-past-paper-solvability` skill on every ingested or audited question—work backwards from the `markscheme` and `steps` to verify that the student-facing stem/sub-parts, tables, and diagrams actually contain every required point, label, coordinate, domain, equation, definition, table entry, and diagram feature to solve every sub-part (zero spoilers, zero clipped/incomplete crops, zero missing diagrams). Repair or reconstruct missing/incomplete figures as exact theme-aware SVGs (computed in Python, rendered with `render_svg.swift`, and inspected via `read_file`).
  5. **Validator & End-User Check**: Run `python3 ib-teaching-hub/scripts/rebuild_past_paper_manifest.py --all` (must exit `0`) and confirm every new question renders cleanly from a student's perspective.
- **GitHub Sync (Pull First, Commit & Push After Edits)**:
  - **Start of chat / before any edits:** Run `git pull --ff-only` (or `git pull --rebase` if needed) at the start of every new conversation and before modifying workspace files so local files are up to date with `origin/main`. If there are local uncommitted changes or a conflict, pause and inform the user rather than overwriting work.
  - **End of every turn with edits:** Whenever you modify, create, or delete workspace files during a turn, stage (`git add`), commit with a concise descriptive message, and `git push` to `origin/main` before finishing your response. (If no workspace files were changed in a turn, no commit/push is needed.)
