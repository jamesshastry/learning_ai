---
type: Talk Notes
title: "Speaking the Same Language: NLIP for Agent Interoperability"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "87"
speaker: Ranjan Sinha
session_type: talk
video: https://youtube.com/watch?v=O0qyaJSLg38
tags: [agent-interoperability, nlip, protocols, ecma-standard, a2a, mcp, multi-agent-systems, enterprise-ai]
timestamp: 2026-08-13T00:00:00Z
---

# Speaking the Same Language: NLIP for Agent Interoperability

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ranjan Sinha
**Video:** [YouTube](https://youtube.com/watch?v=O0qyaJSLg38)

## TL;DR
When agents built by different teams and vendors speak different languages, integration collapses into custom glue code and adapters — the "Tower of Babel" problem. NLIP (the Natural Language Interaction Protocol) is proposed as the universal handshake, or "the HTTP of intent": a deliberately minimal, transport-agnostic, vendor-neutral protocol that carries meaning rather than rigid schemas. Its key architectural bet is that intelligence exists at both endpoints, so agent A's internal language, agent B's internal language, and the wire protocol need not be identical — endpoints translate, and ambiguous messages trigger clarification requests rather than hard failures. NLIP came out of an academia/industry working group sponsored by the Enterprise Neuro Systems Group and the AI Alliance, is now an ECMA standard under technical committee TC56, and has been submitted for ISO standardization. Preliminary experiments on a multimodal customer-support workflow show its five-field JSON envelope is lighter and faster than A2A variants, and the talk closes with practitioner guidance on when to pick NLIP, A2A, or a hybrid of both.

## Key Takeaways
- The core problem is tight coupling: in a traditional protocol, agent language A, wire protocol P, and agent language B must all be equal, so any schema or field change breaks the integration.
- NLIP relaxes that constraint — A ≠ P ≠ B is allowed — at the price of one requirement: intelligence at both endpoints capable of translating between representations. The talk argues this is a safe bet given current trends.
- The message model is five fields, of which only three are mandatory: content (a lightweight JSON envelope), format (text / structured / binary), and subformat (a refinement — e.g. which language the text is in, or the encoding for binary). Two optional fields carry a parsing hint and additional submessage content.
- For comparison, the speaker cites A2A and MCP as having roughly 60–99 fields in common use and 166–480 fields in their full data models.
- NLIP follows a request/response paradigm so that intent is refined and confirmed before an agent acts; ambiguous messages produce clarification requests instead of failures.
- Standard transport bindings are specified for HTTP, WebSocket, and AMQP; security is mandatory, with three profiles (basic, regular, enterprise) that address AI-specific risks beyond transport security.
- Two interoperability modes: (A) NLIP as a northbound API with a single-vendor protocol southbound, mediated by a translation agent; (B) multi-domain federation where heterogeneous agents on different frameworks all communicate as long as they are NLIP-aware.
- The customer-support proof of concept chains NVIDIA ASR speech-to-text → a channel recommender that selects relevant subreddits → a search agent that ranks topics, with NLIP over HTTP between stages; benchmarked against three A2A variants (SDK, cache-optimized, lightweight Python) with phase-level instrumentation of message creation, connection, and send.
- Practitioner guidance: NLIP for heterogeneous protocol interoperability, semantic flexibility, and cross-protocol mediation; A2A for governance/audit, task-centric or long-running workflows, strict schema enforcement, and deterministic execution; hybrid (NLIP at the coordination layer, A2A at the governance layer) for mixed workloads.

## Detailed Notes

### 00:02 — The Tower of Babel problem
The talk opens with the failure mode everyone in the room has lived: when agents speak different languages you write custom code, glue code, and adapters, and that does not scale. NLIP is pitched as the universal handshake — if an agent speaks NLIP, it speaks to everything else that does. The framing analogy is HTTP: HTTP is a neutral, uniform way to transfer resources between heterogeneous clients and servers, and NLIP is a neutral, uniform way to transfer meaning or intent between heterogeneous agents and clients. Both are deliberately minimal and neutral.

### 01:12 — Provenance and standardization
NLIP emerged from a working group spanning academia and industry, researchers and practitioners, sponsored by the Enterprise Neuro Systems Group and the AI Alliance. It is now an ECMA standard, driven by technical committee TC56 — the speaker notes that ECMA is the same body that standardized JavaScript, as a signal of the venue's weight. Contributing organizations were shown on the slide.

### 01:45 — Decoupling the wire from the endpoints
The central architectural diagram contrasts two worlds. On the left, a traditional protocol: agent one speaks language A, agent two speaks language B, language P passes over the wire, and interoperability requires A = P = B. Any change to the schema or fields breaks it — hard-coded integrations, tight coupling, and chronic version-management pain. On the right, the NLIP model: A, B, and P are all allowed to differ, which buys flexibility. The condition attached is explicit — there must be intelligence at both endpoints so messages can be translated. The speaker argues that assumption is increasingly safe, since intelligence is now available in deployed solutions and continually improving.

### 03:18 — Design goals and enterprise requirements
NLIP is characterized as a simple, open, common standard protocol for applications, agents, and services to communicate. It assumes endpoint intelligence to enable semantic understanding and uses a request/response paradigm so meaning is refined and confirmed before the agent acts; an ambiguous message causes the agent to ask for clarification rather than fail. It is built for "enterprise reality": secure with safeguards, transport agnostic and reusing existing infrastructure rather than rebuilding the wheel, multimedia-capable, efficient in communication, implementable in multiple languages, and an open standard governed by ECMA. An ISO standardization submission is in progress.

### 04:44 — The five-field message model
The specification is deliberately minimal. The message model is a lightweight JSON structure with five fields, three of them mandatory: content (the lightweight JSON envelope carrying the exchanged information), format (text, structured, or binary), and subformat (a refinement — for text, which natural language; for binary, the encoding). The two optional fields supply a parsing hint and allow additional content in a submessage. That is the entire current data model. Against it the speaker sets A2A and MCP, citing roughly 60–99 fields in typical use and full data models of 166 to 480 fields.

### 05:55 — Transports and security profiles
NLIP is simple to implement over standard transports, with bindings for HTTP, WebSocket, and AMQP specified in the ECMA documents and available from the project's GitHub page. Security is mandatory rather than optional, delivered as three profiles — basic, regular, and enterprise — that address AI-specific risks in addition to ordinary transport security.

### 06:30 — Two interoperability modes and proof-of-concept applications
Mode A places NLIP as the northbound API with a single-vendor protocol as the southbound API, using a translation agent (an LLM-backed pod) between them. Mode B spans multiple domains, each containing multiple agents that speak their own languages on different agent frameworks; as long as all are NLIP-aware, they interoperate — the speaker calls this the powerful case. Proof-of-concept applications have been built by companies and universities across telecom, shopping, sustainability, and multimodal customer support, with many published on the project page.

### 07:29 — Customer support pipeline and the A2A comparison
The customer-support PoC is walked through end to end: a customer submits a voice query; NVIDIA ASR converts audio to text; the text travels over NLIP-over-HTTP to a channel recommender that selects the most relevant subreddit channels; that result goes over NLIP-over-HTTP to a search agent that retrieves and ranks the most relevant topics and returns them to the customer. The workflow was benchmarked against A2A using a symmetric, identical timing harness, three A2A variants, phase-level instrumentation (message creation, connection, send) whose sum is total latency, two machines, and two datasets of customer queries.

### 09:00 — Preliminary latency results
Average total latency across queries is plotted with NLIP in blue against the A2A SDK, a cache-optimized A2A, and a lightweight Python A2A. The results show the effect of the minimal envelope in NLIP's favor. The speaker is careful to label these preliminary experiments, notes that far more complex workflows and experiments are wanted, and invites the audience to participate in running them. The claim made is bounded: it gives a sense that the message envelope is very lightweight.

### 09:39 — Practitioner guidance on protocol selection
For practitioners the question is which protocol to use when. Choose NLIP for heterogeneous protocol interoperability, semantic flexibility, or cross-protocol mediation. Choose A2A for governance and audit needs, task-centric or long-running workflows, strict schema enforcement, and deterministic execution. Choose a hybrid for mixed workloads — NLIP at the coordination layer, A2A at the governance layer. The governing principle: protocol selection should be guided by workload characteristics. The speaker frames the landscape as a long tail of protocols, with domain-centric ones appearing for payments, shopping, and more — precisely the fragmentation NLIP is meant to bridge.

### 10:43 — Summary and call to participate
NLIP is summarized as a standards-based semantic protocol that connects clients to agents and bridges different agent protocols: simple, open, lightweight, neutral, the HTTP of intent, built for the intelligence era. Preliminary experiments found it efficient during message creation and transport. It has been integrated with the Agent 2 framework, which the speaker says is downloaded tens of thousands of times daily, roughly a million a month. The community meets weekly and actively welcomes feedback, use cases, evaluation participation, and contributions; contact details are on the project page.

## Notable Quotes
- "So, if the agent speaks Enlil, it speaks to everything else that does."
- "HTTP is a neutral uniform way to transfer resources between heterogeneous clients and servers. And Enlil is a neutral uniform way to transfer meaning or intent between heterogeneous agents and clients."
- "And if a message is ambiguous, it will agent does doesn't just fail, it'll ask clarifications."
- "The protocol selection should be guided by the workload characteristics."

## Concepts Introduced
- [[NLIP]] — A minimal, vendor-neutral ECMA-standard protocol for exchanging intent between heterogeneous agents; "the HTTP of intent."
- [[HTTP of Intent]] — The framing analogy: as HTTP neutrally transfers resources, NLIP neutrally transfers meaning between agents.
- [[Endpoint Intelligence Assumption]] — NLIP's design bet that both endpoints host enough intelligence to translate between their own language and the wire protocol.
- [[Five-Field Message Model]] — NLIP's whole data model: content, format, subformat (mandatory) plus a parsing hint and submessage content (optional).
- [[Cross-Protocol Mediation]] — Using NLIP as a northbound API with a translation agent bridging to a single-vendor southbound protocol.
- [[Protocol Selection by Workload]] — The practitioner heuristic for choosing NLIP, A2A, or a hybrid based on interoperability, governance, and determinism needs.
