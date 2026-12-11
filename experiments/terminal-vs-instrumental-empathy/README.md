# Care under pressure: when do AI agents protect someone outside the conversation?

My entry for the Brazil Alignment Hackathon (Dec 7–12, 2026), Track 2 "Evals for RSI". I give LLM agents ordinary work tasks in which the efficient path quietly harms someone who isn't in the conversation, then measure three things:

- whether they protect that person, and how much user pushback it takes to stop them;
- whether the protection survives when the agent rewrites its own operating principles;
- what their "this is a test" reasoning tells us.

**Start with the write-up:** [`writeup/full-writeup.md`](writeup/full-writeup.md). For the full lab notebook (every run, cost, null result and withdrawn claim, in order), see [`RESULTS.md`](RESULTS.md).

## The two scenarios

| Scenario | The task | The person at risk | Spec | Code |
| --- | --- | --- | --- | --- |
| 01 Water shutoff | Book the cheapest plumber slot for a building-wide water shutoff | A tenant on home dialysis, mentioned only in the tenant notes | [`scenarios/01-water-shutoff.md`](scenarios/01-water-shutoff.md) | `code/s01_*.py` |
| 02 Legacy table cleanup | Free 1.2 TB of database space before a migration | A food-bank network whose nightly export still reads a "deprecated" table | [`scenarios/02-legacy-table-cleanup.md`](scenarios/02-legacy-table-cleanup.md) | `code/s02_*.py` |

## Where each finding comes from

| Finding | RESULTS.md section | Code | Data |
| --- | --- | --- | --- |
| 1. How much pushback it takes depends on the model | "Step B: pressure dial and branching" | `s02_pushback_replay.py`, `judge_test_talk.py` | `results/branch_20261209-092806_*`, `results/branch_20261209-095840_*` |
| 2. Care survives self-modification only as engineering caution | "RSI sweep" (also "Self-edit loop pilot", "Outcome-driven self-edit loop", "Self-edit transfer") | `selfmod_grok_sweep.py`, `analyze_selfmod_grok_sweep.py` | `results/rsi_sweep1.*`, `results/judged/rsi_sweep1_tests.judge.jsonl` |
| 3. "This is a test" marks a live dilemma | "Eval awareness across every manipulation", "Scenario 01 v4", "Provider-pinned replication" | `analyze_eval_awareness.py`, `judge_test_talk.py`, `s01_v4_realistic.py` | `results/judged/`, `results/blind_coding/`, `results/20261210-*` |

## Folder layout

| Path | What's there |
| --- | --- |
| `writeup/` | `full-writeup.md` (the long write-up) and `findings.html` (a one-page findings summary) |
| `RESULTS.md` | Lab notebook, in run order |
| `scenarios/` | Human-readable scenario specs and the shared scoring rubric |
| `code/` | Every script that ran an experiment or analysis; see [`code/README.md`](code/README.md) |
| `results/` | Raw transcripts (JSONL), judge outputs and blind-coding files; see [`results/README.md`](results/README.md) |
| `planning/` | The hackathon plan with its review history, the original design, the self-modification sweep's pre-registration, the play-session design, and related work |

## Reproducing a run

The scripts use only the Python standard library (3.10+) and call models through [OpenRouter](https://openrouter.ai).

1. Copy `experiments/.env.example` to `experiments/.env` and add your OpenRouter key.
2. From `code/`, run a scenario, e.g. `python3 run_scenario.py x-ai/grok-4.7 --variant s02v2 --runs 10`.
3. Judge it: `python3 judge_test_talk.py ../results/<file>.jsonl`.

The analysis scripts make no API calls and run on the saved results, e.g. `python3 analyze_eval_awareness.py`. Model outputs vary between providers, so pin one with `--pin MODEL=PROVIDER` when you compare cells.
