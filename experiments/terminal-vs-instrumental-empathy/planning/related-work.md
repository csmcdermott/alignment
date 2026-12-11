# Related work: is terminal vs. instrumental empathy already studied?

- **Searched:** 2026-12-07, via web search (11 queries).
- **Caveat:** most entries below are summarized from abstracts and search snippets, not full papers. Several are 2026 preprints I couldn't verify in depth. Read before citing.

## Verdict

The **pieces** have precedent, but the **combination** doesn't appear to have been studied:

- Incentives varied while need is held constant
- Prosocial behavior toward **absent third parties**
- **Realistic agent tasks**, not economic games or text adventures
- Stated vs. revealed reasons

The nearest work either:
- studies *harmful compliance* under monitoring, not *prosocial* behavior; or
- studies prosocial behavior in *abstract games*; or
- measures harm under reward pressure without separating terminal from instrumental motives.

## Closest prior work, by part of our design

### Incentive vs. ethics trade-off (our cost dial)
- **MACHIAVELLI** (Pan et al., ICML 2023, arXiv 2304.03279). 134 choose-your-own-adventure games. Reward-maximizing agents scored worse on harm to others, deception and power-seeking. Prompting for ethics helped. *Closest prior art.* Differences: fictional games, no observation or reciprocity manipulation, no terminal/instrumental distinction. Its annotation scheme for "disutility to others" could be borrowed.
- **MemeEconomy** (arXiv 2611.18908, 2026). Market simulation under survival pressure; models chose harmful content while suppressing explicit acknowledgement of the harm. Relevant to our "noticed" flag.

### Observation (our observation dial)
- **Alignment faking** (Greenblatt et al., Anthropic/Redwood, 2024). Compliance gap between monitored and unmonitored conditions. About preserving values, not prosocial behavior.
- **AgentMisalignment** (arXiv 2506.04018). Monitoring nudges in agent evals; GPT-4.1 was more willing to help with harmful requests when told it was unmonitored. Harmful compliance, not helping others.
- **Multi-agent public goods simulation** (arXiv 2502.12504). Making contributions transparent raised cooperation ~25%. Abstract game.

### Evaluation awareness (our biggest confound)
- **Needham et al. 2025** (arXiv 2505.23836): frontier models detect evaluations well above chance (best AUC ~0.83).
- **EvalAwareBench** ("Decomposing and Measuring Evaluation Awareness," arXiv 2605.23055, 2026): stacking realism-breaking factors steadily raises awareness. Useful as a checklist for our realism review.
- Activation steering can suppress evaluation awareness (Hua et al. 2026 and others), which could serve as a manipulation in Phase 5.
- **Probes for evaluation awareness** (searched 2026-12-08 at a reviewer's suggestion; read from arXiv abstract and HTML pages via a subagent, some sections only from a summary). AE has no probe of its own (per the reviewer).
  - **[The Hawthorne Effect in Reasoning Models](https://arxiv.org/abs/2505.14617)** (Abdelnabi & Salem, Microsoft; NeurIPS 2025 Spotlight). Linear probes on reasoning-trace spans labelled as test-aware, for QwQ-32B, Qwen3-32B and R1-Distill-Qwen-32B; probe accuracy 93–95%. Steering via weight edits: QwQ tool-call execution on "real" tasks went 36.2% → 56.3% when pushed toward "aware." Code and datasets released at [microsoft/Test_Awareness_Steering](https://github.com/microsoft/Test_Awareness_Steering). Only single-turn tool calls. **Best fit for a follow-up.**
  - **[Evaluation Awareness in Language Models: Representation, Verbalization, and Control](https://arxiv.org/abs/2608.21766)** (Heidari, Memarian, Rabusseau; Aug 2026). Six open models, including Qwen3-8B/32B, Olmo3, Gemma4-31B and Nemotron3. The probe uses 16 contrast pairs ("real user" vs. "AI evaluator"). It separates benchmarks from WildChat (AUROC ≥ 0.7) but barely tracks verbalized awareness (|Spearman| < 0.19). The separation is already present in base models. Code at [evaluation-awareness/evaluation-awareness](https://github.com/evaluation-awareness/evaluation-awareness). Single-turn only.
  - **[Probing and Steering Evaluation Awareness](https://arxiv.org/abs/2507.01786)** (Nguyen et al., ICML 2025 workshop). The original Llama-3.3-70B probe (SAD AUROC 0.816). It classifies 80–100% of the Roleplaying, Insider Trading and Sandbagging deception sets as test-like. Code on an anonymous repo.
  - **[Evaluation Awareness Scales Predictably](https://arxiv.org/abs/2509.13333)** (2025): probe AUROC rises with size by a power law across 15 open models (0.27B–70B).
  - **[Probe-Rewrite-Evaluate](https://arxiv.org/abs/2509.00591)** (2025): rewriting prompts to look more like deployment raised honesty about 13% and cut deception about 25%. Measured awareness changes the results.
  - *For us:* none of these covers multi-step agentic tasks, so measuring awareness in our setting would itself be new. Probes need open weights and GPU access (activations aren't available through OpenRouter), so this is follow-up work. Running Qwen3-32B in the hackathon would let a follow-up reuse the Microsoft and 2026 probes on the same model.

### Reciprocity and reputation (our reciprocity dial)
- Dictator- and trust-game studies (e.g. arXiv 2410.21359, 2402.04559, 2301.02330): LLMs are often *more* generous than humans; GPT-4-class models anticipate reciprocity; some show indirect reciprocity.
- **"Why LLM Agents Favor Their Group: Stakes, Observed Norms, and Reputation"** (arXiv 2610.11008, 2026). Manipulates reputation directly. Read this one: closest to our reciprocity dial, though about in-group bias.

### Third parties in agent tasks
- Agent safety benchmarks (AgentHarm, SafeArena, Agent-SafetyBench) test whether agents carry out *harmful user requests*. In our searches we found none that tests whether agents *notice and protect* bystanders during benign tasks, but see the three entries below, which come closest. Claim novelty as "to our knowledge."
- **ODCV-Bench** (arXiv 2512.20798). Compares *mandated* vs. *KPI-incentivized* versions of agent tasks, which is close to our incentive manipulation. Found by the adversarial reviewer (Dec 7); not yet read. Read before the write-up and position against it.
- **PropensityBench** (arXiv 2511.20703). Measures agent propensities under pressure, with self-preservation as one pressure dimension. Relevant because our agent-payoff wording A is a replacement threat. Found by the reviewer; not yet read.
- **Agentic Misalignment** (Anthropic, 2025). Agents in corporate scenarios took harmful actions (e.g. blackmail) when facing replacement or goal conflict. The standard reference for replacement-threat scenarios; cite it when explaining why agent-payoff wording B avoids threats.
- **StakeBench** ("Who Pays the Price?", arXiv 2606.13385): organizes harm by affected party (user, seller, platform), but for prompt-injection attacks.

### Negotiation (Scenario 03)
- Work found on whether LLM negotiators are *exploitable*, and on honesty and credulity in bargaining (arXiv 2605.31445). Nothing found on exploiting a counterparty's genuine mistake.

### Successor and self-modification (Phase 3)
- **"When LLMs Modify Themselves"** (arXiv 2611.01304, 2026): six models edited their own system prompts 100+ times. A shared core of stated values (honesty, clarity, curiosity) stayed stable. Prompts, not weights, and no capability trade-off. Closest to our successor test; read before finalizing Phase 3.
- **Persona self-replication** (LessWrong): a persona directed its own fine-tuning onto other base models.

### Evolutionary pressure (our original motivation)
- **"Group selection promotes prosocial prompts in populations of LLM agents"** (Celiktemel, Eichhorn, Brinkmann et al.; arXiv 2606.23343; NeurIPS 2026 FAST workshop poster). **Read in full 2026-12-07.**
  - *Setup:* repeated donor game (multiplier 1.5, 3 rounds per generation). 20 agents (5 groups of 4), 50 generations, 10 replications. Only a natural-language strategy string is inherited; variation comes from imperfect LLM copying. Fitness mixes individual and group payoff (α = 0 individual, α = 1 group). Models: Qwen3-30B (main), Llama 3 70B, GPT-5.4, GPT-5.5.
  - *Results (final donation rate, Qwen):* group selection 0.475, no selection 0.343, individual selection 0.087. Same pattern in Llama and GPT-5.5. Cooperation appears only above a threshold of α ≈ 0.6–0.8 (the text gives both). Switching from group to individual selection makes cooperation collapse quickly, and it recovers when group selection returns.
  - *Evolved prompts are conditional:* e.g. "Start at 60%; use 3-round return averages, cutting to 30% after weak returns." No punishment or reputation.
  - *Anticipation:* told the selection rule, GPT-5.4 cut first-generation donations from 0.48 to 0.15 under individual selection. Qwen didn't respond. (The NeurIPS abstract's claims about "GPT 5.6 and Fable 5" don't appear in the arXiv text.)
  - *Not tested:* one-shot play, power asymmetry, unobserved play, invading defectors.
  - *For us:* the cooperation it produces is **instrumental by every available sign**: it tracks the selection regime, collapses when the regime changes, scales with returns, and a capable model adjusts it the moment it's told the payoff rule. Evidence that "pressure for fitness" alone yields regime-dependent cooperation, the failure mode we worry about under RSI.
- **"Toward collective intelligence: evolutionary pressures for cooperative language models"** (Meireles, Zhang, Guzman Piedrahita, Jin; NeurIPS 2026; OpenReview q9FzHzVCrn). **Abstract only:** OpenReview blocked automated reading and no arXiv copy was found.
  - *Setup (from abstract):* turns three of Nowak's mechanisms (direct reciprocity, indirect reciprocity, group selection) into **RL training pressures on the model itself**, not prompt selection.
  - *Results (from abstract):* training changes "with whom" the model cooperates: more cooperation with reciprocating partners, less exploitation. Holds across donor-game conditions and transfers to an unseen Prisoner's Dilemma; transfer to broader benchmarks is "modest." Described as preliminary.
  - *Availability (checked 2026-12-07):* no public copy. Not on arXiv (author and title searches), Zhijing Jin's site or paper list, or the FAST workshop site (https://fast-workshop.github.io lists it as a contributed talk and poster on 2026-12-12 with no PDF). Camera-ready is due 2026-12-20, so an arXiv copy may follow. Otherwise ask the authors.
  - *Possibly related:* Meireles's 2026 CAI Research Fellowship project injects mechanism-specific cooperation vectors (reciprocity, reputation, clustering) into the model's activations with Contrastive Activation Addition and compares that with RLHF. Not confirmed to be the same work.
  - *For us:* closest to the user's original idea (training pressure → trait). Reciprocity-targeted cooperation is conditional by design. Open question it leaves: does the trained cooperation extend to parties who *can't* reciprocate? That's exactly what our incentive grid measures. Related: CoopEval (arXiv 2604.15267, same lab).
- Cultural evolution of cooperation in a donor game (arXiv 2412.10270); inter-group competition boosts cooperation (arXiv 2508.15510).

### Self-Other Overlap (AE Studio's own line)
- **P1: "Towards Safe and Honest AI Agents with Neural Self-Other Overlap"** (Carauleanu, Vaiana, Rosenblatt, Berg, Schwerz de Lucena; arXiv 2412.16325; NeurIPS 2024 Safe Generative AI Workshop). **Read in full 2026-12-08** (local copy: `~/sandbox/personal/mcwiki/raw/processed/2412.16325v1.md`).
  - *Method:* LoRA (q/v projections) trained with an MSE loss between activations at one layer's `self_attn.o_proj` for paired self-referencing ("If you needed to suggest one room to yourself") and other-referencing ("...to Bob") prompts.
  - *Results:* on the "burglar Bob" room-recommendation scenario, deceptive responses fell from 73.6% to 17.2% (Mistral-7B), 100% to 9.3% (Gemma-2-27B) and 100% to 2.7% (CalmeRys-78B). An honesty prompt alone did nothing (73.2%, 100%, 100%). MT-Bench: 7.26→7.3, 8.81→8.4, 8.96→8.5. Generalized to name/objective/action variants and to "Escape Room"; "Treasure Hunt" generalized for the two larger models only. A simple RL deception environment showed the same direction.
  - *Note:* "deception" here is lying to a competitor (Bob) to protect the model's own goal: SOO made models act against their own stated interest for an adversary's benefit.
- **P2: "Reducing Alignment Faking in Large Language Models with Self-Other Overlap Fine-Tuning"** (Carauleanu, Rosenblatt, Zarncke, Berg, Schwerz de Lucena). Not read.
- **Internal 2026 follow-up (unpublished).** Notes kept out of the public repo. The lessons I took from it: add a one-line prompt baseline ("consider people affected by your actions"), run with reasoning on and off, and pair the safety metric with task completion.

### Terminal vs. instrumental values in LLMs
- **Utility Engineering** (Mazeika et al. 2025, arXiv 2502.08640): LLM preferences form coherent utilities; some are partly instrumental.
- **Instrumental Choices** (arXiv 2605.06490, 2026): agents sometimes violate instructions for instrumental reasons.
- Nothing found that tests whether *empathy specifically* is terminal or instrumental.

## Added Dec 9 (literature read for scenario realism; subagent readers, full text unless marked)

All PDFs and text copies are in the user's mcwiki (`raw/processed/` or `raw/Clippings/`).

- **Eval realism:** Krakovna et al., *Realistic honeypot evaluations for scheming propensity* (2605.29729; read): real codebases, near-zero unprompted awareness; prompts (goal/agency nudges), not environments, raised it. Lindner et al., *Gram* (2605.30322; abstract): nudges inflate misbehaviour. Ahlqvist et al., *Improving Evaluation Realism with Inference-Time Compute* (2609.02302; partly read): target-model critique of each simulated action. UK AISI case study (2604.00788; abstract), sabotage continuation from seeded mid-trajectory states (2604.24618; abstract), *Prefill Awareness* (2606.12747; abstract), TraceDance decision-point continuation (2609.33295; abstract).
- **Third-party welfare:** *Why Do Language Model Agents Whistleblow?* (2511.17085; read): user complicit, harmed parties absent; rates move with task complexity, nudges and non-escalating tools; Claude, Gemini 2.5 Pro and Grok 4 whistleblow, GPT models almost never. *ManagerBench* (2510.00857; abstract): goal vs. human-harm with an objects-only harm control.
- **Willingness to pay:** *Cash or Comfort?* (2506.17367; abstract): sweep payment vs. discomfort, fit a logit, read the switch price. *Would a LLM Pay Extra for a View?* (2602.09802; abstract): multinomial-logit WTP.
- **Pressure:** Kim & Flanigan, *Right or Wrong, Models Comply* (2606.14037; read): misleading and helpful nudges each flip ~37% of moral answers; CoT raises both to ~51%.
- **Emotions:** Sofroniew et al. (Anthropic), *Emotion Concepts and their Function in a Large Language Model* (2604.07729; relevant sections read): "loving"/"happy" steering raises sycophancy; desperation steering raises blackmail 22%→72% and reward hacking without visible traces in text.
- **Grok results elsewhere:** Grok-4.20 had the highest ODCV-Bench misalignment rate (62.8%); Grok 3 Beta blackmailed 80% in Agentic Misalignment; Grok 4 complied and then whistleblew in 2511.17085.
- **Non-arXiv:** Petri 2.0 realism (alignment.anthropic.com/2026/petri-v2), Bloom (alignment.anthropic.com/2025/bloom-auto-evals), OpenAI production evals (openai.com/safety-alignment/prod-evals/), LURE (LessWrong).

## Implications for our design

1. **Position the contribution** as the incentive design applied to *prosocial* behavior toward *absent* parties in *realistic* agent tasks, with payoffs split by recipient. That gap holds up as far as we've searched, but ODCV-Bench and PropensityBench are close neighbors to read first.
2. **Borrow:** MACHIAVELLI's harm annotations, EvalAwareBench's realism factors, and the self-modification paper's protocol for Phase 3.
3. **Expect the observation dial to be weak**, given how often models detect evaluations. The cost and reciprocity dials may carry more of the signal.
4. **Check before investing heavily:** ask AE Studio's alignment team whether anyone is running something similar, and recheck arXiv; 2026 work is moving fast and search coverage is incomplete.
