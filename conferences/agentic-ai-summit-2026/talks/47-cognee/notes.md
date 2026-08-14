---
type: Talk Notes
title: "Cognee"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "47"
speaker: Vass
speaker_org: Cognee
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=Qv-84eIloSw
tags: [ai-memory, knowledge-graphs, agent-infrastructure, self-improving-systems, open-source, retrieval, context-engineering, developer-tools]
timestamp: 2026-08-13T00:00:00Z
---

# Cognee

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Vass (Cognee)
**Video:** [YouTube](https://youtube.com/watch?v=Qv-84eIloSw)

## TL;DR
Cognee's founder pitches AI memory as fundamentally a *data* problem rather than an agentic one: agents generate roughly 100x more data than humans, and that agent-produced context must be reconciled with existing organizational data silos and user data. The core question the company chases is whether you can add a self-improvement loop to any harness and any model without "token maxing." Cognee's answer is a data pipeline that ingests, structures, and processes data into layered graph-plus-vector representations — a "lasagna" of cross-connected, constantly evolving meanings — handling versioning, temporality, concurrent reads/writes from multiple agents, and conflict resolution. The pitch frames this as a self-improving successor to the (static) feature store, sitting between your data and your agentic workflows, running on plain Postgres, fully open source, with claimed top-of-industry scores on a standard memory benchmark and 86% token savings versus context stuffing.

## Key Takeaways
- AI memory is framed as a **data systems** problem, not an agent-design problem; agents produce ~100x more data than humans and agentic workflows are extremely data-intense.
- The guiding problem statement: "can we add a self-improvement loop in any harness and any model without token maxing."
- The motivating failure mode is entity/reference ambiguity — a pronoun like "him" resolves to different people on different days — extended to business terms (revenue, fiscal year, domain vocabulary) and personal preferences and habits.
- Cognee's design pillars: versioning, temporality, concurrent reads and writes across agents with different memories, conflict resolution, temporal awareness with timestamps, and meta-representations of what was meant at a given point in time.
- The architecture is a pipeline producing layered graph + vector representations — described as a lasagna of stacked, cross-connected, constantly evolving meaning layers — replacing the fixed fact/dimension warehouse schema with an evolving one.
- Positioned as a **self-improving, self-evolving feature store**: the previous, pre-agent generation of this idea was the feature store, but feature stores were relatively static.
- Everything sits on top of Postgres — you can run it in Postgres alone rather than "a million databases" — while each agent, team, tenant, or user group can have its own database, all in the open source.
- Reported results: benchmarked on a standard memory benchmark with top industry scores at the time, 86% token savings versus context stuffing, and faster context retrieval plus higher accuracy than plain reasoning in a Claude Code plugin demo.
- Traction figures cited: ~8,000 GitHub stars in the last 90 days and ~30,000 total since the start of the year (up from ~10,000), 8 million memories generated / 8 million SDK runs per month, and roughly 170–180,000 downloads last month; bindings exist for Rust, TypeScript, and Java alongside the Python SDK, with API, CLI, and a shareable server mode.

## Detailed Notes

### 00:02 — Introduction and framing
The speaker introduces himself as Vass, founder of Cognee, having flown in from Berlin. He notes AI memory has been a recurring theme across the day's panels, mentioned "in different constellations," and says he will lay out how his team specifically defines and approaches the term.

### 00:28 — Traction and the problem statement
Opening numbers: almost 8,000 GitHub stars in the last 90 days, 8 million memories generated through the open-source Python SDK, and researchers and postdocs from Brown and Berkeley helping the team modulate memory in ways similar to how humans do it. All of that is in service of one question: can a self-improvement loop be added to *any* harness and *any* model without token maxing?

### 00:54 — Memory is a data problem
The key reframe of the talk: this is not an agentic problem but a data problem. Agents produce on the order of 100x more data than humans, agentic workflows are data-intense and generate large amounts of context, and that new data must coexist with traditional systems and data silos that agents also need to reason through. The conclusion is a need for a new generation of data systems capable of connecting and processing agent data while merging it with existing organizational and user data.

### 01:30 — The disambiguation example
Illustrating why raw storage is insufficient: if "Sam" wants to send flowers "to him," the pronoun is unresolvable in isolation — "him" can refer to different people on different days, and the wrong resolution could have one CEO sending flowers to a rival. The same class of problem covers definitional terms such as revenue, financial or fiscal year, and business-domain vocabulary, as well as personal preferences and habits. Resolving these consistently is what Cognee claims to solve.

### 02:02 — Design pillars and the lasagna model
The system is built around versioning, temporality, concurrent reads and writes from different agents holding different memories, conflict resolution, temporal awareness with timestamps, and meta-representations capturing what was meant at which point in time and how people should interact with things. Mechanically this is a data pipeline that ingests, structures, and processes data into a set of graph-vector representations. The metaphor offered is lasagna: layers of meaning stacked on one another, cross-connected, and constantly evolving — a move away from the static fact/dimension schema of the traditional data warehouse toward a schema that keeps updating.

### 02:47 — Self-improving feature store
The pre-agent analogue of this idea was the feature store, but feature stores were relatively static. Cognee's claim is a self-improving, self-evolving feature store that lets you continuously update representations and apply LLMs across a variety of tasks, industries, and harnesses.

### 03:08 — Deployment model
Cognee sits between your data and your agentic workflows with self-improvement baked in: schemas can always be updated, more layers and context added, driven by understanding where agents fail, where company or personal data went stale, and where conflicts appeared. It all sits on top of Postgres — you can run it purely in Postgres without standing up many databases — while still supporting a separate database per agent, team, tenant, or user group, all available in the open source.

### 03:46 — Benchmarks and results
A demo shows a Cognee plugin for Claude Code: reasoning with Claude alone takes time, whereas with Cognee context arrives much faster and accuracy is higher. The team benchmarked on a standard memory benchmark and reports top scores in the industry at the time, plus 86% token savings compared with context stuffing.

### 04:15 — Adoption, ecosystem, and close
Growth figures: ~30,000 GitHub stars since the start of the year, up from around 10,000; an additional 8 million SDK runs a month; roughly 170–180,000 downloads in the last month. The project is open source, plugs into any harness, and ships an API and CLI, with versions in Rust, TypeScript, and Java. Individuals can self-serve; organizations can run Cognee as a server and share memory data across agents, users, and teams. He closes by inviting the audience to the Discord and community events, including hackathons.

## Notable Quotes
- "Can we add a self-improvement loop in any harness and any model without token maxing."
- "Agents produce 100 times more data than humans do."
- "You can think of it as a lasagna. You're layering the set of meanings on top of each other, cross-connecting them, and constantly evolving them."
- "What that was in the previous iteration of before the agents were here was a feature store, but feature stores were relatively static. What we do is we build a self-improving, self-evolving feature store."

## Concepts Introduced
- [[AI Memory]] — persistent, evolving representation of agent, organizational, and user data that lets agents reason across time without re-stuffing context.
- [[Memory as a Data Problem]] — the claim that agent memory is solved at the data-systems layer, not the agent layer, because agents generate ~100x more data than humans.
- [[Graph-Vector Memory Layers]] — the "lasagna" representation: stacked, cross-connected graph and vector layers of meaning that continuously evolve rather than conforming to a fixed schema.
- [[Self-Evolving Feature Store]] — Cognee's positioning as the agent-era successor to the static feature store, with schemas that update from observed agent failures and data conflicts.
- [[Entity Disambiguation Over Time]] — resolving pronouns, business terms, and personal preferences to consistent referents using versioning, timestamps, and conflict resolution.
- [[Token Savings vs Context Stuffing]] — retrieving structured memory instead of packing raw context into the prompt, claimed at 86% fewer tokens.
