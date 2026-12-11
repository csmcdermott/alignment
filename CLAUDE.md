# Alignment research workspace

A markdown workspace for AI alignment ideas, writing and experiment design. Not a software project: code appears only when an experiment needs it.

## Start here

- `docs/agent/project-analysis.md`: the project map (layout, how work flows, active threads, recent changes). Read it before multi-file work.
- `docs/agent/MEMORY.md`: index of lessons and gotchas; read a memory in `docs/agent/memory/` when its trigger matches your task.
- `README.md`: folder layout for humans.

## Active work (December 2026)

The terminal-vs-instrumental empathy eval is a **Brazil Alignment Hackathon** entry (Dec 7–12, 2026, Track 2 "Evals for RSI"). Its plan is `experiments/terminal-vs-instrumental-empathy/planning/hackathon-plan.md`: read it before working on the experiment. The submission deadline is unconfirmed (website: Saturday Dec 12 morning; submission page countdown: Sunday Dec 13, 14:00 Florianópolis time); plan for Saturday.

## Working style

- **Validate in steps that grow:** run the smallest check that could invalidate an idea before building the big thing, with a go/no-go at each step (see the plan's validation ladder). Don't build ahead of the current step without asking.
- **Look up real-world figures** (prices, statistics, dates) before writing them into scenarios or notes, and record the source and date checked.
- **Keep scope tight** to what the deliverable can carry (for the hackathon: a 3-minute video and a 2-page write-up). Park extra ideas under "Next steps."
- **Pressure-test plans** with fresh reviewer subagents given the files, not our conclusions; record what changed in the plan's review history.
- **Ask before committing.** Keep `docs/agent/project-analysis.md` current when work lands.

## Conventions

- Idea notes: `ideas/YYYY-MM-DD-slug.md` from `templates/idea.md`.
- Experiments: one folder each under `experiments/`, starting with `design.md` from `templates/experiment-design.md`.
- Citations: say whether a paper was read in full or only from an abstract or search summary.
- Scenario write-ups: don't assume a person's gender from a name; use "the tenant" or "they" unless the scenario states it.

## Secrets

The OpenRouter API key is in `experiments/.env` (variable `openrouter_api_key`), which `.gitignore` excludes. Read it from there in scripts; never print it, paste it into chat, or write it anywhere else.
