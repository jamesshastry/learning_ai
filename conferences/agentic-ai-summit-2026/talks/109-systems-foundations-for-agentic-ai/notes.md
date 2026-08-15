---
type: Talk Notes
title: "Systems Foundations for Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "109"
speaker: Johann Schleier-Smith
speaker_org: Temporal Technologies
session_type: talk
video: https://youtube.com/watch?v=brPTwEo5h-c
tags: [durable-execution, agent-infrastructure, reliability, temporal, agent-harness, observability, systems-abstractions]
timestamp: 2026-08-13T00:00:00Z
---

# Systems Foundations for Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Johann Schleier-Smith (Temporal Technologies)
**Video:** [YouTube](https://youtube.com/watch?v=brPTwEo5h-c)

## TL;DR
Agentic applications are systems: they stitch together many components (knowledge bases, inventory, ERP, payments, escalations, email) and must satisfy cross-cutting concerns — reliability, efficiency, security, and evolvability — that traditional code interleaves messily with business logic. Schleier-Smith argues that durable execution is the abstraction that separates the two: Temporal's open-source (MIT, backed by Postgres or Cassandra) runtime lets you write ordinary Python or TypeScript and get crash-proof execution, recovering state either by saving it or recomputing it, selected via simple annotations on the code. He grounds this in production use — OpenAI runs ChatGPT Images and Codex on the web on Temporal, alongside Nvidia, Cursor, SpaceX, Lovable, and Replit — and observes that agentic workloads are genuinely new: non-deterministic yet input-forgiving, threatened as much by agent bad judgment (an accidental `rm -rf`) as by prompt injection, and bursty enough to call for serverless. He closes by framing a spectrum of agency (level 1 code-driven control flow with LLMs at fixed points, through level 3 agentic loops, up to self-evolving agents) where more agency is not automatically better, and announces the Temporal Agent Harness — unsupported-but-on-GitHub abstractions that let you plug in an inner harness (open code, OpenAI Agents SDK, Pydantic) and move along that spectrum without a rewrite, getting durability plus observability into reasoning steps, tool calls, and human approvals.

## Key Takeaways
- Agentic systems force the same cross-cutting concerns as any distributed system — reliability, efficiency, security, evolvability (including scalability and upgrades) — and traditionally these get interleaved with business logic.
- A concrete customer-service returns agent already needs retries in many places, queuing for load, and state management across the whole process; each is a place things go sideways.
- **Durable execution** is the one takeaway: it puts system logic on one side and application concerns on the other, isolating them.
- Crash recovery has exactly two options — save the state or recompute it. Temporal exposes both as simple annotations you place on ordinary code: "here's what to recompute, here's where to save state." That's the trick.
- Temporal open source is MIT-licensed, backs onto Postgres or Cassandra, and works in regular programming languages (Python, TypeScript); a cloud product exists too, plus distributed-systems primitives from ordinary language constructs.
- OpenAI (per its VP of application infrastructure) uses Temporal for ChatGPT Images and Codex on the web, plus infrastructure control planes, data connectors that build and maintain RAG indexes, and traditional business processes; Nvidia, Cursor, SpaceX, Lovable, and Replit are also cited.
- LLM workloads differ from prior systems workloads: non-determinism means validating and storing responses, but the flip side is fuzziness that makes them forgiving of their inputs.
- The best agent security threat model is not just adversarial input (prompt injection, alignment) but plain bad judgment — an agent accidentally running `rm -rf` — and that drives Temporal's design considerations; the execution profile (interacting with the world, bursty load) argues for careful state capture and serverless.
- There is a **spectrum of agency** and more agency is not always better: level 1 (regular code drives control flow, LLMs inserted at specific points) reliably handles a huge class of jobs like summarization; level 3 is the LLM-decides-everything agentic loop; self-evolving agents sit at the far end and are often the wrong tool.
- The Temporal Agent Harness (announced at the talk, GitHub, not yet a supported product) layers agent abstractions on durable execution so you can swap the inner harness (open code, OpenAI Agents SDK with its sandboxing, Pydantic), plug in tools, and front it with Slack or Teams — and get observability into agent reasoning, tool calls, and human approvals for free.

## Detailed Notes

### 00:02 — Framing: agentic AI as a systems problem
Schleier-Smith opens by polling the room on familiarity with Temporal (a few hands; fewer actual users) and sets expectations for a high-level overview, with a hands-on workshop following in the same room. He defines the frame: a system creates functionality by composing many components, and in AI there are a lot of components. Beyond core functionality sit the cross-cutting concerns — reliability (Temporal's deep expertise), efficiency, security, and evolvability, where evolvability covers both scalability and the ability to do upgrades.

### 01:10 — Reliability, illustrated by a returns agent
To make reliability concrete he sketches a customer service agent handling returns. It must connect to knowledge bases, inventory, and ERP; handle payments; support escalations; and send emails. Making that work reliably means retries scattered throughout, queuing to absorb load, and state management to track the process end to end — each a failure surface the builder must account for one way or another. The structural problem is that software traditionally interleaves application concerns (business logic) with systems concerns (reliability and the rest).

### 01:57 — Durable execution and crash-proof code
The single takeaway of the talk: durable execution lets you write code that puts system logic on one side and application concerns on the other, genuinely isolated. The Temporal open-source project builds crash-proof applications under an MIT license, backed by databases such as Postgres or Cassandra, with a cloud product alongside. Crucially you write regular code in regular languages — Python, TypeScript, whatever — and get crash-proof execution. Recovery after a crash reduces to two mechanisms: save the state or recompute it. Temporal exposes this as simple annotations you place on the code declaring what to recompute and where to save state — "if there's a trick, that's the trick" — plus distributed systems built from ordinary language primitives.

### 03:25 — Who's running on Temporal
He cites Temporal's users, leading with OpenAI's VP of application infrastructure. Notable applications include ChatGPT Images, where a whole series of steps must all happen reliably to produce the image, and Codex on the web. The broader footprint spans infrastructure control planes, data connectors (effectively building and maintaining RAG indexes), and traditional business processes. Across the ecosystem he names Nvidia, Cursor, SpaceX, Lovable, and Replit as users enabling agentic AI on the stack.

### 04:23 — What makes agentic workloads different
Turning to observations from working across the ecosystem, he notes "agent" means different things to different people; in a business context it's simply a system that gets something done. His AI Foundations team spends its time on the right abstractions and the tradeoffs agentic workloads impose — how to slice them, which point in the space to pick, and where to expose a knob instead. Agentic AI is a genuinely different workload from anything systems people have dealt with before, which makes rethinking the abstractions fun. Non-determinism means LLM responses must be validated and stored, but its flip side is that LLMs are fuzzy and therefore forgiving of their inputs. On security, the usual adversarial-input threats (prompt injection, alignment) are joined by a threat model he considers just as valuable: agent bad judgment — an agent running `rm -rf` by accident, not maliciously — and this drives many design considerations. The execution profile matters too: agents interact with the world, so you want to capture state and write things down carefully, and load is bursty, which calls for serverless.

### 06:26 — The spectrum of agency
A second cross-ecosystem observation: there is a spectrum of agency, and the right solution for a given application can come from anywhere along it — more agency is not always better. People typically picture level three, the agentic loop where the LLM makes all decisions about what happens next. But at level one, a huge number of applications — summarization among them — are done well by regular code driving the control flow with LLMs inserted at very specific points; that can be very reliable, and if it gets the job done it is probably the right solution. At the far end sit self-evolving agents, now appearing in some harnesses; there is a reason for them, but they are likely not the right tool for most jobs. Temporal's abstraction goal is to let you dial agency in and move back and forth along the spectrum without rewriting your entire application.

### 07:43 — The Temporal Agent Harness
He announces the Temporal Agent Harness, shared at the talk — not yet a supported product, but starred-on-GitHub-and-hopefully-soon, with a QR code to follow. It is a set of abstractions on top of Temporal's core durable execution primitives that make it easy to build practical agents. You plug in the inner harness — a coding agent like open code, the OpenAI Agents SDK with its sandboxing functionality, Pydantic, any of these — reflecting deliberate work to embrace the ecosystem, and you plug in your tools and your interface, whether Slack or Teams.

### 08:38 — Observability as a byproduct, and close
He shows a screen grab of an open code session in which he was fixing a bug in a simple program, run under the agent harness. Beyond durability and the reliability needed to run at scale, he gets observability effectively for free as part of the package: the ability to dive in and see what the agent was reasoning about at each step, what the tool calls were, and what human approvals happened along the way. That, he argues, is the benefit of being thoughtful about the abstractions you bring into your agentic AI. He closes by inviting the audience to stay for the hands-on Temporal workshop in the same room.

## Notable Quotes
- "Traditionally software interleaves the application concerns the business logic with the systems concerns things like reliability and the other systems concerns that we've talked about."
- "How do you recover after a crash? Well, there's basically two ways to get that state back. You can either save it or you can recompute it."
- "A great threat model when you're thinking about agents is is actually just bad judgment, right? because they like it happens that RM-RF."
- "Actually the more agency you have it's not always a better thing."

## Concepts Introduced
- [[Durable Execution]] — Execution model that separates system logic from application logic so ordinary code survives crashes.
- [[Crash-Proof Application]] — An application that recovers full state after failure by either saving or recomputing it.
- [[Spectrum of Agency]] — A range from code-driven control flow with pinpoint LLM calls up to self-evolving agents, where more agency is not always better.
- [[Temporal Agent Harness]] — Agent abstractions layered on durable execution that let you swap inner harnesses and tools without rewriting the application.
- [[Agent Bad Judgment]] — A threat model in which an agent causes harm by accident rather than through adversarial input.
- [[Cross-Cutting Systems Concerns]] — Reliability, efficiency, security, and evolvability, which cut across every component of an AI system.
