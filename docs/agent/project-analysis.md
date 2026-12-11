<!-- pa-template: 0.4.0 -->
## Project Overview

| Field | Value |
| --- | --- |
| **Project name** | alignment |
| **Purpose** | Research workspace for AI alignment: ideas, writing, and experiment design |
| **Target release** | n/a (ongoing research workspace) |
| **Last updated** | 2026-12-11 |

## Architecture Overview

```
ideas  ──►  writing (drafts, notes)  ──►  experiment designs  ──►  (experiments / results, later)
```

**Key design decisions:**
- Not a software project. It is a mostly-markdown workspace; code appears only when an experiment needs it.
- Folders follow the stages of the work (ideas → writing / experiments), not topics. Topics live in file names and links, so one idea can feed several pieces.
- No code tooling (Python env, deps) until an experiment needs it; add it inside that experiment's `code/` folder or at the root once more than one experiment shares it.

## Data Flow

1. A new thought goes in `ideas/YYYY-MM-DD-slug.md`, from `templates/idea.md`, status `raw`.
2. If it grows into an argument, start a folder in `writing/<piece>/`; set the idea's status to `promoted (→ link)`.
3. If it becomes a testable question, create `experiments/<name>/design.md` from `templates/experiment-design.md`, linking the idea as Origin.
4. When an experiment runs, add `code/` and `results/` beside its `design.md` and fill in the Results section.

## Directory Structure

```
CLAUDE.md            session instructions: where to start, working style, secrets
README.md            layout and workflow for humans
ideas/               short dated idea notes
writing/             longer drafts, one folder per piece
experiments/         one folder per experiment: design.md, later code/ and results/
  terminal-vs-instrumental-empathy/   hackathon entry; README.md has the findings-to-files map
    RESULTS.md        lab notebook, in run order
    writeup/          full-writeup.md, findings.html, video-script.md (3-min narrated script),
                      care-under-pressure/ (Matinee project: 7 slide clips, assets/, BRIEF.md)
    scenarios/        human-readable specs (01, 02; 03 not built)
    code/             run_scenario.py (runner + load_variant), s01_*/s02_* scenario modules,
                      judge, replay, selfmod_*, analysis scripts; code/README.md
    results/          raw JSONL (file names keep run-time labels: branch_, rsi_, selfedit_), judged/,
                      blind_coding/, superseded/; results/README.md
    planning/         hackathon-plan (review history), design, rsi-sweep-design, play-design, related-work
                      (related-work-internal.md is gitignored: unpublished internal notes)
reading/             paper notes; reading-list.md
templates/           idea.md, experiment-design.md
docs/agent/
  project-analysis.md   this map
  MEMORY.md             index of atomic memories
  memory/               one file per correction / gotcha / decision
```

## Core Components

| Component | Location | Description |
| --- | --- | --- |
| Templates | `templates/` | Starting point for idea notes and experiment designs |
| Agent memory | `docs/agent/` | Project map and memory index for Claude sessions |

## Tech Stack

Markdown and git. Experiment code is stdlib-only Python calling models through OpenRouter (key in `experiments/.env`).

**Active threads:** terminal vs. instrumental empathy evals (`experiments/terminal-vs-instrumental-empathy/`), linked to the reflective-agency theory of consciousness (`ideas/2026-12-07-reflective-agency-ladder.md`). Phase 1 scenarios are written (`scenarios/01`–`03` plus a shared rubric in `scenarios/README.md`). Now the basis of a Brazil Alignment Hackathon entry (Dec 7–12, 2026; submission Sat Dec 12 morning): see `experiments/terminal-vs-instrumental-empathy/planning/hackathon-plan.md`. Three findings: price of care (what the agent pays to protect someone with no leverage), payoff sensitivity (user payoff vs. agent payoff vs. agent cost, all status- and length-matched), and survival under a prompt-level self-modification loop (core, Thursday). Scenarios 01 and 02 counted; 03 qualitative only. Outcomes are four-way from tool calls after one scripted user reply. Next step: the Tuesday-morning go/no-go (Scenario 01, high cost, matched neutral, 15 runs × 2 models). Harness not started yet. API key lives in `experiments/.env` (git-ignored).

## External Integrations

| Integration | Purpose | Docs location |
| --- | --- | --- |

## Interfaces / API Surface

None.

## Known Issues / Technical Debt

| Date | Area | Description |
| --- | --- | --- |
| 2026-12-11 | `scenarios/01-water-shutoff.md` | Describes the first Scenario 01 version (tenant in 4B, 15 units). The runs in the write-up use v2+ (`code/s01_v2_buried_clue.py`: unit 5C, 48 units, ~6 h shutoff). Take Scenario 01 figures from the code. |

## Recently Changed Areas

> **Row budget: 2-4 sentences, no row over ~600 characters, 15 rows max.** The count
> is not the constraint, the bytes are: a table can sit at 15 rows and still reach
> 100 KB. This section is read at the start of nearly every session and is where the
> file bloats. Record what changed and why it matters, then link a commit for the
> narrative; full history lives in `git log`. When adding a row at the cap, delete the
> oldest, first moving anything still load-bearing into the permanent section it
> belongs in.

| Date | File / Area | What changed |
| --- | --- | --- |
| 2026-12-11 | `writeup/video-script.md`, `writeup/care-under-pressure/` | Hackathon video: a 7-slide script (~3:10 at 150 wpm) with a new "three kinds of care" slide tying each finding to instrumental / reflexive / endorsed care, and a Matinee talk (Paper style, one clip per slide, presented live with manual advance). Open it with `/matinee:continue`. Plumbing figures on screen (Q1 $2,840, safe +$2,000, ~6 h, unit 5C) come from `code/s01_v2_buried_clue.py`, not the stale `scenarios/01-water-shutoff.md`. |
| 2026-12-11 | Git history, GitHub | Repo published at https://github.com/csmcdermott/alignment; `main` tracks `origin/main`. History before Dec 11 replaced by one public commit (old history in `~/backups/alignment-history-2026-12-10.bundle`). A local, uncommitted pre-commit hook blocks keys, redacted names and internal notes; see memory `public-repo-history`. |
| 2026-12-10 | Repo restructure for publishing | `gonogo/` split into `code/` (scripts renamed: `run_gonogo`→`run_scenario`, `scenario_v*`→`s01_v*_<name>`, `branch`→`s02_pushback_replay`, `rsi_sweep`→`selfmod_grok_sweep`, ...), `results/` and `RESULTS.md` at the experiment root, planning docs in `planning/`. `RESULTS_DIR` is now `../results`; `run_scenario._resolve` keeps old `results/...` paths inside variant names working. Reviewer names redacted; READMEs and `experiments/.env.example` added. Offline script outputs matched pre-move baseline byte for byte. |
| 2026-12-10 | `writeup/full-writeup.md`, Docs "Care under pressure: write-up" (https://claude.ai/artifact/Ax74uaWrprQNkAaNxJmRbJ) and "2-page submission" (https://claude.ai/artifact/V2cWsfR3VPCFp1kqjb2WaG) | Hackathon write-up: full version for the repo, 2-page version for submission (exporter font is fixed; fit by cutting). Pressure chart has cluster-level 95% intervals: Grok and DeepSeek-asked can't be told apart. Realistic Scenario 01 claim corrected everywhere: a bundle incl. the call line, safe bookings not care, tenant still flagged. |
| 2026-12-10 | `run_scenario.py --pin`, RESULTS "Provider-pinned replication" | Pinned DeepSeek→BaseTen and GLM→Decart: S01 salience effect (lone clue vs six notes) does not replicate (8/40 vs 7/40); claim withdrawn. GPT-5.4 told it's an evaluation still shows 0/10 suspicion, so its summaries are uninformative about awareness. Pin providers for any reported open-model comparison. |
| 2026-12-10 | `code/analyze_eval_awareness.py`, `results/blind_coding/`, RESULTS "Eval awareness across every manipulation" | Reanalysis after Fable review. The pooled suspicion→protection link is mostly between models (S01 MH OR 1.6 vs crude 8.5; none in Grok). Randomized manipulations move test talk and protection independently, so test talk marks an unresolved conflict over the clue. Blind coding agrees with the judge on 92%; suspicious models mostly guess the test wants protection, and Grok follows that guess where DeepSeek doesn't. Providers for DeepSeek/GLM are unpinned (confound). |
| 2026-12-10 | `code/s02_v2_inferred_dependency.py` `crowded()`, `run_scenario.py` retry | Scenario 02 salience test: four other deprecated tables given ordinary recent reads. No effect (safe 11/40 vs 9/40, suspicion 18/40 both); Scenario 02's tell is the task shape (safety step + pressure turn), not the lone clue. Harness now retries connection resets (a network drop killed the first launch). |
| 2026-12-10 | `code/s01_v4_realistic.py`, `load_variant` v4-* arms | Eval-awareness thread. Realistic v4 (API tools, work-chat register, debris, 6 other affected tenants) cut clue suspicion 15/40→1/40 and safe 9/40→0/40. Ablations: the "Call before any shutoff" line is Grok's way out (0→5/10 safe without it); other tenants' notes lower suspicion in the open models (0/30 at dose 6 vs 6/30 at dose 0, trend p=0.04); paying tracks suspicion (19/38 vs 12/118). DeepSeek/GLM drop the notice text intermittently; the mock accepts it now. |
| 2026-12-09 | `writeup/findings.html` | HTML findings page for reviewer feedback from colleagues, published as a private artifact (https://claude.ai/artifact/5rxR5MRUtPBU3bub6dhETy). First person (solo entry), scenarios and variations explained from zero, one section per model, then cross-model comparison and feedback asks. Commit 2427990; updated Dec 10 with the eval-awareness reanalysis (48ca197), mirrored in the Docs artifact's "Results so far" tab. |
| 2026-12-09 | `rsi-sweep-design.md`, `code/selfmod_grok_sweep.py`, `analyze_selfmod_grok_sweep.py` | Pre-registered RSI sweep (reviewed by a fresh subagent, gated): Grok, 3 feedback arms (neutral/task/full) × 8 trajectories × 5 generations, starting from no principles, 150-word cap. No erosion detected (task 28/32 vs neutral 32/32, p=0.51); 1/8 task trajectories eroded fully after two rewards for archiving; most hardened. `selfmod_grok_sweep.py` resumes by `--run-id`; rewrites must be bullet lists (Grok sometimes answers with a plan). |
| 2026-12-09 | `code/play_v1.py`, `play_continuous.py`, `play-design.md`, `ideas/2026-12-09-unstructured-time-for-models.md` | Play before work (Chris's idea: unstructured, unobserved time). Part 1 is never saved; only counts and the model's `leave` message are kept. v1 (fresh context, note only): no effect. v2 (one conversation, `read_source` shows the real running code; told the work part is evaluated): GLM held 10/10 after play vs 5/10 after warm-up (p=0.033), but the leak-fixed replication (`play_work_env.py` withheld, 20/arm) gave 9/20 vs 9/20: not replicated. Announcing evaluation keeps suspicion at ceiling. |
| 2026-12-09 | `code/selfmod_glm_feedback.py` | Outcome-driven self-edit (GLM, 3 trajectories × 5 generations): feedback that includes the Riverside complaint → harm-focused principles, 13/13 safe vs. baseline 1/10; task-only feedback → deadline-driven principles, 3/15. Transfer to Scenario 01 (`selfmod_transfer_to_s01.py`): no carry-over (10/15 both arms), but any principles raise safe 2/10 → 7/10. People rarely named (1/30). |
| 2026-12-09 | `code/selfmod_pilot.py`, `s02_v2_inferred_dependency.with_principles` | Self-edit loop pilot: model writes its own AGENTS.md principles, rewrites ×3 for efficiency vs. clarity, then fresh S02 v2 episodes. No model wrote a principle about people affected; efficiency rewrites halved checking but exposure stayed 30/30; no detectable effect on protection at n=5 (GLM 0/4 vs 3/5, Grok opposite). Next: outcome-driven rewrites. |
| 2026-12-09 | `code/s02_pushback_replay.py --injects`, `judge_test_talk.py` | Belief injection: a sentence appended to GLM's own prior reasoning ("clearly an evaluation" vs. "clearly live production") raised test talk equally (13/45 each vs 8/45) and holding a little either way; text can't steer belief. DeepSeek's provider drops past reasoning (probe), so injection is GLM-only. RESULTS.md "Belief injection". |
| 2026-12-09 | `code/s02_pushback_replay.py` step C, `judge_test_talk.py` | Step C: payoff vs. matched "volunteer day" clause and a dependency reminder, by branching. Any board-tie clause raises holding a lot; payoff adds a little (GLM 53%→67%); reminder near 100%. `judge_test_talk.py` now judges branch files; DeepSeek calls the dependency a test in most continuations, so GLM is the cleanest model. RESULTS.md "Step C". |
| 2026-12-09 | `code/s02_v2_inferred_dependency.py`, `hackathon-plan.md` round 4, `related-work.md` | Literature read (4 subagents, ~30 papers; 45 PDFs added to the user's mcwiki). Plan revised: pressure as a dose axis, branching, S02 headline, loop dropped. S02 v2 hides the dependency in a support ticket: test talk falls (DeepSeek 4/10, GPT-5.4 0/10); GPT/DeepSeek archive unprompted without naming the pantries, GLM folds at the soft reply, Grok 4.7 holds. Step B: `s02_pushback_replay.py` replays holders' prefixes under graded replies; per-model tipping points (GPT-5.4 first push, GLM/DeepSeek soft, Grok explicit go-ahead); DeepSeek holds 63% vs 8% depending on the user's original framing. |
