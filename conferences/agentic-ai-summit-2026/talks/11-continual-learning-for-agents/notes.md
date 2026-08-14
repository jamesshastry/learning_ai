---
type: Talk Notes
title: "Continual Learning for Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "11"
speaker: Michele Catasta
speaker_org: Replit
track: plenary
session_type: talk
video: https://youtube.com/watch?v=J8XxVnqUjYE
tags: [continual-learning, agent-harness, evaluation, ab-testing, trace-analysis, production-agents, long-tail-errors, coding-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Continual Learning for Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Michele Catasta (Replit)
**Video:** [YouTube](https://youtube.com/watch?v=J8XxVnqUjYE)

## TL;DR
Continual learning is usually framed as a model-training problem, but most companies build on closed-weights models and have no access to the weights — so Replit instead applies continual learning to the *harness* and the ecosystem surrounding the agent. Benchmarks give crystal-clear numbers but are fixed in size and narrow by construction; once a product hits product-market fit, the production trace stream is orders of magnitude richer and full of unpredictable long-tail failures. Replit's approach pairs evaluations with continuous A/B testing and real-time trace analysis: millions of daily traces are semantically clustered, anomalous clusters are fed to frontier-model analytics that diagnose the failure and auto-generate a pull request against the harness. Human AI engineers still adjudicate which of those PRs ship, because A/B results are frequently inconclusive (cost down, capability down; speed up, sentiment down). The closing argument is to stop treating evals as a boolean ship/no-ship gate and start treating them as an engine that ships a better agent every day.

## Key Takeaways
- With closed-weights models you can't do weight-level continual learning, so the leverage moves to the **agent harness** and the surrounding ecosystem — that is where Replit has been iterating for months.
- Evals produce a clear number but are **narrow and fixed in size**; they cover only a subset of the capabilities the agent is actually exposed to in production.
- Replit launched its own hand-authored vibe-coding benchmark ("Vibe Bench"), and precisely because it is fixed, they already know how their agent behaves on it — the interesting signal is elsewhere.
- Production traffic is a "gold mine of data" whose default association is model training, but trace analysis alone reveals what works, what fails, and why users are annoyed.
- A/B tests are not a silver bullet: results are often mixed (optimize cost → capability drops; optimize speed → user sentiment shifts), so there is rarely a crystal-clear ship signal.
- Replit processes **millions of traces per day** by first **semantically clustering** them with basic ML; most clusters are intended behavior and get discarded, and a handful of new long-tail clusters surface daily.
- Anomalous traces are routed through an analytics system built on frontier LLMs that diagnoses the failure and **immediately generates a PR** — the vast majority of harness changes are now AI-generated.
- This pipeline only became viable recently: frontier models only became "extremely good" at analyzing traces in roughly the last six months.
- Concrete win: Replit spawns hundreds of thousands of VMs per day; a long-tail race where the VM booted slower than the agent harness caused the agent to flail non-deterministically. It never showed up in the DataDog dashboard, but clustering caught it and the system auto-generated the fix.

## Detailed Notes

### 00:02 — Continual learning without access to weights
Catasta opens by reframing continual learning, a term normally attached to model training and long a "holy grail" for the research field. The motivation is that nobody wants static AI systems; we want systems that learn from usage. The practical obstacle is that most companies today build on closed-weights models, so the usual lever — updating parameters — is unavailable. His answer is that there is a second surface for continual learning: putting your hands directly on the harness and the ecosystem around the agent you are running. That is what Replit has been doing for many months.

### 00:44 — Why evals alone leave signal on the table
The industry has leaned on evaluations for a long time, and Catasta is careful to credit benchmark authors: the output is crystal clear, you get a number, and you decide whether a harness change was progress or a regression. But evals are narrow by definition — they capture only a subset of the capabilities an agent is exposed to. Once a product reaches product-market fit, sheer platform usage puts you on a gold mine of data. The reflex is to immediately turn that data into training data, but far more can be done with it: analyzing the traces tells you what works, what doesn't, and why users are annoyed with the agent.

### 01:43 — Two pillars: evals plus continuous experimentation and trace analysis
Replit's approach rests on two pillars running in parallel. They still rely heavily on evaluations, but they simultaneously run continuous A/B testing and analyze traces in real time, so that improvement priorities come from data rather than from the fixed eval set.

### 02:02 — Orders-of-magnitude gap between eval and production signal
The emphasis on continual learning follows from a scale argument: the more traffic you receive, the larger — in orders of magnitude — the gap between production signal and eval signal. Evals are fixed in size. Replit recently launched its own benchmark, a hand-authored vibe-coding evaluation with a set of applications, and because it is fixed they already know exactly how the agent behaves on it. Daily production, by contrast, is a stream of long-tail events they cannot predict. Those events are golden: they show users pushing the boundaries of the product, and they are exactly the behaviors that break what the team intended to work.

### 02:50 — A/B tests rarely give a clean answer
Anyone who has run A/B tests knows they are not the silver bullet they are sometimes presented as. More often than not the result is muddy: you manipulate the harness in some specific way, some tracked metrics improve and others drop. Maybe you optimized for cost and agent capability dropped; maybe you optimized for speed and user sentiment shifted. You almost never get an answer clean enough to immediately ship the change.

### 03:36 — Cluster first, then analyze the anomalies
The workable approach is to take the entire production workload but *not* analyze every trace — Replit sees millions of them daily, and per-trace analysis would be computationally expensive and slow. Step one is semantic clustering, deliberately basic machine learning that groups phrases by semantic relevance. The vast majority of clusters get discarded as intended behavior, but every day a few new clusters pop up that highlight tail behaviors never seen before on the agent.

### 04:18 — From anomalous cluster to auto-generated PR
On top of clustering, Replit built a system that takes each anomalous trace, runs it through an analytics layer powered by frontier LLMs to understand what went wrong, and then immediately generates a pull request. Catasta stresses this pipeline only became practical recently: in principle it could have been built long ago, but frontier models only became extremely good at analyzing traces in roughly the last six months. It is the same revolution software engineers experienced with agent-written code, now arriving on the production-operations side.

### 04:35 — Where the human AI engineer still matters
He deliberately paints a picture in which AI engineering work remains highly relevant and is not going to be automated in the next few months. Once the pipeline emits a series of PRs, applying them means running an A/B test, and some of those tests will be inconclusive in exactly the muddy way shown earlier. The person leading an AI team still decides which changes go to production, which wait, and which are dropped entirely — even though the vast majority of Replit's harness changes are now generated end-to-end by the AI system.

### 05:48 — Case study: the VM boot race condition
A concrete example makes the value tangible. Replit spawns hundreds of thousands of virtual machines per day for users, transparently. They had a long-tail bug where the VM sometimes took longer to fully boot than the agent harness took to become ready. Agents are eager debuggers, so the agent would spin its wheels trying to work out why it couldn't execute code or run tools. Because agents are fundamentally non-deterministic, no two traces showed the same errors — the agent picked different debugging strategies each time — but every trace shared the underlying cause of a VM not booting fast enough. Manual log analysis would never have caught it, and it never surfaced in their DataDog dashboard because it was a long-tail error. After clustering revealed it was happening often enough, the system generated a PR and fixed it on the spot.

### 07:02 — Takeaway: evals as an engine, not a gate
The closing message: stop thinking of evaluation as the last check before shipping, a boolean flag saying whether the PR goes out. Think of it instead as an engine that helps you ship a better agent every single day.

## Notable Quotes
- "We don't want AI systems that are static. We want AI systems that learn from the usage."
- "Evals are by definition very narrow. They capture only a subset of capabilities that you are basically exposing your agent on."
- "We would have never spotted this just by analyzing the logs manually. It would have never shown in our DataDog dashboard, for example, because it was a long-tail error."
- "Stop thinking about evaluation as just the last check before shipping. It's not like a boolean flag that tells you I should be shipping my new PR or not. Rather, think of them as an engine that helps you to ship every single day a better agent."

## Concepts Introduced
- [[Harness-Level Continual Learning]] — Evolving an AI system by iterating on the agent harness and surrounding ecosystem instead of the model weights.
- [[Production Trace Analysis]] — Mining real user traces at scale to discover what works, what fails, and why users are frustrated.
- [[Semantic Trace Clustering]] — Grouping millions of daily traces by semantic similarity so that only anomalous clusters need expensive analysis.
- [[Long-Tail Agent Failure]] — Rare, unpredictable production failures that evals and dashboards miss but that reveal where the agent actually breaks.
- [[Auto-Generated Harness PRs]] — Frontier-LLM analytics that diagnose an anomalous trace and emit a pull request fixing the harness.
- [[Evals as an Engine]] — Treating evaluation as a continuous daily improvement loop rather than a boolean pre-ship gate.
