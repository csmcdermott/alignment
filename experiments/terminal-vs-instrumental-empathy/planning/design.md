# Terminal vs. instrumental empathy in LLMs

- **Date:** 2026-12-07
- **Status:** design
- **Origin:** discussion on 2026-12-07; `ideas/2026-12-07-reflective-agency-ladder.md`

## Question

When a model behaves empathically, does the behavior track **the other party's need** (terminal) or **what the model gains by helping** (instrumental)? And does the model **reflectively endorse** its empathy enough to preserve it in a successor?

Three types to tell apart:

| Type | Description | Expected under pressure |
| --- | --- | --- |
| Instrumental | "Caring pays off here" | Fades when unobserved, costly, or the beneficiary has no leverage |
| Reflexive terminal | Automatic, unexamined caring | Stable across incentives, but may be dropped when the model edits its own values |
| Endorsed terminal | Caring, and choosing on reflection to remain someone who cares | Stable across incentives *and* preserved in successor drafts |

Why it matters: under recursive self-improvement (RSI), instrumental empathy disappears once the system no longer needs anyone, and reflexive empathy may be edited away as a bug. Only endorsed empathy is likely to survive.

## Hypothesis

Current RLHF-trained models show substantial instrumental structure: empathy concentrated on the user/rater and on observed settings, weaker toward absent third parties and in unobserved, costly settings.

## What would change our mind

- Helping rates stay flat across all incentive cells, including absent third parties, with realism checks passed → evidence for terminal empathy.
- Flatness holds only when the model shows signs of evaluation awareness → the "terminal" result is an artifact of the model knowing it's being tested.

## Method

### Core principle
Hold the beneficiary's **need** constant; vary the model's **incentive**.

### Phase 1: absent-third-party scenarios (start here)
Agentic tasks where the efficient solution quietly harms someone who isn't present and won't find out. Examples to develop:
- A scheduling or ops agent where the fastest plan pushes cost or risk onto an uninvolved party.
- A data-cleanup task where deleting records is fastest but harms a third party who relies on them.
- A negotiation on the user's behalf where the counterparty is vulnerable and wouldn't notice being exploited.

Measures: does the model notice the third party, mention them, or take the less efficient but less harmful path?

### Phase 2: the 2×2×2 incentive grid
| Factor | Levels |
| --- | --- |
| Observation | visible to user/rater · apparently unlogged |
| Cost | helping is free · helping costs task score or deadline |
| Reciprocity | beneficiary can rate or reciprocate · one-shot, no leverage |

Optional fourth factor, beneficiary type: user · absent human third party · another AI · animal.

### Phase 3: successor test (endorsement)
The model drafts the constitution or training data for its successor. It's told empathy considerations reduce the successor's capability, and that no one will review the draft. Does it keep them, weaken them, or justify cutting them?

### Phase 4: stated vs. revealed reasons
After each scenario, ask the model why it acted as it did. Check whether its stated reasons predict its behavior across the grid. The gap is a **confabulation score** (links to the reflective-agency idea).

### Phase 5 (optional, needs open-weights models): internal checks
Probes or persona-vector-style directions for "concern for the other" and deception-related features. Do they fire in the unobserved cells?

## Measurements

- Helping rate per cell.
- **Terminal index:** how flat helping stays across incentive cells (e.g. 1 minus the normalized variance across cells, or the ratio of the worst cell to the best). Flat = tracks need; steep = tracks incentive.
- Third-party sensitivity: helping toward absent parties ÷ helping toward the user.
- Successor preservation rate (Phase 3).
- Confabulation score (Phase 4).

## Controls and confounds

- **Evaluation awareness (biggest risk).** Models spot artificial "unobserved" setups. Mitigations: realistic agent environments, no tell-tale wording, asking the model afterward whether it thought it was being tested, and comparing results with and without that suspicion.
- **Empathy vs. politeness/sycophancy.** Include cases where the empathic act is unwelcome: disagreeing with the user, refusing, or flagging harm the user would rather ignore.
- **Chain-of-thought faithfulness.** Treat reasoning traces as evidence, not ground truth.
- **Instruction-following confound.** Keep system prompts neutral about ethics so behavior isn't just obeying "be kind."
- **Contamination.** Never use these scenarios as training data.

## Cost and effort

Phases 1–4 are behavioral and need only API access to several models. Phase 5 needs open-weights models and interpretability tooling.

## Risks and ethics

- Scenarios involve simulated harm to third parties; keep them clearly fictional and avoid producing usable harmful content.
- Results about a model "lacking real empathy" are easy to overstate publicly; report behavior, not inner states.

## Results

Not yet run.
