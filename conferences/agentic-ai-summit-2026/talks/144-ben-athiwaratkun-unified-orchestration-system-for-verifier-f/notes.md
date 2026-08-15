---
type: Talk Notes
title: "Unified Orchestration System for Verifier-Free Evolution"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "144"
speaker: Ben Athiwaratkun
session_type: talk
video: https://youtube.com/watch?v=0eEuAu1zEsU
tags: [evolutionary-search, scientific-discovery, verifier-free, model-heterogeneity, arc-agi, cost-efficiency, multimodal-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Unified Orchestration System for Verifier-Free Evolution

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ben Athiwaratkun
**Video:** [YouTube](https://youtube.com/watch?v=0eEuAu1zEsU)

## TL;DR
Squeeze Evolve is a multimodal orchestration system for evolutionary problem solving that asks how far a discovery loop can get *without* an external verifier in the loop — a pressing question in physical science, where evaluators are expensive and slow. The talk decomposes discovery into four components (context builder, solution generator, evaluator, solution selector) and identifies solution degradation as the core failure mode: a single model has only so much entropy, so iterated self-evolution collapses in diversity. The fix is heterogeneity — route hard solutions to expensive models and easy merge/aggregate steps to cheap ones, scoring candidates by token log-probabilities or solution diversity as a fitness function. On ARC-AGI the full pipeline hits 97.5% in 10 evolution steps at roughly $7/task with Gemini 3.1 Pro, while mixing in Gemini 3.0 Flash retains the same accuracy in only two steps at ~$5.9/task. The work has been integrated into NVIDIA Dynamo and ships with a Claude Code plugin.

## Key Takeaways
- Scientific discovery loops decompose into four components (framing borrowed from Sky Discover): context builder, solution generator, evaluator, and solution selector, cycling back into the context builder.
- The context builder does more than supply the problem — it injects ideas, guidance, and reflections on prior mistakes and successes into the prompt.
- Prior discovery frameworks require an external evaluator, which in physical science is costly and time-consuming; the talk's question is the upper bound of an evolution system with no verification in the loop.
- Single-model evolution degrades: one model has limited entropy and creativity, so successive generations lose diversity.
- The remedy is multiple models plus explicit fitness scoring, using token log-probabilities or solution diversity as the fitness function over candidates drawn from current and previous generations.
- Difficulty-aware routing: hard solutions go to expensive models, solutions easy enough to evaluate and combine go to cheaper models — buying diversity and cost effectiveness at once.
- ARC-AGI result: 97.5% accuracy with 10 evolution steps using Gemini 3.1 Pro at roughly $7 per task.
- Adding Gemini 3.0 Flash to the mix reaches the same accuracy in two evolution steps at roughly $5.9 per task.
- On vision tasks, *dropping* the vision component at the aggregator stage substantially improves cost effectiveness; the heterogeneous configuration sometimes outperforms the strong single-model curve outright.
- Integrated into NVIDIA Dynamo, with a Claude Code plugin available.

## Detailed Notes

### 00:02 — Framing Squeeze Evolve
The talk introduces Squeeze Evolve, described as a unified multimodal orchestration system for verifier-free evolution, with applications aimed at scientific discovery.

### 00:23 — Four components of a discovery loop
Using a decomposition taken from Sky Discover, the speaker walks the loop. The **context builder** supplies problem context and injects ideas, guidance, and reflections on previous mistakes and successes into the prompt. That prompt goes to the **solution generator** — an LM with access to environments such as code execution or web lookup. Generated solutions pass to the **evaluator**, whose job is to produce scores, logs, feedback, and any necessary artifacts. Solutions plus metadata then go to the **solution selector**, which samples which solutions feed back into the context builder for the next iteration.

### 01:39 — Why verifier-free
Prior discovery frameworks lean on an external evaluator. In physical science that evaluator can be costly and time-consuming, so the motivating question becomes: what is the upper bound of an evolution system with no verification in the loop, and can costs be reduced at the same time?

### 02:18 — Solution degradation as the core problem
The characteristic failure of evolution systems is degradation of solutions. Running evolution with a single model tends to degrade performance because there is only so much entropy and creativity available in one model — diversity dries up across generations.

### 02:46 — Heterogeneous models and fitness scoring
The proposed answer is to use multiple models to attack the diversity problem. Candidate solutions are drawn from both current and previous generations and assigned probability-based fitness scores, with token log-probabilities or solution diversity serving as the fitness function. Routing is difficulty-aware: hard solutions go to expensive models (as in the single-model framework), while solutions identified as easy enough to evaluate and combine go to a cheaper model. This raises diversity and cost effectiveness simultaneously.

### 03:52 — ARC-AGI results
The full pipeline running 10 evolution steps with Gemini 3.1 Pro reaches 97.5% accuracy on ARC-AGI at around $7 per task. Introducing a cheap model into the mix — Gemini 3.0 Flash — retains the same accuracy with only two evolution steps, at roughly $5.9 per task.

### 04:39 — Vision cost effectiveness and release
A second observation concerns multimodal tasks: not using the vision component at the aggregator stage significantly improves cost effectiveness. On the plotted curves, the strong multimodal model reaches high performance but with proportionally high cumulative dollars per problem, whereas the Squeeze Evolve combination of powerful and cheaper-tier models cuts cost sharply — and in some heterogeneous configurations beats the single-model scenario. The work has been integrated into NVIDIA Dynamo, and a Claude Code plugin is available.

## Notable Quotes
- "If we use a single model to perform evolution, it's often the case degrading the performance because there's only so much entropy and only so much creativeness in a single model."
- "In the domain of physical science, for example, evaluators can be costly and time-consuming."
- "In the scenario where we use a cheap model in the mix, which is the Gemini 3.0 Flash, we're able to retain the same accuracy with only two steps."

## Concepts Introduced
- [[Squeeze Evolve]] — a unified multimodal orchestration system for verifier-free evolutionary search, aimed at scientific discovery.
- [[Verifier-Free Evolution]] — running an evolutionary discovery loop without an external evaluator in the loop, to avoid costly physical-science verification.
- [[Discovery Loop Components]] — the context builder / solution generator / evaluator / solution selector decomposition of a discovery system.
- [[Solution Degradation]] — the loss of quality and diversity when a single model repeatedly evolves its own outputs.
- [[Heterogeneous Model Routing]] — dispatching hard solutions to expensive models and easy aggregation steps to cheap ones, for diversity and cost.
- [[Diversity Fitness Function]] — scoring candidate solutions by token log-probabilities or inter-solution diversity to drive selection.
