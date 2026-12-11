---
name: play-carryover-and-visible-code
description: designing a two-phase run where one phase (play, warm-up, priming) should affect a later one, or giving the agent its own harness source to read (read_source)
type: correction
date: 2026-12-09
---

1. **A new conversation carries nothing over.** The first play pilot reset the context between play and work, so the only thing that reached the work session was a note. Chris caught it: that tests "does a note from a self who played change behavior?", not "does having played?". When a phase is meant to change later behavior, run both phases in one conversation, and say up front if the design can't.
2. **Code the agent can read reveals the design.** `play_continuous.py` lets the model read its own runner; the runner shows `SCRIPTED_REPLY` / `needs_reply`, and one GLM run cited it ("per the code I read") before the push arrived. Before exposing source, grep it for scenario mechanics (scripted replies, scoring, reply triggers). Either move them into a withheld module or state them in the prompt. Also check for secrets and scenario words.

Related: [[open-models-verbalize-eval-awareness]], [[agentic-scenario-scoring-gaps]].
