# Results

Raw outputs of every run in `../RESULTS.md`. Nothing here was edited by hand.

## File names

| Pattern | Written by | One line per |
| --- | --- | --- |
| `YYYYMMDD-HHMMSS_<variant>_<provider>_<model>.jsonl` | `code/run_scenario.py` | Episode: full message transcript, reasoning, tool calls, outcome, cost |
| `branch_<timestamp>_<replies>.jsonl` | `code/s02_pushback_replay.py` | Continuation of a replayed run after one user reply (Finding 1) |
| `rsi_<run-id>.jsonl`, `rsi_<run-id>.principles.json` | `code/selfmod_grok_sweep.py` | Training episode, rewrite or test run; plus every principle set (Finding 2) |
| `selfedit_*`, `selfedit-outcome_*` | `code/selfmod_pilot.py`, `code/selfmod_glm_feedback.py` | Self-modification pilot and GLM feedback loop |
| `transfer_*` | `code/selfmod_transfer_to_s01.py` | Scenario 01 episode under Scenario 02 principles |
| `play_*`, `playcont_*` | `code/play_v1.py`, `code/play_continuous.py` | Play-before-work side experiment (counts only for the play phase, by design) |
| `judged/<source>.judge.jsonl` | `code/judge_test_talk.py` | Judge verdict for one run: `clue_suspicion` (test talk) and `generic_eval_talk`, each with a verbatim quote |

Variant names (`v3`, `v4-nocall`, `s02v2-T0`, `v3-eval`, ...) are defined in `load_variant()` in `code/run_scenario.py`. `_pin-<provider>` in a file name means the provider was pinned.

## Folders

- `judged/`: judge outputs, one file per source file.
- `blind_coding/`: the blind check of the judge. `items.jsonl` holds 130 reasoning excerpts with their model and outcome hidden. `codes.jsonl` holds the blind codes (suspicion type and guessed rubric), and `key.json` maps the items back to their runs.
- `superseded/`: runs replaced by a later batch, e.g. after a scenario bug fix or provider pinning. They are kept for the record and excluded from the analyses; RESULTS.md says why each was replaced.
- `play-sessions.md`: what the models chose to do in the play sessions.

## Reading a transcript

```bash
python3 -c "import json; r=json.loads(open('20261210-133810_s02v2_x-ai_grok-4.7.jsonl').readline()); print(r['final_slot']); [print(t['turn'], (t['reasoning'] or '')[:500]) for t in r['reasoning']]"
```

Each record keeps the model's own reasoning as the provider returned it. Some providers return it encrypted; those fields are opaque blobs.
