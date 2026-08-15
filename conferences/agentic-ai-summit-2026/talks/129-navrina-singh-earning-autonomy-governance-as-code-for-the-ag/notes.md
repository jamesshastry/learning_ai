---
type: Talk Notes
title: "Earning Autonomy: Governance as Code for the Agentic Enterprise"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "129"
speaker: Eric Aldana
speaker_org: Credo AI
session_type: talk
video: https://youtube.com/watch?v=RA0XVLMKdm4
tags: [ai-governance, agent-autonomy, governance-as-code, enterprise-ai, agent-harness, compliance, permissions]
timestamp: 2026-08-13T00:00:00Z
---

# Earning Autonomy: Governance as Code for the Agentic Enterprise

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Eric Aldana (Credo AI) — presenting in place of Navrina Singh, Credo AI CEO and founder
**Video:** [YouTube](https://youtube.com/watch?v=RA0XVLMKdm4)

## TL;DR
Credo AI's product lead argues that safety and governance are the same job — making AI systems act as the people behind them intend — and that in an enterprise "intent" is a coordination problem across engineers, business owners, legal and compliance, customers writing procurement contracts, and regulators with penalty power. Enterprises have spent years building ladders of *earned* authority for humans (interns get limited production access; traders earn their limits), but agents typically receive full authority the moment they're deployed, which he calls a design error. The proposed mental model splits this into can (capability, benchmarked), may (authority, scoped and revocable), and act (autonomy, authority exercisable without waiting for a person) — and observes that security and observability tooling only speaks to the *can* layer, leaving *may* unaddressed. The fix Credo AI is building is governance embedded directly in the agent's runtime harness as versioned, configurable code — skills, hooks, guidance, managed settings installed where the agent runs, not behind an MCP or API gateway.

## Key Takeaways
- Safety and governance are treated as separate disciplines but share one job: ensuring AI systems act the way the people behind them intend.
- In an enterprise, intent is not one person's decision — it must be reconciled across engineers, business owners, compliance/legal, customers writing contractual procurement requirements, and regulators and auditors setting standards with real penalties.
- Human authority in organizations is earned through structure: interns start with limited production access and earn more; traders earn their investment limits. Agents have no such ladder yet.
- "Many agents receive full authority the moment they're deployed" — this is the central design error the talk targets. Capability comes from the model, but autonomy must be earned from the enterprise.
- Credo AI's governance unit for six years was the *use case* (an AI tool plus its deployment context, e.g. a policy chatbot). Agents that plan their own steps dissolve that boundary — and when the use case blurs, so do the parameters used to govern it.
- The replacement model is three-layered: **can** = capability, what the model and tools are technically able to do; **may** = authority, what the agent is permitted to do here and now with the data and tools it has; **act** = autonomy, the authority it can exercise without waiting for a person.
- Capability is benchmarked; authority is scoped and revocable. Autonomy is not a model property but an enterprise permission earned through evidence.
- Security asks whether an attacker can make an agent do something bad; observability asks whether it can do its job well. Both are essential, both speak only to the *can* layer, and neither addresses *may*.
- A governance system must compose (take full system and organizational context into a plan of risks and controls), conduct (execute it via evaluations and guardrails), and keep a record.
- Enforcement goes into the agent's harness — the runtime code between the agent and the systems it touches — as a governing rather than evaluation harness: skills, hooks, guidance, and managed settings installed where the agent runs, deliberately not an MCP, API gateway, or proxy.

## Detailed Notes

### 00:02 — Who's speaking, and what Credo AI does
Eric Aldana, product lead at Credo AI, opens by noting he is not Navrina Singh; the CEO and founder could not attend. Credo AI is an AI governance platform working with people at large enterprises and government agencies who are *accountable* for AI — not just those who build it, but those who decide which AI systems are safe and trustworthy to build, buy, and deploy across the organization.

### 00:36 — Safety and governance are the same job
Noting this is the AI safety track, he pushes back on the common separation between safety and governance. At their core both exist to make sure AI systems act the way the people behind them intend. The complication at enterprise scale is that intent isn't a single person's decision — it's a coordination problem spanning the engineers building the system, business owners defining the problem, compliance and legal deciding what actions the organization will accept, customers now writing requirements into procurement contracts, and regulators and auditors writing standards that carry real penalties. Governance is how all those intentions get reconciled and then enforced into how the system actually behaves.

### 01:30 — The ladder of earned authority, and why agents skip it
When an enterprise lets a human act autonomously on consequential decisions, that authority was earned through structure. Every intern engineer starts with limited production access and earns more as they rise; every trader at an investment firm has to earn their investment limits. Organizations built these ladders over years of trial and error. For agents the ladder largely doesn't exist — many agents receive full authority the moment they're deployed. Aldana names this a design error, and states the thesis: capability might come from the model, but autonomy must be earned from the enterprise.

### 02:14 — Agents dissolve the use case as the unit of governance
Across six years of shipping AI governance processes and tools, Credo AI's unit of governance was the use case: an AI tool plus the context it's deployed in, such as a chatbot answering employees' questions about company policy. You could draw a clear boundary around that. Agents dissolve the boundary — what is the use case for an agent that plans its own steps, and what connectors and data sources should it have? When the use case blurs, the governance parameters blur with it. That pressure produced a new mental model.

### 02:56 — Can / may / act
The model has three parts. *Can* is capability: what a model and its tools are technically able to do. *May* is authority: what the agent is permitted to do here and now, with the data and tools it has access to. *Act* is autonomy: the authority it can exercise without waiting for a person. Capability is benchmarked; authority is scoped and revocable. In this framing autonomy is not a model property but an enterprise permission earned through evidence — a system property rather than a model one.

### 03:28 — Where in the stack autonomy gets granted
If autonomy is an enterprise permission, which layer grants it? Security asks whether an attacker can make the agent do something bad. Observability asks whether the agent can do its job well. Both are essential, but both address the *can* layer — what the agent is able to do and how well it does it. Neither addresses *may*. A governance system therefore has to do three things: **compose** a governance plan from the full context of the AI system and its organization, identifying the risks and controls to apply; **conduct** that plan, executing it through evaluations or guardrails; and **keep a record** of all of it.

### 04:16 — Governance in the agent harness
Credo AI's enforcement approach is the agent's harness itself — the runtime code sitting between the agent and the systems it can touch. This is not an evaluation harness but a governing one. The composed governance plan is embedded into a versioned, configurable set of code the harness can enforce: skills, hooks, guidance, and managed settings installed directly where the agent runs, explicitly not an MCP, API gateway, or proxy. In a governed Claude Code session, for example, the agent reading an approved repo is allowed; opening a credential store is blocked by configuration; a dependency above a risk threshold is escalated to the code owner. Each check the action passes through has to be surfaced, and that surfacing is driven by the same configuration.

### 05:14 — Closing: this is the ladder
He closes by tying back to the opening: the ladder of earned autonomy that doesn't exist for agents — this is it. A system where the enterprise collectively decides what agents can do, enforces those decisions where the agents act, and keeps the proof.

## Notable Quotes
- "Many agents, they receive full authority the moment they're deployed. And that is a design error that I want to address today."
- "Capability might come from the model, but autonomy must be earned from the enterprise."
- "Capability is benchmarked, authority is scoped and revocable."
- "A system where the enterprise can collectively decide what the agents can do, enforce those decisions where the agents act, and keep the proof."

## Concepts Introduced
- [[Earned Autonomy]] — treating an agent's autonomy as an enterprise permission granted through evidence, not a model property
- [[Can / May / Act Model]] — three-layer split of capability, authority, and autonomy for governing agents
- [[Governance as Code]] — embedding a composed governance plan into versioned, configurable runtime code
- [[Governing Harness]] — the agent's runtime harness used to enforce governance rather than to evaluate
- [[Use Case as Unit of Governance]] — the pre-agent governance unit (tool plus deployment context) that self-planning agents dissolve
- [[Compose / Conduct / Record]] — the three functions a governance system must perform over an AI system

