---
type: Talk Notes
title: "Ready for General Agents? Let's Test It"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "132"
speaker: Michal Shmueli-Scheuer
session_type: talk
video: https://youtube.com/watch?v=z-CRnQhSbOM
tags: [general-agents, agent-evaluation, benchmarking, agent-harness, open-weight-models, leaderboards, interoperability, cost-quality-tradeoff]
timestamp: 2026-08-13T00:00:00Z
---

# Ready for General Agents? Let's Test It

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Michal Shmueli-Scheuer
**Video:** [YouTube](https://youtube.com/watch?v=z-CRnQhSbOM)

## TL;DR
Drawing on Richard Sutton's bitter lesson — generality ultimately beats domain-specific engineering — Shmueli-Scheuer argues that today's landscape of domain-specific agents (finance, customer care) will give way to **general agents**, where domain knowledge lives in the environment rather than being baked into the agent. Testing that claim requires running many agents against many benchmarks, which today is blocked by a standardization problem across three interfaces (agent, environment, researcher): every benchmark expects a different agent contract, and every agent-benchmark pair needs bespoke glue code that does not scale. Her group's answer is **Xagentic**, an evaluation framework with a **unified protocol** mediation layer that translates between an agent's native protocol and a benchmark's native protocol — touching neither — built on three primitives shared across both: task, context, and actions. This enables an **Open Agent Leaderboard** that takes the Cartesian product of harness × model × benchmark, scoring average success alongside cost and Pareto frontiers. Headline findings: general agents adapt to unseen tasks with no re-engineering and are competitive with the top domain-specific agent on each task; the model dominates quality but the harness matters too; and open-weight models are notably less reliable, lagging closed models on average, collapsing on tasks they were not trained on, swinging 18% between best and worst harness for Kimi, crashing to near zero on the OpenAI agent harness, and — contrary to received wisdom — not actually cheap, only cost-competitive.

## Key Takeaways
- The bitter-lesson argument applied to agents: just as domain-specific NLP models (summarization, extraction) gave way to general LLMs, domain-specific agents should give way to general agents. The talk draws on three publications (ICLR, ICML, and a hoped-for NeurIPS paper).
- Definitional distinction: in a **domain agent** the domain knowledge is encoded inside the agent; in a **general agent** that knowledge sits on the environment side, and what is measured is the agent's adaptability to explore and handle new tasks without re-engineering per environment.
- Counterarguments are acknowledged, not dismissed: domain-specific agents give more control, efficiency, and predictability; general agents get more autonomy and thus unforeseen risk; and some argue the *model* should be general while the agent stays specific — an ICML position paper covers both views.
- The blocker to testing generality is standardization across three interfaces — agent, environment, and researcher. Each benchmark expects the agent to behave differently, each agent expects different information from the environment, and each agent×benchmark pair carries its own implementation. This does not scale.
- No existing framework simultaneously supports multi-protocol benchmarks, multi-protocol agents, agent plug-and-play, and generality across very different tasks.
- **Xagentic** solves this with a mediation layer — a **unified protocol** — that transforms between the agent's native protocol and the benchmark's native protocol, leaving both untouched. It rests on three primitives common to benchmarks and agents: task, context, and actions.
- The resulting **Open Agent Leaderboard** takes the Cartesian product of any agent harness × any model × any benchmark, reporting per-task results, average success, and cost, so users can pick a configuration off the Pareto frontier.
- Result 1: general agents adapted to all introduced tasks with no intervention, and matching each task's top domain-specific agent from its own leaderboard against the top general agent showed the two are quite competitive — without touching the agents.
- Result 2: model choice currently dominates result quality, with a secondary but real effect from the agent harness. Agents with similar scores can behave very differently — some fail cheap and fast, others fail expensively.
- Result 3: open-weight models (Kimi, DeepSeek) are not generally reliable — slightly behind closed models on average, and sinking on task families they apparently were not trained on, averaged across five agent harnesses.
- Result 4: open-weight models are far more harness-sensitive. Kimi shows an **18% gap** between its best and worst harness, whereas closed models are safer to swap; on the OpenAI agent harness, which lifted Claude and Gemini, open-weight models crashed to essentially zero. You cannot assume any model fits any harness.
- Result 5: open-weight models are not cheap, just cost-competitive, contrary to a claim made in an earlier talk.
- Every Xagentic run collects full traces in OTel format; more than 10K traces are open-sourced on Hugging Face. Next up: Xagentic V2 built on Kubernetes and Docker primitives, plus inference-platform evaluation and AI-native system evaluation.

## Detailed Notes

### 00:02 — Framing: the bitter lesson points at general agents
The talk is grounded in three publications (ICLR, ICML, and a submission targeting NeurIPS). Shmueli-Scheuer invokes Richard Sutton's bitter lesson: generality ultimately wins over domain-specific approaches. The history of language models bears this out — the field began with domain-specific models for summarization, extraction, and similar tasks, and converged on large models capable of all of them. Agents today are still overwhelmingly domain-specific (finance, customer care), and she argues, along with colleagues, that the future belongs to general agents.

### 01:33 — What an agent is, and how evaluation works
An agent is a composite: an LLM plus a harness, memory, reasoning, and search. It interacts with an environment through actions and observations over some protocol. Evaluation follows a standard loop — take a benchmark, prompt the agent with a task, collect the outcome from the environment, and compute a metric.

### 02:18 — Domain agents vs. general agents
A domain agent is one where domain knowledge is encoded inside the agent; once encoded, the agent can work with the environment. A general agent has no domain-specific knowledge inside it — everything lives on the environment side — and what matters is its adaptability to explore and work with new tasks. The payoff is that a general agent can work across different environment types without being re-engineered for each. Consequently the evaluation question shifts from performance on a single task to behavior across many environments and tasks.

### 03:19 — The case for and against generality
The promise: one general agent covers many use cases instead of a hundred domain-specific agents; effort is centralized, so an improvement to memory or search benefits every use case; and as with LLMs, starting from a general agent gives a better, more robust baseline that can still be customized. She fairly presents the opposing view — domain-specific agents offer more control, efficiency, and predictability; greater autonomy invites unforeseen risk; and some hold that the model, not the agent, should be the general component — pointing to an ICML position paper that lays out both sides in detail.

### 04:48 — The standardization problem
To claim an agent is general you must show it works across environments and tasks, and that means evaluating broadly. This is non-trivial because of standardization failures at three interfaces: the agent interface, the environment interface, and the researcher interface. Unlike a hosted platform, these are community benchmarks open-sourced by many students and groups. Each benchmark expects the agent to behave differently, each agent expects different information from the environment, and each agent-benchmark combination gets its own implementation code — an approach that cannot scale to many agents × many benchmarks. Surveying existing frameworks, none supports all four of multi-protocol benchmarks, multi-protocol agents, agent plug-and-play, and generality across very different tasks.

### 06:36 — Xagentic and the unified protocol
Xagentic is the group's agent-evaluation framework: bring any general agent and any benchmark, and it supports the integration. The mechanism is a new mediation layer called the unified protocol. The agent keeps using the protocol it ships with and the benchmark keeps using the protocol it was developed with; Xagentic transforms between them. Nothing in the benchmark is changed, so benchmarks work as intended, and the agents are untouched as well. The layer is possible because of commonality observed across benchmarks and agents, expressible in three primitives: task, context, and actions.

### 07:54 — The Open Agent Leaderboard
On top of Xagentic the group publishes the Open Agent Leaderboard, which takes any agent harness with any model and any benchmark and computes the full Cartesian product. Each row is an agent plus a model, followed by per-task results and average success. Crucially, cost is reported too, allowing a Pareto frontier view — pick an expensive configuration if you need accuracy, or a cheaper model if you can tolerate less.

### 09:02 — Findings: adaptation, model dominance, parity with domain agents
The first insight is that general agents adapt with no intervention: on average most could handle all the tasks introduced to them. The model currently matters most for result quality, though the agent harness has a measurable effect. Comparing quality directly, the group pulled the top domain-specific agent for each task from that task's own leaderboard and compared it to the top general agent from their evaluation; the general agents were quite competitive, with no re-engineering. Unsurprising but important: agents with similar scores behave very differently — some fail cheaply and quickly, others burn a lot of money to reach the same failure.

### 10:51 — Open-weight models are not generally reliable
Open-weight models sit a little behind closed models on average — Kimi and DeepSeek are the examples shown. Worse, on some task families they apparently were not trained on, they sink outright; the failing family (rendered indistinctly by the auto-captions) shows poor quality for both Kimi and DeepSeek averaged over all five agent harnesses in the study.

### 11:52 — Harness sensitivity and incompatible combinations
Open-weight models are also more sensitive to the agent harness. Comparing Kimi's best harness to its worst yields an 18% difference — meaning you cannot swap harnesses and assume constant quality. Closed models are comparatively safe here; open-weight models demand re-evaluation on any harness change. The OpenAI agent harness illustrates the asymmetry: it lifted results for Claude and Gemini, but combined with open-weight models the results crashed to essentially zero. Not every model fits every harness.

### 13:05 — Cost reality check and open traces
Responding to a claim from an earlier talk that open-weight models are cheap, she notes that on a cost-quality view they are not cheap but merely competitive; the numbers do not support the received wisdom. Every Xagentic run also collects full traces in OTel format, open-sourced on Hugging Face with more than 10K traces available for studying complete agent behavior.

### 13:50 — What's next
Xagentic V2 is coming with a different approach learned from V1, built on Kubernetes and Docker primitives. The group is also working on evaluating the Xagentic inference platform and on the new topic of AI-native system evaluation, and she invites anyone working in those areas to approach her.

## Notable Quotes
- "Generality ultimately wins over um domain-specific approaches."
- "When we say general agent, you no longer see the domain specific knowledge within the agent and we assume everything is on the environment side."
- "Looking on the all the frameworks that exist, you will not see even one that uh, support multi-protocol benchmark, multi-protocol agent, agent plug-and-play, and the generality."
- "You cannot just change the harness and assume that you will get the same quality."

## Concepts Introduced
- [[General Agent]] — an agent with no domain knowledge encoded internally, relying on adaptability to work across environments without re-engineering.
- [[Domain-Specific Agent]] — an agent whose domain knowledge is baked in, trading generality for control, efficiency, and predictability.
- [[Agent Evaluation Standardization Problem]] — the mismatch across agent, environment, and researcher interfaces that forces bespoke glue code per agent-benchmark pair.
- [[Xagentic]] — an agent-evaluation framework that plugs arbitrary agents into arbitrary benchmarks via a protocol mediation layer.
- [[Unified Protocol]] — Xagentic's mediation layer, translating between native agent and benchmark protocols using the shared primitives of task, context, and actions.
- [[Open Agent Leaderboard]] — a Cartesian-product leaderboard over harness × model × benchmark reporting success rate, cost, and a Pareto frontier.
- [[Agent Harness Sensitivity]] — the degree to which a model's quality changes when its surrounding harness is swapped; large for open-weight models, small for closed ones.

