---
type: Talk Notes
title: "Preferences over Benchmarks: Model Routing for How Teams Actually Build"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "152"
speaker: Debarshi Raha
speaker_org: DigitalOcean
session_type: talk
video: https://youtube.com/watch?v=LBQhRjc8qrI
tags: [model-routing, inference-cost, llm-serving, cache-aware-routing, open-source, evaluation, agentic-systems]
timestamp: 2026-08-13T00:00:00Z
---

# Preferences over Benchmarks: Model Routing for How Teams Actually Build

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Debarshi Raha (DigitalOcean)
**Video:** [YouTube](https://youtube.com/watch?v=LBQhRjc8qrI)

## TL;DR
Debarshi Raha, a fellow engineer at DigitalOcean, argues that routing every agent request to a frontier model is both unnecessary and financially unsustainable — Uber burned a year of agentic AI budget in four months, and Walmart is capping AI spend — while most tasks (classification, labeling, summarization, translation, even much code generation) are well served by small or medium models. The fix he presents is a server-side inference router built from two open-source pieces: a purpose-built 30-billion-parameter routing model that beats frontier models (including the GPT-5 series) on the routing task itself, and Plano, a proxy that reranks the candidate model set using real-time cost, latency, and availability metrics. The key framing is "preferences over benchmarks": public leaderboards cannot know your latency budget, your cost ceiling, or your eval dataset, so those preferences must be encoded in the router in natural language rather than inherited from a leaderboard. Because routing happens server-side, application code never changes; the router adds ≤200 ms and is free, versus the ~600 ms and "double tax" of using another LLM client-side to pick a model. Early customers such as the Canadian legal AI startup Lavo see 40–50% inference cost reduction, with up to 80% achievable.

## Key Takeaways
- Frontier-model-for-everything is the dominant cost driver in agentic systems: Uber exhausted a full year of agentic AI budget in four months, and Walmart is capping AI spend.
- Task fit, not raw capability, should drive model choice — classification/labeling need only a small model; writing, summarization, and translation need small-to-medium; code generation a medium model; scientific, medical, and security reasoning genuinely warrant the frontier model.
- Single-model dependence is an operational risk, not just a cost problem: if that one model degrades or goes down, the whole application goes with it.
- The routing decision is made by a purpose-built 30B-parameter model that, being trained solely for routing, outperforms frontier models (e.g. the GPT-5 series) on routing benchmarks.
- Plano, the proxy in front of the routing model, reranks the candidate model set dynamically using live latency, availability, and cost telemetry — pluggable into observability systems beyond DigitalOcean's.
- Both Plano and the routing model are open source, so there is no vendor lock-in; users can self-host or contribute.
- Server-side routing means zero application code changes and ≤200 ms added latency at no extra cost, versus the ~600 ms and doubled inference bill of a client-side LLM router.
- DigitalOcean has onboarded 70+ models to its inference service, including Kimi K3 and Claude Opus 5; in a playground comparison the router was roughly 20x cheaper than Opus 5 and completed the task ~67% faster.
- Cache-aware routing matters for agents: switching models mid-session throws away the warm prompt cache built up by the repeated prompts in every agent loop.

## Detailed Notes

### 00:02 — Speaker and platform context
Raha introduces himself as a fellow engineer at DigitalOcean working on data and AI, having previously spent a long stint at AWS launching foundational services such as OpenSearch and several AI/ML services from the ground up. He frames DigitalOcean as a full-stack, cloud-native and AI-native provider spanning compute, storage, networking, data, learning, and managed agents — with the inference layer, and the inference router inside it, sitting in the middle and therefore affecting everything built on top.

### 01:05 — The cost problem
Since launching the inference service, DigitalOcean has onboarded 70+ models including recent leaderboard-topping entries like Kimi K3 and Claude Opus 5. Raha's complaint is not quality but cost: paying frontier prices for every single task is unsustainable. He cites Uber exhausting a year of agentic AI budget within four months and Walmart moving to cap AI spend. Beyond cost there is a second, operational failure mode — depending on one model means one degradation or outage takes down the entire application. Every customer, he says, arrives asking the same question: how do we reduce the inference bill?

### 02:49 — Which tasks actually need a frontier model
He walks a capability ladder. Classification and labeling do not need frontier capability at all — a small model suffices. Writing, summarization, and translation are fine on small-to-medium models. Code generation may warrant a medium model. Scientific reasoning, medical work, and security analysis are where the depth and power of a frontier model genuinely pay off. The gap between this ladder and current practice is the cost-reduction opportunity.

### 03:50 — The inference router
Rather than statically hardcoding model choice in the client, or making each team build its own routing layer, DigitalOcean launched a server-side inference router that sits between client and server. Users declare which class of task should go to which model; the router then intelligently dispatches using real-time signals — current latency, model availability, and cost. Raha cites Lavo, a Canadian legal-AI startup offering AI-plus-human-in-the-loop legal advice, seeing 40–50% inference cost reduction, and says up to 80% is attainable — all without losing task output quality.

### 05:40 — Cost optimization as an emerging discipline
Drawing on his AWS experience, Raha notes it took years for cloud cost optimization to become a real discipline, with much of that effort concentrated during COVID. The equivalent shift for AI inference is happening now, compressed into one or two years, which is why routing is becoming one of the most important parts of the stack.

### 06:13 — Why benchmarks are not enough
Building a router requires more than a task and a prompt: it requires the cost you are willing to spend and the latency your application can tolerate, both of which are dynamic rather than static. No public leaderboard or benchmark encodes those. So the preferences must be encoded in the router itself, rather than blindly routing to whichever model a benchmark says is best for the task.

### 07:13 — Architecture: Plano plus the routing model
The system has two open-source components. A purpose-built 30-billion-parameter routing model, trained only on the routing task, beats frontier models — the GPT-5 series among them — on routing benchmarks. Plano is a proxy that receives requests, consults the routing model, then reranks the resulting candidate model set against the user's cost and latency preferences. Plano pulls observability from pluggable backends (here, DigitalOcean's inference system) so the reranking is fully dynamic.

### 08:47 — Alternatives and their taxes
Two alternatives are dismissed. Static routing — a summarization button always hitting one model, a translation path always hitting another — requires constant client-side updates as models and tasks change. Client-side LLM routing means paying a "double tax": roughly 600 ms of added latency plus a second frontier-model bill just to choose a model. The purpose-built server-side router adds ≤200 ms, costs nothing extra, and requires no client changes — new models and new task classes are configuration, expressed in natural language.

### 10:25 — Operationalizing: presets, evals, and the tuning loop
Users write routing rules in natural language on top of presets derived from public and task-specific benchmarks, which supply a sensible candidate model set per task. Crucially, users then plug in their own evaluation framework and their own dataset — their company's task, not someone else's public leaderboard. If the router underperforms on that eval, users adjust and re-run, closing a fine-tuning loop against their own data.

### 11:20 — Cache-aware routing and personalization
Raha flags cache-aware routing as work in progress. In an agentic coding system that discovers, analyzes, and writes code, the same prompt recurs in every loop; switching models mid-session discards the warm cache the previous model had accumulated. He also previews personalization: with logs and traces enabled, feedback flows into a continuous loop checked against the eval, so the router improves over time with no additional work from the user.

### 12:13 — Demo and closing facts
A live demo — create a router, name it, add a preset task such as summarization, save — fails to complete because the venue Wi-Fi is down. Raha describes what he had run beforehand: in the one-click playground comparing the router against Claude Opus 5, the router was roughly 20x cheaper and completed the task about 67% faster. He closes on the summary facts: purpose-built 30B model, ≤200 ms added server-side latency, zero application code changes, completely free on DigitalOcean or self-hostable, with no double tax.

## Notable Quotes
- "You do not need a frontier model to serve every single of the request."
- "No public leaderboard or public benchmark tell you. So you need to encode those in the router."
- "You plug in that eval and make sure that it is the router is working fine on that data set."
- "The more you use the router and the inference the better it becomes."

## Concepts Introduced
- [[Inference Router]] — A server-side layer between client and model providers that dispatches each request to the model best fitting the task, cost ceiling, and latency budget.
- [[Preference-Based Routing]] — Routing driven by user-declared cost and latency preferences and private evals rather than by public leaderboard rankings.
- [[Plano]] — The open-source proxy that consults the routing model and reranks candidate models using real-time cost, latency, and availability telemetry.
- [[Purpose-Built Routing Model]] — A 30B-parameter model trained solely for the routing task, outperforming frontier models on routing while adding ≤200 ms.
- [[Double Tax]] — The combined extra latency (~600 ms) and extra inference cost incurred when a second frontier LLM is used client-side just to select a model.
- [[Cache-Aware Routing]] — Routing that avoids mid-session model switches so an agent loop's repeated prompts keep hitting a warm prompt cache.
- [[Task-Fit Model Selection]] — Matching model tier to task difficulty, from small models for classification up to frontier models for scientific, medical, and security reasoning.
