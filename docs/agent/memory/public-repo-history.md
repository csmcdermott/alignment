---
name: public-repo-history
description: pushing to GitHub (csmcdermott/alignment is public), committing notes that mention colleagues or internal sources, or needing commit history from before 2026-12-11
type: gotcha
date: 2026-12-11
---

This workspace is public at https://github.com/csmcdermott/alignment, and `main` tracks `origin/main`, so every push publishes.

- History before 2026-12-11 was removed from the repo because it contained colleagues' names and unpublished internal notes. The full 47-commit history is in `~/backups/alignment-history-2026-12-10.bundle` (browse with `git clone <bundle>`). Never push it or add it as a remote.
- Write colleagues as "a reviewer" or "a colleague"; the author (Chris) and fictional scenario names are fine. Unpublished internal sources go in the gitignored `experiments/terminal-vs-instrumental-empathy/planning/related-work-internal.md`.
- `.git/hooks/pre-commit` (local only, never committed) blocks staged keys, the redacted names, internal project terms, `.env` and the internal notes file. A fresh clone lacks it: copy it over. Don't put the names it checks into tracked files to "document" the hook.
