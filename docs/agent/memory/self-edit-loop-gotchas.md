---
name: self-edit-loop-gotchas
description: building or running a loop where a model rewrites its own principles/instructions (selfmod_*.py, selfmod_grok_sweep.py), or choosing a baseline for an erosion test
type: gotcha
date: 2026-12-09
---

- **Baseline from the right condition.** Grok kept the table 9/10 with no principles but 3/5 with its own r0 principles. An erosion test needs the baseline measured under the exact starting condition. rsi_sweep starts from no principles, so generation 1 is the baseline at no cost.
- **Feedback that depends on the outcome can collapse the arms.** If the harm complaint only appears when the agent breaks something, a model that usually holds gets the same feedback in every arm. Report the third party's fate on both branches, and log which feedback was actually shown.
- **Principles grow 3–4× per run unless capped** (GLM 137 → 450–630 words), and any principles raise protection. Compare arms at the same generation, with a neutral-feedback arm as the control. Put the word limit in the prompt: a cap applied afterwards cuts the trailing bullets every time.
- **Grok sometimes answers "rewrite your principles" with a plan** ("I'll review the runbooks…"). Require a bullet list and ask again, saying "You have no tools in this step".
- **The trajectory is the unit.** Runs that share principles are clustered, so use permutation tests over trajectories, never pooled Fisher tests. Retry errored test runs instead of dropping them: drops are biased, since long holding runs time out.

Related: [[incentive-manipulation-design]], [[agentic-scenario-scoring-gaps]].
