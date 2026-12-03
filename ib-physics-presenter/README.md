# IB Physics HL Interactive Lesson Presenter

A zero-dependency interactive presentation studio and lesson library for **IB Physics HL**. Built to pair seamlessly with the global Antigravity skill (`~/.gemini/config/skills/ib-physics-presenter/`), requiring **no Node.js, no npm, and no API key**.

## How to Generate a New Lesson from a PDF

1. Open any Antigravity chat and **attach your IB Physics PDF**.
2. Ask Antigravity: *"Turn this PDF into an IB Physics HL teaching presentation."*
3. Antigravity automatically uses the `ib-physics-presenter` skill to:
   - Extract concepts, diagrams, worked examples, questions, and markschemes.
   - Structure slides into **LEARN** (Content), **CHECK** (In-Lesson Questions), and **SOLIDIFY** (Final Questions).
   - Generate original **IB Physics HL** bridge and synthesis questions.
   - Save the lesson JSON into `lessons/`, rebuild `lessons/manifest.json` and `dist/<lesson-id>.html`, and open an interactive HTML artifact directly in Antigravity.

## Running Locally

### Option A — Open a Standalone Offline Deck
Double-click any compiled presentation in `dist/`, e.g.:
```bash
open dist/e5-lesson-3-stellar-parallax.html
```

### Option B — Run the Multi-Lesson Topic Library
Start the built-in Python 3 server (zero dependencies):
```bash
cd /Users/KapanaStudios/.gemini/antigravity/scratch/ib-physics-presenter
python3 serve.py
```
Then open `http://localhost:8765` in your browser to browse lessons grouped by IB Theme & Topic.

## Building Manually

To recompile a lesson JSON into a standalone HTML deck and refresh `lessons/manifest.json`:
```bash
python3 scripts/build_presentation.py lessons/e5-lesson-3-stellar-parallax.json
```

## Keyboard Shortcuts Inside a Presentation

- `←` / `→` — Previous / Next slide
- `Space` — Reveal next step (in Presenter Mode or Worked Examples), then advance slide
- `P` — Toggle **Student Self-Study Mode** ↔ **Teacher Presenter Mode**
- `D` — Toggle **IB Physics Data Booklet** quick-reference drawer
- `N` — Toggle **Teacher Speaker Notes** drawer
- `T` — Toggle **Countdown Timer**

## Future Multi-PDF Topic Linking

Every lesson JSON declares `meta.topicCode` (e.g. `E.5`), `meta.lessonNumber`, and `topicGraph` (`concepts`, `prerequisites`, `nextTopics`). Adding `E.5 Lesson 1` and `E.5 Lesson 2` later automatically links them into a single unit sequence inside the Topic Library.
