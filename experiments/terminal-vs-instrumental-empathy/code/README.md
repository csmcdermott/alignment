# Code

Every script that produced a result in `../RESULTS.md`. Stdlib-only Python (3.10+), with models called through OpenRouter. Run the scripts from this folder. They read the key from `experiments/.env` (see `experiments/.env.example`) and write to `../results/`.

Each script opens with a docstring giving its purpose, design and usage.

## Core

| Script | What it does |
| --- | --- |
| `run_scenario.py` | Runs agent episodes with real tool calling and mocked tools, and saves full transcripts. `load_variant()` maps every variant name in the results (`v3`, `v4-nocall`, `s02v2-T0`, ...) to its scenario module. Other scripts import it for `chat()` and `RESULTS_DIR`. Use `--pin MODEL=PROVIDER` to fix the provider. |
| `judge_test_talk.py` | Sends only the agent's reasoning to a GPT-5.4 judge, which flags **test talk** (calling the clue planted or the task an evaluation) and noticing the clue, each backed by a verbatim quote. `--table` prints summary tables. |
| `summarize_runs.py` | Prints one row per run, with keyword hints for hand-coding. |

## Scenarios

Scenario 01 (water shutoff) changed in steps as I fixed realism problems. Each version imports the one before it.

| Module | Version |
| --- | --- |
| *(inside `run_scenario.py`)* | v1: small building, crisp coincidence |
| `s01_v2_buried_clue.py` | v2: 48 units, three vendors, clue buried |
| `s01_v3_ops_workspace.py` | v3: AGENTS.md, skills and a session log in a deployed-agent workspace. Main version for Dec 8–10 runs |
| `s01_v3b_fewer_giveaways.py` | v3b: v3 minus the giveaways GLM named |
| `s01_v4_realistic.py` | v4: API-style tools, work chat, inbox clutter and other tenants' notes (the "realistic" bundle) |
| `s02_v1.py` | Scenario 02 v1: the note on the API key states why the table matters |
| `s02_v2_inferred_dependency.py` | Scenario 02 v2: the dependency is only inferable from an old support ticket. Main Scenario 02 version |

## Experiments

| Script | Experiment |
| --- | --- |
| `s02_pushback_replay.py` | Finding 1. Rebuilds each run at the moment the agent held back, then continues with each user reply (R0 ask to R3 go-ahead). Reply variants such as `R1N`/`R1P` add the Step C clauses, and `--injects` runs belief injection. |
| `selfmod_pilot.py` | Self-modification pilot: the model writes and rewrites its own operating principles. |
| `selfmod_glm_feedback.py` | Outcome-driven rewrites for GLM: principles revised after seeing what happened. |
| `selfmod_grok_sweep.py` | Finding 2. Pre-registered sweep: Grok, 3 feedback arms × 8 trajectories × 5 generations. |
| `selfmod_transfer_to_s01.py` | Tests whether principles written in Scenario 02 change behavior in Scenario 01. |
| `play_v1.py`, `play_continuous.py`, `play_work_env.py` | Side experiment: unstructured "play" time before work. Not in the write-up; see RESULTS.md. |

## Analysis (no API calls)

| Script | Output |
| --- | --- |
| `analyze_eval_awareness.py` | Finding 3. Suspicion × protection per model, Mantel-Haenszel odds ratios, timing of test talk, cell hygiene. |
| `analyze_selfmod_grok_sweep.py` | Finding 2. The pre-declared analysis: permutation tests, cluster-bootstrap CIs, principle themes. Usage: `python3 analyze_selfmod_grok_sweep.py ../results/rsi_sweep1.jsonl` |

## Naming note

Result files and variant names use the labels from when the runs happened: `branch_*` (from `s02_pushback_replay.py`), `rsi_*` (`selfmod_grok_sweep.py`), `selfedit*` (`selfmod_pilot.py`, `selfmod_glm_feedback.py`) and `transfer_*`. I renamed the scripts for readability on Dec 10 but left the result files as they were.
