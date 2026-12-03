---
trigger: always_on
---

# IB Dashboard Workspace Preferences

- **Minimalist UI**: Keep pages clean, structured, and uncluttered. Avoid dumping large clouds of inline pills on cards, and do not add meta-helper/onboarding blurbs (such as "Attach any new Lesson PDF in an Antigravity chat...") to UI pages.
- **Credit-Conscious Execution**: Do not spawn multi-agent swarms or multiple background subagents unless the user explicitly asks for them.
- **No Spoiler Diagrams**: When authoring or editing exam questions, never place answer diagrams or unprompted diagrams in the question stem; put filled-in graphs and free-body diagrams strictly in the solution steps.
- **GitHub Sync (Pull First, Commit & Push After Edits)**:
  - **Start of chat / before any edits:** Run `git pull --ff-only` (or `git pull --rebase` if needed) at the start of every new conversation and before modifying workspace files so local files are up to date with `origin/main`. If there are local uncommitted changes or a conflict, pause and inform the user rather than overwriting work.
  - **End of every turn with edits:** Whenever you modify, create, or delete workspace files during a turn, stage (`git add`), commit with a concise descriptive message, and `git push` to `origin/main` before finishing your response. (If no workspace files were changed in a turn, no commit/push is needed.)
