# IB Dashboard

A unified hub and set of interactive presenters and past-paper libraries for IB Diploma Programme classes.

[Open the live IB Teaching Hub](https://ib-dashboard.onrender.com/)

## Workspace Structure

- `ib-teaching-hub/` — Unified hub (`serve.py`, `index.html`, `classes.json`, `rebuild_all.py`)
- `ib-physics-presenter/` — IB Physics HL interactive lessons and past papers
- `ib-chemistry-presenter/` — IB Chemistry HL interactive lessons and past papers
- `ib-math-aa-hl-presenter/` — IB Math AA HL past exam papers and topic practice
- `ib-math-ai-presenter/` — IB Mathematics: Applications and Interpretation HL and SL specimen practice and past papers
- `ib-computer-science-presenter/` — IB Computer Science HL and SL specimen practice and previous-syllabus papers
- `DESIGN_SYSTEM.md` — Dual-theme (**Classic** & **Warm Academic**) design system and contributor/agent UI guide (see also `AGENTS.md`)
- `TODO.md` — Tracked backlog items

## Running Locally

Start the Teaching Hub server from `ib-teaching-hub/`:

```bash
python3 ib-teaching-hub/serve.py
```

By default, `classes.json` configures the hub on port `8765` (`http://localhost:8765`).

## Syncing with GitHub

```bash
# Download latest changes from GitHub
git pull

# Save and upload local changes
git add .
git commit -m "Describe your changes"
git push
```

## Local past-paper PDFs

Copy the existing PDF library’s `files/` directory into `ib-teaching-hub/past-papers/pdf-library/` to enable PDF-backed practice. The question index is included in the repository.
