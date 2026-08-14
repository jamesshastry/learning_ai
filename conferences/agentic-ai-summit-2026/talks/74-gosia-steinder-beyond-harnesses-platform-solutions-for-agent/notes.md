---
type: Talk Notes
title: "Beyond Harnesses: Platform Solutions for Agent Reliability, Security, and Efficiency"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "74"
speaker: Gosia Steinder
speaker_org: IBM Research
track: compass
session_type: talk
video: https://youtube.com/watch?v=unw0QvrfhKE
tags: [agent-infrastructure, agent-platform, agent-harness, sandboxing, agent-identity, kubernetes, reliability, security]
timestamp: 2026-08-13T00:00:00Z
---

# Beyond Harnesses: Platform Solutions for Agent Reliability, Security, and Efficiency

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Gosia Steinder (IBM Research)
**Video:** [YouTube](https://youtube.com/watch?v=unw0QvrfhKE)

## TL;DR
Steinder argues that agentic applications are the most non-deterministic and unreliable component ever introduced into enterprise architectures, and that today's answer — an ever-multiplying pile of application-layer frameworks and harnesses — is the wrong place to solve the problem. Agents break core platform assumptions: instructions are open-ended, the set and order of tool calls is decided at runtime, and execution separation collapses so that blast radius for reliability and security incidents is hard to bound. Drawing the analogy to the containers/Kubernetes wave — where a divergent ecosystem eventually identified common patterns, standardized, and consolidated onto shared semantics — she proposes pushing reliability, security, and efficiency concerns down into an agent platform layer built on existing cloud standards. IBM Research's prototype does this via interception and a gateway (originally Envoy, now moving to a more efficient Rust proxy), agent identity with delegation and policy-based access, tool-correctness and data-flow analysis outside the agent, and a runtime that decomposes the agent loop into a durable session plus a diverse pool of sandboxes. Early results show infrastructure savings from flexible sandbox allocation and sandbox reuse where security policy permits.

*Note: the recording has extensive audio dropouts; roughly half the transcript is fragmentary. These notes cover only what is legible.*

## Key Takeaways
- Agentic applications break platform assumptions in a specific way: they take open-ended instructions, decide *which* operations to execute against the external world at runtime, and decide their *order* at runtime — so static reasoning about behavior no longer holds.
- Losing execution separation is the central security/reliability problem: once agent work is no longer isolated per operation, controlling the blast radius of a failure or compromise becomes very hard.
- Failure diagnosis is a distinct problem from failure prevention — if you cannot tell whether an agent is succeeding, converging toward its goal, or hung, you also cannot recover from the failure; this is worsened by the semantic gap between agent reasoning and the schema-based, constantly changing nature of real-world interfaces.
- Everything today is solved in the application layer through frameworks and harnesses, of which there are plenty and a new batch every few months — Steinder reads this proliferation as an early-wave experimentation signal, not a stable end state.
- The historical parallel is containers: divergent ecosystems, then the industry identified common patterns, standardized on them, and consolidated (Unix/container semantics) — agents are at the pre-consolidation stage of the same curve.
- A platform must handle three distinct classes of agent: self-implemented agents (full control via framework/SDK), harnessed agents (controllable via hooks and plugins), and black-box agents (controllable only by observing from the outside) — interception is what covers all three.
- The security model is identity-centric: give the agent an identity, use it for delegation flows, and enforce policy-based access; correctness of tools and data-flow analysis are kept as logic independent of and outside the agent.
- The platform is deliberately built on existing cloud standards — identity standards, policy languages, orchestration on Kubernetes, and a gateway approach originally on Envoy proxy, now moving to a more efficient Rust proxy implementation.
- Decomposing the agent loop into a durable session (where context and execution state are managed) plus a provisioned diversity of sandboxes yields better resiliency, accuracy, and performance — and real infrastructure savings, since model-bound agents don't need the most expensive sandbox type and sandboxes can be reused where security policy allows.

## Detailed Notes

### 00:09 — Agents as a new class of distributed application
The framing is the arc of distributed computing: applications spread across the data center and the globe, sitting on an infrastructure layer that supplies resiliency, availability, and efficiency. Agentic applications are cast as the most non-deterministic and unreliable component ever introduced into enterprise architectures, and therefore as something that will require a new foundation — a new operating system layer — rather than only new libraries.

### 01:10 — Why the existing foundation isn't enough
The nuance: AI applications *are* applications, and they can run perfectly well on the existing foundation. The problem is that the existing foundation does nothing to help with the novel challenges agents create. Specifically, agents take open-ended instructions, execute operations against the external world, choose which of those operations to use at runtime, and order them at runtime. That combination breaks several assumptions the current platform layer is built on.

### 02:30 — Losing execution separation and blast radius
The security and resiliency consequence of runtime-decided execution is the loss of execution separation. Once that separation is gone, controlling the blast radius of reliability and security issues becomes very difficult — an agent's misstep or compromise is no longer contained to a narrow, statically known boundary.

### 03:17 — Diagnosis, convergence, and the semantic gap
Because agents sit on top of AI models, errors are unreliable and unpredictable. Determining whether an agent is succeeding, converging toward its goal, or simply hung is hard — and diagnosis is prerequisite to recovery: if you cannot determine what the problem is, you cannot recover from it. Compounding this is a semantic gap between how the agent thinks about what it should be doing and the schema-based nature of real-world interfaces, which change constantly and keep introducing new errors.

### 04:13 — Today's answer: harnesses, and why that's a phase
All of this is currently addressed in the application layer: frameworks and harnesses, a plentiful supply of them, with new ones appearing every few months. Steinder treats their sheer existence as evidence of an experimentation phase rather than of a solved problem.

### 04:53 — The container precedent
The analogy is the containers and container platforms wave: divergent ecosystems formed around the technology, then the industry identified the common patterns, standardized on them, and consolidated — ending up with shared Unix/container semantics. The implication is that agent harnesses are in the divergent-ecosystem stage and the durable patterns they encode belong in a standardized platform layer.

### 05:39 — Three kinds of agents, and interception as the common lever
IBM Research's approach starts from a taxonomy of agents an organization actually runs: (1) agents implemented in-house on some framework or SDK, over which there is complete control; (2) agents inside well-known harnesses, controllable via hooks and plugins; and (3) black-box agents, which can only be controlled by observing them from the outside. Interception is the mechanism that spans all three, since it does not require cooperation from the agent itself.

### 06:45 — Identity, permissions, and agent-external correctness logic
The control plane is built around a permission system anchored in agent identity: an identity for the agent, delegation flows built on that identity, and policy-based access control. Critically, the correctness logic lives *outside* the agent — the platform manages the correctness of the tools agents use and performs data-flow analysis to understand and control how data moves.

### 07:56 — Built on existing cloud standards
Rather than inventing a parallel stack, the platform reuses what the cloud already has: existing identity standards, existing policy languages, orchestration on Kubernetes, and gateway-based enforcement. The gateway was originally based on Envoy proxy; they are moving to a more efficient Rust proxy implementation (project name unintelligible in the recording).

### 08:49 — Decomposing the agent loop: durable sessions plus diverse sandboxes
The second half of the platform story is runtime evolution: break the agent loop into components, with a durable session that owns context and execution state, backed by a provisioned diversity of sandboxes. This yields better resiliency, accuracy, and performance.

### 09:25 — Efficiency results
Encouraging early results on cost: significant infrastructure savings, particularly for model-bound agents. Because sandboxes can be flexibly allocated, not every agent needs the most expensive sandbox type — and those can be quite expensive. Where security policy allows, sandboxes can also be reused across certain classes of agents.

## Notable Quotes
- "AI applications are applications, they can run on existing foundation. The problem really is that this foundation doesn't really do much to help solve the novel challenges that are occurring with [agentic] applications."
- "We have black box agents that we cannot do anything about — those we can only control by observing them on the outside."
- "The industry identified [patterns], standardized on them and consolidated, end up with Unix and [container] semantics in the first wave."
- "We can flexibly allocate sandboxes, so not all agents require most expensive sandboxes — and they can be quite expensive — and we can also reuse sandboxes for certain types of agents where security policy allows that."

## Concepts Introduced
- [[Agent Harness]] — application-layer framework wrapping an agent to supply reliability, control, and tool-use scaffolding; proliferating rapidly and, in this talk, a transitional rather than final answer.
- [[Agent Platform Layer]] — an OS/infrastructure-level layer that absorbs agent reliability, security, and efficiency concerns out of the application layer, built on existing cloud standards.
- [[Execution Separation Loss]] — the collapse of static isolation boundaries when an agent chooses and orders its external operations at runtime, making blast radius hard to contain.
- [[Interception-Based Agent Control]] — enforcing platform policy by intercepting an agent's outward interactions rather than modifying it, so the same controls cover self-built, harnessed, and black-box agents.
- [[Agent Identity]] — a first-class identity issued to an agent, used for delegation flows and policy-based access control in the platform's permission system.
- [[Durable Agent Session]] — a persistent component of a decomposed agent loop that owns context and execution state independently of the compute running each step.
- [[Sandbox Diversity]] — provisioning a range of sandbox types with different cost/isolation profiles and allocating (or reusing) them per agent, rather than defaulting everything to the most expensive option.
