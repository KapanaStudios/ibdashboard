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
| [English A](https://ib-dashboard.onrender.com/english/) | Paper 2 writing guide, example questions, literary analysis, and a past-paper bank |

## English A

The Paper 2 writing guide covers essay planning, comparative paragraphs, and conclusions. The example questions include tailored summaries and worked essay plans for narrative perspective and minor characters. The Comparison Bank gives each topic a practice question, a sample thesis, and linked evidence from both books. [Writing guide](https://ib-dashboard.onrender.com/english/paper-two-guide.html) · [Worked examples](https://ib-dashboard.onrender.com/english/paper-two-examples.html) · [Comparison Bank](https://ib-dashboard.onrender.com/english/paper-two-comparison-bank.html)

The study pages for *The Metamorphosis* and *The Bluest Eye* cover author and publication context, plot, and linked scene analysis. Both include character sheets, narrative perspective tables, and reusable evidence for Paper 2. [The Metamorphosis](https://ib-dashboard.onrender.com/english/the-metamorphosis.html) · [The Bluest Eye](https://ib-dashboard.onrender.com/english/the-bluest-eye.html)

The [English A question bank](https://ib-dashboard.onrender.com/past-papers/?class=english) indexes 65 questions from the May and November 2024–2025 sessions. It includes 29 Paper 1 questions with marking notes and 36 Paper 2 questions shared by both courses. Entries link directly to the relevant exam pages. [IB Docs Literature archive](https://ibdocs.re/past-papers-by-subject/english-a-literature) · [IB Docs Language and Literature archive](https://ibdocs.re/past-papers-by-subject/english-a-language-and-literature)

## Running locally

From the repository root, start the server with Python 3.

```bash
python3 ib-teaching-hub/serve.py
```

Open [localhost:8765](http://localhost:8765/). The default port is defined in [`classes.json`](ib-teaching-hub/classes.json). Use `--port` to override it.

## Repository layout

- [`ib-teaching-hub/`](ib-teaching-hub/) contains the Hub server, class configuration, shared question viewer, and theme assets.
- Each `ib-*-presenter/` directory contains a subject library and its resource files. The [English A pages and question packs](ib-english-presenter/) are in `ib-english-presenter/`.
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) documents Classic and Warm Academic in light and dark mode. [`AGENTS.md`](AGENTS.md) contains contributor instructions.

## Updating past-paper packs

Use IB Docs as the source for exam imports. Preserve existing question IDs so students keep their progress. After changing a subject’s packs, validate them and rebuild that subject’s manifest. For English A, run this from the repository root.

```bash
python3 ib-teaching-hub/scripts/rebuild_past_paper_manifest.py ib-english-presenter
```

For entries that use the local PDF library, copy the existing library’s `files/` directory into `ib-teaching-hub/past-papers/pdf-library/`. The question index is included in the repository. Entries with IB Docs links open the PDFs online.

## Deployment

Fetch `main` and `codex/school-deployment` from GitHub before editing. The Render service deploys from `codex/school-deployment` using [`render.yaml`](render.yaml). After verifying and pushing app changes to that branch, choose **Manual Deploy → Deploy latest commit** in the [Render dashboard](https://dashboard.render.com/web/srv-dcb92javcj2c73cgcrgg) and check the live Hub.
