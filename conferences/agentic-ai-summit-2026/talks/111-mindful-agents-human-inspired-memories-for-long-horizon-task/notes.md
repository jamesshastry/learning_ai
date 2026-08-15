---
type: Talk Notes
title: "Mindful Agents: Human Inspired Memories for Long Horizon Tasks"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "111"
speaker: Doga Kerestecioglu
speaker_org: Microsoft (Fabric AI)
session_type: talk
video: https://youtube.com/watch?v=mzIb1cE-KwI
tags: [agent-memory, long-horizon-agents, streaming-data, memory-consolidation, forgetting, retrieval, evaluation, knowledge-graphs]
timestamp: 2026-08-13T00:00:00Z
---

# Mindful Agents: Human Inspired Memories for Long Horizon Tasks

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Doga Kerestecioglu (Microsoft (Fabric AI))
**Video:** [YouTube](https://youtube.com/watch?v=mzIb1cE-KwI)

## TL;DR
Microsoft Fabric AI's real-time intelligence team builds long-running agents over high-volume streaming data, and this talk argues that the standard agent memory pattern — log everything, summarize, then summarize the summaries — breaks down precisely when an agent needs a specific fact at retrieval time. Because humans have storage constraints, evolution made us good at *distilling* what matters; agents have cheap storage and therefore no forcing function, so the team deliberately engineers one. Their answer is a memory lifecycle run as a feedback loop: ingestion from the observability substrate, consolidation (dedup/merge, the "sleeping" analogue), forgetting via decay and interference, hybrid retrieval spanning a cold-storage domain graph plus live streams, and maturation/reconsolidation to resolve conflicts between new events and stable memories. Each stage is a separately optimizable component, so they evaluate along three axes — retention, retrieval, and task completion — with the last being the most expensive but the one closest to the user. The headline claim: logs are not memories, and the domain must be predeclared for the graph and consolidation cadence to work.

## Key Takeaways
- Human memory is good *because* of its storage constraint — the train-window example, where you retain "windmills and grazing animals" rather than every strand of grass. Agents lack that constraint and so lack the distillation pressure.
- The default agent pattern (capture, retrieve, summarize, retain the summary) degenerates into "summaries of summaries of summaries," which works for most cases but fails when retrieval needs something very specific.
- The proposed memory lifecycle has five stages run as a feedback loop: ingestion → consolidation → forgetting → retrieval → maturation/reconsolidation.
- Consolidation cadence is **domain-dependent and not necessarily temporal**. The Formula 1 example: race-day telemetry differs from off-week, which differs from season-level — so consolidation is batch-at-some-cadence, not "nightly."
- Retrieval is hybrid: a domain graph in cold storage holding stable memories, plus live streaming data, with the agent deciding which memory is best at query time.
- Conflicts between live data and stable graph memories are resolved by choosing among three actions: update an existing graph entity, add a new entity, or discard the incoming live information as erroneous — rather than blindly appending, which makes the graph hard to retrieve from.
- On a deterministic retention benchmark with clear importance labels, results stabilized around **200 events per consolidation batch**, with precision improving once forgetting was layered on top.
- A retrieval benchmark using LongMemEval probed the compression/accuracy trade-off — how small storage can get before it becomes destructive — but it is unlabeled conversation data, a poor fit for their target setting of domain experts doing repeated tasks where importance is learnable.
- Three evaluation types are needed per component: retention (cheap, deterministic, needs labels), retrieval (necessary but not sufficient), and task completion (most expensive for long-running agents, but most important — a great memory the harness exposes badly will simply be ignored by the agent).
- Next steps: end-to-end evals with the Microsoft Foundry team, plus domain learning and graph ontology work — graph structure and ontology were found to have a large effect on accuracy independent of the lifecycle components.

## Detailed Notes

### 00:02 — Setting: long-running agents on high-volume streams
The speaker introduces the Microsoft Fabric AI team's work in the real-time intelligence space: long-running agents with access to high-volume streaming data. The framing device for the whole talk is a contrast between how humans store memories and the situation agents find themselves in.

### 00:58 — The storage-constraint argument
Humans have hard storage constraints, and that limit is what makes us good at distilling memories. The illustration is a train ride through Europe: passing endless fields, windmills, grazing animals — you cannot retain every strand of grass, so you retain only what might be relevant. Evolution tuned this. Agents have the inverse problem: logging every trace is relatively cheap, so the typical pipeline is capture, retrieve, summarize, retain the summary. Over time this yields summaries of summaries of summaries, which is fine for most cases but fails at retrieval when something very specific is needed — and specificity is exactly what proactive agents over big data need.

### 02:29 — The memory lifecycle as a feedback loop
The system starts with **ingestion** of all data from the observability substrate. **Consolidation** follows — described as analogous to sleeping — where memories are deduplicated and merged into stable candidates. The key caveat is that consolidation cycles here are domain dependent and not always temporal: an agent watching Formula 1 sees race-day telemetry that differs from the off week, which differs again at season scale. Consolidation need not be daily, but it must process in some batch at some cadence.

### 03:38 — Forgetting and hybrid retrieval
**Forgetting** operates via decay and interference, so that among the stable consolidated candidates the important things survive and as much of the unimportant material as possible is dropped. **Retrieval** is hybrid: memories for a known domain live in a cold-storage graph, while live data continues streaming in, and the agent must be able to reach both and judge which memory is best to use at that moment.

### 04:27 — Maturation and reconsolidation
Retrieval time is where conflicts surface: a new event may contradict a memory that has already stabilized in cold storage. Rather than repeatedly appending new memories into a graph that then becomes hard to retrieve from, the system decides whether to update an existing graph entity, add a new entity because the information is genuinely important and new, or discard the incoming live information as erroneous.

### 05:24 — Benchmarks: ceiling and floor
Two evaluation cases bracket best case and hard case. The **retention benchmark** on the left is deterministic, with clear labels for everything important; the optimization target is how often to consolidate and at what cadence. For the domain examined, results stabilized around 200 events at a time, and precision improved when forgetting was applied on top. The **retrieval benchmark** on the right uses LongMemEval to ask how much compression is tolerable and what the optimal storage size is before compression becomes destructive. That eval is conversational and unlabeled, which the speaker flags as a mismatch with their target setting — domain experts performing repeated tasks, where importance is something the system can learn — though the compression/accuracy trade-off is still informative.

### 07:04 — Three evaluation types per component
Memory work needs three distinct evals. **Retention** is a quick, deterministic check that what you keep is actually important; it requires labels, and better labelling is itself an active work stream. **Retrieval** asks whether a well-built memory is actually navigable — necessary but not sufficient. **Task completion** matters most because it sits closest to the user: even given the best memory, depending on how the harness exposes it, the agent may choose to ignore it and fail the task. Task completion evals are the most expensive to build and run for long-running agents, and still the most important.

### 08:21 — Closing claims and next steps
The summary line is "logs are not memories": long-running agents need more than traces made available to them, and at this data volume efficiency forces a decision about what to keep. Second, the domain matters and needs to be predeclared — how well it can be inferred at runtime directly affects agent efficiency and accuracy. Ongoing work includes end-to-end evals with the Microsoft Foundry team and research into domain learning and graph ontology, since graph structure and ontology were found to significantly affect accuracy on top of the lifecycle components themselves.

## Notable Quotes
- "we can log every bit of information somewhat like relatively cheap and we can log every trace and what we do is we capture retrieve and typically we summarize and retain the summary. so over time we are with summaries of summaries of summaries"
- "logs are not memories"
- "you might give the best memory to the agent and depending on how you how it's exposed to the agent in your harness, the agent might choose to ignore it and still might not accomplish the task"
- "the way you set your graph structure and the ontology for it has a big effect on your accuracy in addition to these components"

## Concepts Introduced
- [[Memory Lifecycle Feedback Loop]] — Five-stage agent memory pipeline (ingestion, consolidation, forgetting, retrieval, maturation/reconsolidation) run as a closed loop.
- [[Memory Consolidation]] — Batch dedup-and-merge stage, the "sleeping" analogue, that turns raw ingested traces into stable memory candidates on a domain-dependent cadence.
- [[Forgetting via Decay and Interference]] — Deliberate discarding of low-importance consolidated candidates so the important memories survive.
- [[Hybrid Retrieval]] — Retrieval spanning both a cold-storage domain graph of stable memories and live streaming data, with the agent selecting the best memory at query time.
- [[Maturation and Reconsolidation]] — Conflict resolution between live data and stable graph memories: update an entity, add an entity, or discard the incoming information.
- [[Retention Benchmark]] — Deterministic, label-dependent eval measuring whether the memory system keeps what is actually important, used to tune consolidation cadence.
- [[Task Completion Eval]] — End-to-end eval of whether the agent actually accomplishes the task given the memory; most expensive and most important for long-running agents.
- [[Graph Ontology]] — The structure and entity schema of the memory graph, found to materially affect retrieval accuracy independent of the lifecycle stages.
