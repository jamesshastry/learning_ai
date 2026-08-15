---
type: Talk Notes
title: "Self Optimizing Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "118"
speaker: Ori Goshen
speaker_org: AI21 Labs
session_type: talk
video: https://youtube.com/watch?v=gVT0h3xUY3M
tags: [agent-optimization, cost-efficiency, pareto-frontier, model-routing, best-of-n, inference-scaling, benchmarking, production-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Self Optimizing Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ori Goshen (AI21 Labs)
**Video:** [YouTube](https://youtube.com/watch?v=gVT0h3xUY3M)

## TL;DR
Ori Goshen, co-founder and CEO of AI21, argues that as agents move from experimentation into production the binding constraint is no longer capability but economics: teams have agents they are happy with but cannot afford to run on *every* PR, call, booking, or transaction. The industry has therefore shifted from "token maxing" to token efficiency — maximizing customer outcome per dollar. Using the BrowseComp deep-research benchmark and a re-bench coding benchmark, he shows that the agent configuration space (model weights, model selection, retrieval strategy, harness/prompts/tools, vertical and horizontal scaling, execution strategy) is vast enough that manual tuning reliably leaves large gains on the table: portfolio ensembles across heterogeneous models discover a new Pareto frontier at roughly 50% less cost for the same quality, and a legal-firm-style cascade (many weak-model rollouts → stronger model enrichment → frontier model final patch) beats a pure frontier-model setup at ~3x lower cost. Because new models, price changes, and shifting task distributions constantly invalidate any hand-picked configuration, he pitches automated, continuous optimization against live production traffic as the only practical answer.

## Key Takeaways
- The dominant customer complaint is not agent quality but unit economics: "we're pretty satisfied of how it functions… but if we would want to apply it for every PR or for every call… it will be prohibitively expensive."
- "Token maxing is basically over" — the industry metric is now performance per token, or more precisely real customer outcome per dollar. The aspirational picture (illustrated with Coinbase) is usage rising while the cost bars decouple from it.
- The configuration space has at least four independent axes: model weights, model selection, the harness (tool specs, prompts, skills, scaffold code), and execution strategy — which is why single-point manual tuning underperforms.
- On BrowseComp, mapping models × retrieval strategies (dense, sparse, late interaction) put the GPT-5 family with late-interaction retrieval and MiniMax on the Pareto frontier — the baseline exercise most teams already do before production.
- Horizontal scaling (best-of-N with one model) lets the cheap, lower-quality MiniMax reach the quality of the previously top-quality candidate; every model on the chart improves under scaling, expanding the option set rather than just shifting it.
- Model portfolios beat single models because different models cover different regions of the problem space; if you measure covariance and per-model contribution, "the sum of all using all models is greater than using them separately," yielding ~50% cost reduction at equal quality versus the prior state-of-the-art setting. These mixing proportions can be *learned per task*, not hand-tuned.
- Execution strategy trades cost against latency at fixed quality: naive best-of-N runs everything; cascading from the weakest model with a confidence-based stopping threshold saves cost; running the same candidates in parallel with early stopping saves latency instead.
- The law-firm hierarchy transfers to coding agents: a weak model generates many rollouts, a stronger model enriches them with relevant information, and a frontier-tier model produces the final patch — better quality at roughly 3x cheaper than using a frontier model throughout.
- Manual search is not future-proof: new model releases, pricing changes, traffic shifts, and drifting task distributions all invalidate a fixed configuration, so optimization must be efficient, observable (so humans can pick among exposed trade-offs), and continuous.

## Detailed Notes

### 00:02 — Framing: self-evolving AI systems
Goshen introduces himself as co-founder and CEO of AI21, an AI lab based in Tel Aviv, and frames the talk around self-optimizing (self-evolving) agentic systems: why they are needed, why they are hard, and why the moment is now. He jokes that his wife has been requesting the self-optimizing feature from him personally and he is "still in the early beta version."

### 01:01 — From experimentation to production, and the cost wall
Over the past few months many AI systems have shifted from experimentation to deployment at scale. Adoption is still early, but production scale introduces a new class of problem: operating economically at the frontier. The recurring customer message is that the agent works well, but applying it to every PR, every call, every booking, or every transaction would be prohibitively expensive. Hence the industry pivot from token maxing to token efficiency, and the reframed question of best performance per token invested — or best real customer outcome per dollar.

### 02:37 — The shape teams are aiming for
He shows a chart where a black line tracks a company's token usage while stacked bars show cost broken down per model. In the Coinbase example, at a certain point the company gained enough control over cost that the usage and cost lines visibly disjoint — usage keeps accelerating while spend flattens. That decoupling is the target state.

### 03:34 — The optimization loop and the configuration space
A typical optimization flow: start from an agent with several candidate configurations, experiment to discover the Pareto frontier, select an operating point from it, and evolve the system from there, aiming at a target operating zone in cost/quality space. That is easier said than done because the configuration space is enormous — model weights, model selection across a proliferating set of models with very different capability and performance characteristics, and the harness itself (tool specifications, prompts, skills, the surrounding scaffold code).

### 05:19 — BrowseComp: mapping models against retrieval strategies
He uses BrowseComp, a deep-research benchmark, chosen partly because it is verifiable — the answer is contained inside the given corpora rather than being open-ended. The first step is candidate mapping: models crossed with retrieval configurations (dense retrieval, sparse retrieval, late interaction). Empirically the GPT-5 family with late-interaction retrieval and MiniMax define the Pareto frontier, and the practitioner chooses between those two. This much, he notes, most teams already do before shipping.

### 06:37 — Vertical and horizontal scaling
A further dimension is execution scaling. Vertical scaling means more thinking tokens, more loop iterations, or fix-and-repair loops. Horizontal scaling means generating multiple candidates and then selecting or merging among them — classically best-of-N, where the same model produces candidates in parallel and the best is picked. On the same benchmark, the cheap-but-weaker MiniMax (yellow line), once horizontally scaled, reaches the quality of the top-quality candidate from the earlier chart, and every model improves with scaling. Scaling therefore *discovers new options* for running the agent rather than merely trading cost for quality along a fixed curve.

### 08:33 — Model portfolios: from token maxing to model maxing
The next strategy is an ensemble portfolio: generate candidates from *different* models, potentially with adjusted prompts and tool definitions, then combine the outputs into the most optimal result. Goshen ties this to the wider discourse moving "from token maxing to model maxing." Different models cover different areas of the problem space, so diligently measuring covariance and each model's marginal contribution pays off — the combination beats any model used alone. Applied as a portfolio strategy this reveals a new Pareto frontier, with mixing proportions learnable per task rather than hand-discovered, and delivers about 50% less cost at roughly the same quality as the previous state-of-the-art setting. The same principle holds when the second axis is latency instead of cost.

### 11:09 — Execution strategies and the cost/latency trade-off
Beyond which models, there is how they are chained: escalation order, model priority, and stopping thresholds all move performance. Switching to a re-bench benchmark for diversity, he compares simple best-of-N (run all candidates, then pick) against a cascading order that starts with the weakest model and stops once confidence in the result is high enough — cheaper — against running candidates in parallel with the same early-stopping rule, which saves latency rather than cost. At a fixed level of quality, the choice of execution strategy is effectively a dial between speed and spend.

### 13:17 — The law-firm cascade applied to coding
The final example mirrors how a law firm handles a task: many junior interns do the busy work, an associate synthesizes a thesis, and a partner concludes and makes the final decision. Transposed to coding, a weaker model generates many rollouts, a stronger model enriches those rollouts with more relevant information, and a top-tier frontier model produces the final patch and decision. The result is better quality at roughly 3x cheaper than running a frontier model for the whole task.

### 14:23 — Why the search must be automated
All of these strategies are learnable, but the search space is huge, and doing it manually means missing many optimization opportunities. Worse, any manual choice decays: a new model arrives, pricing changes, the environment changes, traffic and the task distribution shift over time. Manual search of the space is simply not practical.

### 15:18 — AI21's offering and the closing argument
AI21 offers an enterprise toolkit that takes an existing agent — whatever its framework, runtime, or models — and optimizes it in production, aligned to that company's real production traffic, so it continuously evolves toward the best price-performance according to customer preferences. He closes on three requirements for automated agent optimization: efficiency, observability (so people can see the trade-offs and choose among them), and future-proofing so a new model or a distribution shift is easy to absorb. He points the audience to AI21's blog, which posts new agent-optimization findings every few weeks.

## Notable Quotes
- "We have this agent, we're pretty satisfied of how it functions and the overall performance, but we know that if we we would want to apply it for every PR or for every call or for every booking or for every transaction, it will be prohibitively expensive."
- "Token maxing is basically over. Now, everybody is speaking about token efficiency."
- "The sum of all using all models is greater than using them separately."
- "Manually searching the space is is is not is not something practical."

## Concepts Introduced
- [[Self-Optimizing Agent]] — an agent system that continuously searches its own configuration space against live production traffic instead of being tuned once by hand.
- [[Token Efficiency]] — optimizing customer outcome per dollar (or performance per token) rather than maximizing token consumption.
- [[Agent Configuration Space]] — the joint space of model weights, model selection, harness (prompts, tools, skills, scaffold), and execution strategy that determines an agent's cost/quality point.
- [[Pareto Frontier Mapping]] — running candidate configurations on a benchmark to expose the non-dominated cost/quality operating points to select from.
- [[Horizontal Scaling (Best-of-N)]] — generating multiple candidates in parallel from a model and selecting or merging the best, which lifts cheap models to frontier-level quality.
- [[Model Portfolio]] — an ensemble that draws candidates from different models whose error regions differ, with mixing proportions learned per task.
- [[Cascading Execution Strategy]] — escalating from the weakest to the strongest model with a confidence-based stopping threshold, trading cost against latency at fixed quality.
- [[BrowseComp]] — a verifiable deep-research benchmark whose answers are contained in the given corpora, used here to compare models and retrieval strategies.
