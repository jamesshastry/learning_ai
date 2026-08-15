---
type: Talk Notes
title: "Scaling Up Config Driven Multi Agent Networks with Neuro SAN"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "151"
speaker: Daniel Fink
speaker_org: Cognizant AI Lab
session_type: talk
video: https://youtube.com/watch?v=6V6BAb3qG6U
tags: [multi-agent-systems, config-driven-agents, neuro-san, aaosa, agent-orchestration, open-source, enterprise-deployment]
timestamp: 2026-08-13T00:00:00Z
---

# Scaling Up Config Driven Multi Agent Networks with Neuro SAN

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Daniel Fink (Cognizant AI Lab)
**Video:** [YouTube](https://youtube.com/watch?v=6V6BAb3qG6U)

## TL;DR
Fink describes Neuro SAN, a configuration-driven multi-agent framework built at Cognizant AI Lab after the team concluded, roughly two and a half years ago, that the glue code of agents calling agents was pure noise obscuring the actual research. In Neuro SAN, agents, coded tools, and their calling relationships are declared in JSON or HOCON — each node advertises upward what it can do, what information it needs, and whom it may talk to — with the user as the ultimate up-chain caller and a side channel called sly data for credentials that must never enter the chat stream. Two consequences dominate the talk: capability gains come from decomposing problems so smaller models can handle them reliably and cheaply rather than waiting for the next frontier model, and because configs are just forms to fill in, non-engineers (including the marketing team) build working systems and multi-agent systems can vibe-code other multi-agent systems as perishable thoughts. The flagship deployment is Cognizant's own corporate intranet: roughly 200 leaf-level agents fronted by the AAOSA prompting infrastructure over ServiceNow, Salesforce, and PeopleSoft, which produced about a 30% drop in ticket count after rollout. The stack is freely and agreeably licensed, with the team looking to bring it under the Linux Foundation.

## Key Takeaways
- Cognizant AI Lab is a "big R, little D" group of roughly 30–40 people centered in San Francisco with staff in Bangalore; Fink's job is taking promising research and pushing it out to scale.
- The origin insight, from experimenting with multi-agent systems about two and a half years ago: the glue code of agents calling other agents was the noise drowning out the real work, so they lifted it out into configuration.
- Neuro SAN describes the entire network in JSON (or HOCON) — everything except the coded tools themselves. Agents call agents, agents call coded tools, and coded tools can call back into the agent system.
- Every node declares upward to its up-chain callers what it can do, what information it needs in order to operate, and who it can talk to, alongside overall system prompts.
- A piece of "secret sauce": the ultimate up-chain caller is the user, so the human sits at the top of the same declarative call structure as every agent.
- Sly data is a side channel for secure credentials and tokens that must never appear in the chat stream.
- You do not need to wait for the next great model — the real win is decomposing problems so a smaller model can handle them, more reliably and more cheaply.
- With the right tooling, non-engineers build multi-agent systems; Cognizant's marketing people produced ideas and tools they still use today.
- Agentic webs: one multi-agent system can call another as a tool, including MCP servers, A2A servers, and arbitrary external agent systems.
- Because agent invocation (secrets included) is standardized, testing becomes data-driven — the desired interaction is itself just data.
- Because configs are forms to fill in, multi-agent systems can vibe-code other multi-agent systems, invoke them as perishable thoughts, and download them for reuse in the wider system.
- Architecture: a "front man" root agent at the center calls middle-tier agents, which call outer-ring leaf agents that do the actual work; AAOSA prompting means the coordinator knows nothing except whom to call, questions trickle down to HR, legal, and so on, and knowledge is aggregated on the way back up.
- Production result: Cognizant corporate IT runs about 200 leaf-level agents under AAOSA across ServiceNow, Salesforce, and PeopleSoft, and ticket counts dropped roughly 30% after deployment because the agent system handled requests better than people overall.
- The software is freely and agreeably licensed, the team wants it hosted under the Linux Foundation, and a bring-your-own-key site is planned so users can code their own multi-agent systems.

## Detailed Notes

### 00:02 — Cognizant AI Lab and the research-to-scale mandate
Fink introduces Cognizant AI Lab as a "big R, little D" group of roughly 30 to 40 people, centered in San Francisco with a contingent in Bangalore. His role is to take promising research problems and push them out so they can be scaled up.

### 00:34 — Origin: glue code as noise
About two and a half years ago the group was experimenting with multi-agent systems and realized the glue code — agents calling other agents — was the noise obscuring what they actually wanted to study. Lifting that concern out of the code produced what is now Neuro SAN.

### 00:57 — What Neuro SAN is
Neuro SAN is a configuration-driven system: agents call other agents, agents call coded tools, and coded tools can call back into the agent system, with all of it described in JSON except the coded tools themselves. Every node describes upward to its up-chain callers what it can do, what information it needs to operate, and who it can talk to, on top of the overall system prompts.

### 01:33 — The user as ultimate caller, and sly data
Fink flags two design details. The "secret sauce" is that the ultimate up-chain caller is the user — the human occupies the top of the same declarative call graph. For secure credentials there is a side channel called sly data, which lets you supply tokens that should never enter the chat stream.

### 01:56 — Decomposition beats waiting for bigger models
Early on the team found it did not need to wait for the next great model to boost capability. The real win is breaking problems down so that a smaller model can handle them — more reliably and more cheaply. A second early finding: given the right tools, all kinds of people started building multi-agent systems, including marketing staff who produced genuinely good ideas and tools still in use.

### 02:34 — Agentic webs
Because the system is configuration-driven, a multi-agent system can call another multi-agent system as a tool. That extends to MCP servers, A2A servers, and any other agent system you want to reach.

### 03:01 — Data-driven testing and self-generating systems
Since the tooling for invoking agents — secrets included — is standardized, testing becomes data-driven: the interaction you want to have is itself just data. It goes further. Because the JSON or HOCON files describing agentic systems are effectively forms to fill in, multi-agent systems can vibe-code other multi-agent systems, call them as perishable thoughts, and have them downloaded and used as part of the overall system.

### 03:54 — Topology: front man, middle tier, leaves
The architecture diagram shows a "front man" at the center — the root of the system — calling out to middle-tier agents in the inner circle, which in turn reach the leaf-node agents in the outer circle that do the actual work. The motivating example is a corporate intranet: a corporate home page where HR, finance, and IT each have different needs and different agents that everyone must be able to access.

### 04:58 — AAOSA: coordinators that know nothing but whom to call
The prompting infrastructure is called AAOSA. Its premise is that the agent fielding the current question knows nothing itself — it only knows who else to call. The question trickles down so that different aspects of the same question are answered by HR, by legal, and so on, and as information flows back up there is an aggregation of knowledge on the way.

### 05:37 — Eating the dog food: 200 agents in corporate IT
Cognizant's own corporate IT department agreed to run the system. It currently has about 200 leaf-level agents coordinated by the AAOSA infrastructure, spanning ServiceNow, Salesforce, PeopleSoft, and the rest of the enterprise stack. Fink reports it scales up ridiculously well.

### 06:02 — Results: roughly a 30% ticket drop
The evidence is in ticket counts. On the chart, the blue line running from the upper left toward the middle left is the ticket count, and the vertical blue line marks deployment (actually a little to its left). After deployment they saw roughly a 30% drop in overall tickets, because the agent system was handling requests better than people overall.

### 06:32 — Licensing and what's next
Fink closes by stressing that the stack is freely available and agreeably licensed, and encourages the audience to try it. The team is working toward making it available through the Linux Foundation, and plans a bring-your-own-key site — supported by the system — where users can write and code their own multi-agent systems.

## Notable Quotes
- "We quickly realized that the glue code of agents calling other agents was the noise in what we were really trying to do."
- "We don't really need to wait for the next great model in order to boost our capability. The real win is breaking your problems down so that a smaller model can handle it and handle it more reliably and more cheaply."
- "We now have multi-agent systems that are basically vibe coding other multi-agent systems."
- "The coordinator doesn't know anything, but the people down below do."

## Concepts Introduced
- [[Neuro SAN]] — Cognizant AI Lab's configuration-driven multi-agent framework where the agent network is declared in JSON/HOCON rather than written as glue code
- [[AAOSA]] — the prompting infrastructure in which a coordinator agent knows nothing but whom to call, decomposing questions downward and aggregating knowledge upward
- [[Sly Data]] — a side channel for credentials and tokens that must never enter the chat stream
- [[Agentic Web]] — a multi-agent system calling other multi-agent systems, MCP servers, or A2A servers as tools
- [[Front Man Agent]] — the root node of a Neuro SAN network that fields the user request and dispatches to middle-tier and leaf agents
- [[Perishable Thought]] — a transiently generated multi-agent system that can be invoked immediately and optionally downloaded for permanent reuse
- [[Problem Decomposition over Model Scale]] — the finding that breaking work into smaller units for smaller models beats waiting for the next frontier model
