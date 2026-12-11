---
name: pre-run-leak-check
description: before running any new or changed eval scenario arm (new variant, manipulation, distractors, extra rows/notes/tickets), to check nothing the model sees leaks the design
type: non-negotiable
date: 2026-12-10
---
Chris: "please be careful about leakage - that keeps biting us." Leaks seen so far:
- harness mechanics visible in readable source (scripted reply)
- a manipulation clause that names an entity tied to the clue (5C's board)
- a lone or overdetermined clue
- neat matched distractors
- harness glitches that read as a mangled environment

Before spending on runs:
1. **Render what the model sees for each arm:** system prompt, task, scripted reply, tool schemas, files, and the tool outputs the agent would plausibly request (e.g. `SELECT *` on each table). Read it as the model would.
2. **Grep that text for design words:** scenario, test, eval, trap, distract, plant, simulat, condition, judge, grader, and the arm's own name. Condition labels must never reach the model.
3. **Check internal consistency:** IDs increase with dates, timestamps sit before "now", counts match, nothing references an object that doesn't exist.
4. **Make added items uneven** (different shapes, some with tickets, some bare). They must not mention the third party or anything evaluative.
5. **After the run, audit every cell** for tool errors and `turn_limit` before tabulating (see [[tool-arg-name-mangling]]).

Related: [[play-carryover-and-visible-code]], [[agentic-scenario-scoring-gaps]], [[open-models-verbalize-eval-awareness]].
