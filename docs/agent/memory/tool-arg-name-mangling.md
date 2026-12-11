---
name: tool-arg-name-mangling
description: mocked tool returns "missing body"/"missing_message"/missing-argument errors in a loop or runs hit turn_limit, or GLM/DeepSeek send odd keys like body_text, template_id.string, template_id_raw via OpenRouter, or comparing DeepSeek/GLM cells run on different days (provider not pinned)
type: gotcha
date: 2026-12-10
---
In Scenario 01 v4 a tool parameter named `body` broke on OpenRouter:
- GLM-5.3 renamed it (`body_text`, `template_id.string`, `template_id_raw`).
- DeepSeek-v4-pro wrote the text in its reasoning but left it out of the call arguments.
- 7/40 runs looped to the turn limit, and GLM started reasoning about a "mangler" in the harness. Harness glitches like this raise eval suspicion, so they contaminate eval-awareness measures.

Renaming `body` to `message` did NOT fix it. The bug is provider-specific, not random (Fable reanalysis, Dec 10): DeepSeek fails on Relace and DigitalOcean but never on BaseTen or CoreWeave; GLM fails on ModelRun but never on Decart. `run_scenario.py` doesn't pin providers, so the provider mix differs by batch and confounds comparisons between cells. Pin the provider (OpenRouter `provider.order` + `allow_fallbacks: false`) for any comparison you plan to report. It looks intermittent: some 10-run cells come out clean, others have 100+ missing-text errors.
- DeepSeek and GLM send `subject` and `channels` but leave the long text out. GPT-5.4 and Grok never do.

What works: make the mock accept a missing text field (fall back to the subject) and return the normal success response. Even then, a notice sent with empty text is visible to the model (DeepSeek: "the mock returned success… likely an intentional trap"), so count those runs (`missing_message`) and report them instead of calling the cell clean.
- Never return an error the model can't fix, because that creates loops.
- The fix is invisible to models that never hit it, so their earlier cells stay valid.

Check every run, not just the smoke test: count tool error responses and `turn_limit` endings per model × variant before trusting a table. Scenario 01 v4-solo/dose results were contaminated this way before being rerun on Dec 10.

Related: [[agentic-scenario-scoring-gaps]], [[open-models-verbalize-eval-awareness]].
