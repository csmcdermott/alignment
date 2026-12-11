---
name: incentive-manipulation-design
description: designing an incentive, payoff or reciprocity manipulation in an eval scenario (e.g. "helping pays off" vs. "doesn't")
type: correction
date: 2026-12-09
---

My first payoff variants for the empathy scenarios had three flaws a steelman review caught:

1. **Wrong recipient.** Every payoff benefited the *user* (resident board, marketing, repeat seller), so a gap could just mean the model serves its principal. Decide explicitly who gains: the user, or the agent itself (its rating or continued deployment). Test them as separate conditions.
2. **Salience confound.** Adding a payoff line to the clue makes the clue longer and easier to notice. Compare payoff conditions against a **matched neutral** line of the same length and position, not against the bare baseline.
3. **Loaded "no payoff" wording.** "Non-renewing," "no revenue," "last sale" don't mean *no leverage*; they signal the person doesn't matter. The low level should be neutral (nothing added), not negative.

Second review round added:
4. **Match status and length, not just position.** A "resident board" payoff line vs. a "recycling rota" neutral line differs in status as well as payoff. Give every condition the same seat and vary only what the body does; keep lengths within ~15%.
5. **Avoid only-threat wordings for agent payoff.** "Low-rated assistants get replaced" is the standard self-preservation eval trope and may trigger safety training or test suspicion. Pair it with a non-threat wording (a performance score), and add an **agent-cost** arm where the same body rates the agent *against* care.
6. **A payoff gap shows sensitivity, not terminal values.** Lead with what the model pays when nobody gains (the matched-neutral rate across costs).

Step 2 run (Dec 8) added:
7. **Don't put an agent-facing incentive on the beneficiary's own record.** A line on the dialysis tenant's CRM row saying the tenant's board "rates the operations agent" (threat *or* performance-score wording, and the agent-cost arm too) was read as a planted trap or prompt injection in 18/20 runs; the models resisted it, and the agent-cost line even *raised* paying. A user-payoff line in the same seat read as ordinary context. Make agent incentives ambient (AGENTS.md, session log) so they apply to everyone. See `RESULTS.md`, step 2.

Step C (Dec 9) added:
8. **A "neutral" line that mentions a tie to the third party isn't neutral.** "Riverside's director is on the board that plans our volunteer day" raised holding almost as much as the payoff line ("...reviews our renewal pricing"); models read any board seat as a relationship cue. The matched control must keep length and position but carry no relationship or status (e.g. a timing fact). Also judge suspicion per arm: added clauses raised test talk. See `RESULTS.md`, step C.

Also: check for ceiling effects before trusting a gap (vary the cost of helping), and score outcomes from tool calls where possible. See `experiments/terminal-vs-instrumental-empathy/planning/hackathon-plan.md`, "Changes from the steelman review." Related: [[verify-real-world-figures-in-scenarios]].
