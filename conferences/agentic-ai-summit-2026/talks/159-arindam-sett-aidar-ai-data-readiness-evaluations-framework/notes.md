---
type: Talk Notes
title: "AIDaR: AI Data Readiness Evaluations Framework"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "159"
speaker: Arindam Sett
speaker_org: Genentech
session_type: talk
video: https://youtube.com/watch?v=KOPto5NdzEU
tags: [ai-data-readiness, agent-evaluation, data-quality, data-infrastructure, life-sciences, metadata, benchmarks]
timestamp: 2026-08-13T00:00:00Z
---

# AIDaR: AI Data Readiness Evaluations Framework

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Arindam Sett (Genentech)
**Video:** [YouTube](https://youtube.com/watch?v=KOPto5NdzEU)

## TL;DR
Arindam Sett argues that when an agentic system underperforms, teams reflexively reach for better prompts and better models, when the real culprit is often the data layer the agent sits on top of. Drawing on Genentech/Roche's experience building mandated agentic AI systems, he describes a recurring failure pattern: months of engineering against best practices from LangChain and Pinecone blogs, followed by disappointing evals, followed by the discovery that the underlying data mart was designed for dashboarding and reporting rather than for agents. His proposed remedy is AIDaR, an evolving five-dimension framework for evaluating AI data readiness — data quality, semantic and metadata, access and governance, structural readiness, and generalizability — so that data readiness is measured alongside agent performance rather than after the fact. The effort is being opened up through an approved NeurIPS workshop in Paris that convenes people building data infrastructure, evaluations, and benchmarks for agentic AI.

## Key Takeaways
- Agents do not perform in a vacuum: they operate on top of a data layer, and that layer must itself be evaluated, not just the agent.
- The common Genentech failure mode was months of engineering, then poor evals, then a search through prompt engineering and newer models — none of which addressed the actual data-layer problem.
- A concrete case: a data layer oriented toward data warehousing, reporting, and dashboarding performed badly under an agent because it was never structured for agentic access.
- That same data mart used an entity-attribute-value (EAV) model, which Sett flags as specifically not conducive to running agents on top of.
- AIDaR has five dimensions: data quality (completeness, consistency, freshness), semantic and metadata, access and governance, structural readiness, and generalizability.
- The semantic/metadata dimension is operational, not abstract — e.g. for a PostgreSQL database, does it have table and column comments, or a blob carrying context?
- The generalizability dimension asks whether the data layer supports going beyond the happy path.
- The framework is explicitly described as still evolving, and is being taken to an approved NeurIPS workshop in Paris to build a community around agentic data infrastructure, evaluations, and benchmarks.

## Detailed Notes

### 00:02 — Speaker and framing
Sett introduces himself as a principal machine learning engineer at Genentech, working on agentic AI, scientific AI in life sciences, AI data readiness, and agent evaluations. He opens with a single argument that carries the whole talk: as we evaluate agents, we also need to evaluate the readiness of the underlying data layer. The talk is a compact case for treating data readiness as a first-class, measurable property rather than an implicit assumption.

### 00:33 — The recurring failure pattern at Genentech Roche
He narrates the pattern as it actually plays out. A team is mandated to build an agentic AI system, picks some datasets, and ML and AI engineers spend a couple of months assembling a framework. When evals arrive, performance is poor. The team then asks what went wrong, having followed the accepted playbook — LangChain blogs, Pinecone blogs, the published best practices — and still not seen results. The next moves are the familiar ones: more prompt engineering, and hope for a better model. Neither is the fix, because the diagnosis is wrong.

### 01:19 — Agents don't run in a vacuum
The realization, he says, came later: agents work on top of a data layer, and that layer is where the problem lives. He gives a concrete example of a data layer that had been built for dashboarding and reporting. Putting an agent on top of it produced weak performance, and inspection showed the orientation of the store — data warehousing, reporting, dashboarding — was fundamentally mismatched to what an agent needs.

### 02:01 — The five dimensions of AIDaR
The response is an agentic AI data evaluation framework, presented as evolving rather than settled, organized into five dimensions. **Data quality** is the obvious one: how technically sound the data is, in terms of completeness, consistency, and freshness. **Semantic and metadata** asks whether metadata exists for the dataset at all — for a PostgreSQL database, whether there are table and column comments, or a blob containing the relevant context. **Access and governance** asks the blunt question of whether the relevant data can be accessed at all, by people or by the agent. **Structural readiness** is where the warehouse example lands: the data mart in question used an entity-attribute-value design, which he notes is not conducive to running agents on top of. **Generalizability** asks whether the data layer holds up beyond the happy path.

### 03:28 — NeurIPS workshop and community building
Sett closes by announcing an approved NeurIPS workshop in Paris (noting in passing that Scale AI also has a workshop approved, and congratulating them). The workshop's purpose is to convene the community building data infrastructure for agentic AI alongside those building evaluations and benchmarks. He points the audience at a website and QR code, credits the work as a collaborative effort inside Genentech and across academia, industry, and the wider community, and invites the conversation to continue at the workshop.

## Notable Quotes
- "As we are evaluating the agents, we also need to evaluate the readiness of the underlying data layer."
- "The agents are not performing in vacuum, right? They are working on top of a data layer, and the underlying data layer is something we need to also look at."
- "We look into prompt engineering, we look for hope for the better models, but what we realized later is that the agents are not performing in vacuum."
- "The data mart actually had a concept of entity attribute value... the bottom line is that that is not very conducive to running agents on top of it."

## Concepts Introduced
- [[AI Data Readiness]] — whether a data layer is structurally, semantically, and operationally fit for agents to work on top of.
- [[AIDaR Framework]] — Genentech's evolving five-dimension evaluation framework for AI data readiness.
- [[Structural Readiness]] — the AIDaR dimension covering whether the data's schema and shape suit agentic access.
- [[Entity-Attribute-Value Model]] — a flexible schema design cited as a concrete anti-pattern for agent-facing data.
- [[Semantic and Metadata Readiness]] — whether table/column comments and context blobs exist so an agent can interpret the data.
