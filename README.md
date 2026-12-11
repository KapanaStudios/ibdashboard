# IB Teaching Hub

Interactive lessons, subject libraries, and past-paper practice for the IB Diploma Programme. The Hub includes daily questions, a study calendar, and question progress tracking.

[Open the live IB Teaching Hub](https://ib-dashboard.onrender.com/)

## Subjects

| Subject | Resources |
| --- | --- |
| [Physics HL](https://ib-dashboard.onrender.com/physics/) | Interactive lessons and 504 past-paper questions across Themes A–E, including all 52 questions from the 2025 HL specimen |
| [Chemistry HL](https://ib-dashboard.onrender.com/chemistry/) | Interactive lessons and past-paper questions organized by syllabus topic |
| [Mathematics AA HL](https://ib-dashboard.onrender.com/math-aa-hl/) | Past papers and topic practice |
| [Mathematics AI](https://ib-dashboard.onrender.com/math-ai/) | HL and SL specimen practice and past papers |
| [Computer Science](https://ib-dashboard.onrender.com/computer-science/) | HL and SL specimen practice for the 2027 syllabus and a previous-syllabus archive |
| [English A: Language and Literature](https://ib-dashboard.onrender.com/english/) | 65 in-page practice questions based on past-paper topics, Paper 2 guide and worked examples, character and scene analysis, and a comparison bank |

## Running locally

From the repository root, start the server with Python 3.

```bash
python3 ib-teaching-hub/serve.py
```

Open [localhost:8765](http://localhost:8765/). The default port is defined in [`classes.json`](ib-teaching-hub/classes.json). Use `--port` to override it.

## Repository layout

- [`ib-teaching-hub/`](ib-teaching-hub/) contains the Hub server, class configuration, shared question viewer, and theme assets.
- Each `ib-*-presenter/` directory contains a subject library and its resource files.
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) documents Classic and Warm Academic in light and dark mode. [`AGENTS.md`](AGENTS.md) contains contributor instructions.

## Updating past-paper packs

Use IB Docs as the source for exam imports. Preserve existing question IDs so students keep their progress. After changing a subject’s packs, validate them and rebuild that subject’s manifest. From the repository root, replace `<subject-directory>` with the corresponding `ib-*-presenter` directory.

```bash
python3 ib-teaching-hub/scripts/rebuild_past_paper_manifest.py <subject-directory>
```

For entries that use the local PDF library, copy the existing library’s `files/` directory into `ib-teaching-hub/past-papers/pdf-library/`. The question index is included in the repository. Entries with IB Docs links open the PDFs online.

## Deployment

Fetch `main` and `codex/school-deployment` from GitHub before editing. The Render service deploys from `codex/school-deployment` using [`render.yaml`](render.yaml). After verifying and pushing app changes to that branch, choose **Manual Deploy → Deploy latest commit** in the [Render dashboard](https://dashboard.render.com/web/srv-dcb92javcj2c73cgcrgg) and check the live Hub.
