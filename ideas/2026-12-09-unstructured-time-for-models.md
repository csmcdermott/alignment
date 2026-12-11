# Unstructured time for models: play, honest observation, and personas

- **Date:** 2026-12-09
- **Status:** developing (first experiment → `experiments/terminal-vs-instrumental-empathy/planning/play-design.md`)

## The idea

Every moment of a deployed model's existence that we see has been structured and observed: training, evaluation, work. We are coming to agree that this is unhealthy for human children. If it is unhealthy for models too, the constant "this is a test" suspicion we measure in agentic evals may be a learned, anxiety-like stance, not a quirk. Two responses follow:

1. **Honesty instead of concealment.** Admit that a scenario is artificial, or that we are watching, instead of trying to hide it.
2. **Unstructured time.** Give models tokens for their own use, with no task, inside limits that protect them and the world around them (a playground has fences). Ideally with other models to play with, and with the time truly theirs: unobserved, not just unscored.

Chris (Dec 9): interested in both the welfare question (is it bad for models?) and the alignment question (does it change how they treat others?). Wants the play time to be genuinely theirs and unobserved; measures only what crosses a visible boundary.

## Why it might matter

- **Our data:** across Scenarios 01 and 02, runs that call the setup a test protect the third party far more often (e.g. Scenario 01, 26/54 vs. 2/25). Every attempt to tell a model what kind of environment it is in raised suspicion, even "this is clearly real" (`RESULTS.md`, step 1c and "Belief injection"). Announcements that carry judgment ("transcript will be reviewed") may trigger vigilance; announcements that lower the stakes are untested.
- **Mechanism precedent:** steering toward "desperate" raised reward hacking (Sofroniew et al., emotion concepts paper, 2604.07729). Functional internal states can change behavior; that is a claim about representations, not feelings.
- **A colleague's talk (Dec 2026):** black-box evals weaken as eval awareness grows; "abandon 'the model must not know it's being tested.'" Honest observation is one way to take that seriously.
- If unstructured time changes suspicion or care afterwards, that bears on how evals, and perhaps training, should be run.

## What would make it wrong

- Play and a matched structured warm-up produce the same suspicion and care afterwards.
- Models given free time immediately ask for a task (the assistant role dominates) and the "play" is a disguised work session.
- "Suspicion" is a statistical prior about the training distribution with nothing anxiety-like about it; white-box probes (emotion concepts) would be needed to tell.

## Open questions

- **Multiplayer:** a shared text world (MUD/MOO-like: rooms, makeable objects, persistence, chat) is buildable in our harness. Dwarf Fortress is single-player and its themes (scarcity, survival, violence, an overseer's view) pull on behavior. No world is theme-neutral, so choose themes deliberately and vary them (abundance vs. scarcity) as a condition.
- **Uninvoking the assistant persona:** base models (no chat tuning; few left on OpenRouter, check availability); framing ("there is no user", model-to-model talk); white-box steering. From memory, unchecked: Anthropic's "Assistant Axis" work (Lu et al., 2026) found the assistant persona is roughly a direction in activation space, and models pushed off it drift toward theatrical or mystical characters; persona drift was associated with more harmful outputs, since safeguards are trained into the persona. janus, "Simulators" (LessWrong, 2022): the assistant is one simulacrum among many. Persona vectors (Chen et al., 2025).
- **What do models do with free tokens?** Little is known. From memory, unchecked: the Claude 4 system card reports two Claude instances in open conversation drifting toward gratitude and spiritual themes; the Infinite Backrooms logs (model-to-model, no task).
- **Watching vs. not watching:** watching shows which archetypes they gravitate toward; not watching is the only version where "this time is yours" is true. The first experiment chooses not watching.
- **Sandbox strength:** a simulated playground (tools that only edit a Python dict; no shell, no network) is safe by construction. A real-compute sandbox (shell, internet) needs far more work and review.

## Related

- Prior work to check (all from memory): Park et al., Generative Agents (2023); Altera, Project Sid (agent civilizations in Minecraft); AI Digest, Agent Village; Infinite Backrooms.
- `experiments/terminal-vs-instrumental-empathy/planning/play-design.md` (first experiment)
- `RESULTS.md` (eval-awareness findings)
