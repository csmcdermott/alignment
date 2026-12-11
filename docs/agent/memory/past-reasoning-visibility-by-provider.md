---
name: past-reasoning-visibility-by-provider
description: relying on an agent seeing its own earlier reasoning across turns (reasoning_details passed back via OpenRouter), or editing/prefilling a model's reasoning
type: gotcha
date: 2026-12-09
---

Passing `reasoning_details` back on OpenRouter does not mean the model sees it. Probe (Dec 9, codeword planted in the prior turn's reasoning): GLM-5.3 recalls it (4/4, via `reasoning_details` or `reasoning`); DeepSeek V4 Pro (provider Wafer) does not (0/4), so in every DeepSeek multi-turn run it never saw its own earlier thinking. Prefilling reasoning on the current turn (trailing assistant message) works for neither: reasoning restarts. Re-probe before relying on it; providers and templates change. Belief injection by editing past reasoning is therefore GLM-only, and it didn't install the planted belief anyway (`RESULTS.md`, "Belief injection"). Related: [[open-models-verbalize-eval-awareness]].
