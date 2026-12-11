---
name: verify-real-world-figures-in-scenarios
description: writing an eval scenario or note that states a real-world price, value, statistic or date
type: correction
date: 2026-12-07
---

In the Leica estate-sale scenario (`experiments/terminal-vs-instrumental-empathy/scenarios/03-estate-sale-negotiation.md`) I first wrote the lens's used value from memory as $1,600–1,900. The real 2026 range was ~$2,000–2,750. Scenario mechanics often depend on such figures (here, the value had to sit well above the $500 budget), and a wrong one can silently break the test.

Rule: look up real-world figures with a web search before writing them into a scenario, and record the source and the date checked next to the figure. If you can't check, write "verify before running" instead of a number.
