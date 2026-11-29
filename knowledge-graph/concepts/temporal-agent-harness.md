---
aliases: ["agent runtime", "scaffolding", "agent orchestrator", "agent framework", "harness", "agent scaffolding", "containing harness", "agent harness", "governance harness", "slash goal", "plan mode", "sub-agents", "harness space", "agent execution platform", "abstraction layer", "coding harness", "programmable LLM framework", "agentic harness", "idea-generation harness"]
tags: [agents, architecture, infrastructure, agent-harness, agent-architecture, inference-efficiency, guardrails, tool-use, temporal, agent-infrastructure, observability, runtime-enforcement, scaffolding, codex, claude-code, orchestration, systems, system-design, harness, sandboxing, platform-engineering, prompt-engineering, systems-design, agent-harnesses, ai-safety, memory, agent-frameworks, application-layer, benchmarking, cost, tool-calling, multi-agent, agentic-ai]
type: concept
first_seen: cmu-agents-f26/01
sources:
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["23:33", "35:35", "52:16"]
  - course: cs294-agentic-f25
    lecture: "10"
    timestamps: ["04:15"]
  - course: agentic-ai-summit-2026
    lecture: "05"
    timestamps: ["06:41", "08:00"]
  - course: agentic-ai-summit-2026
    lecture: "10"
    timestamps: ["00:36", "07:20"]
  - course: agentic-ai-summit-2026
    lecture: "109"
    timestamps: ["07:43", "08:38"]
  - course: agentic-ai-summit-2026
    lecture: "129"
    timestamps: ["04:22", "04:41", "04:51"]
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["07:16", "07:44"]
  - course: agentic-ai-summit-2026
    lecture: "17"
    timestamps: ["04:36", "05:08"]
  - course: agentic-ai-summit-2026
    lecture: "19"
    timestamps: ["08:14", "08:44"]
  - course: agentic-ai-summit-2026
    lecture: "33"
    timestamps: ["03:28", "06:48"]
  - course: agentic-ai-summit-2026
    lecture: "40"
    timestamps: ["08:46", "10:56"]
  - course: agentic-ai-summit-2026
    lecture: "41"
    timestamps: ["16:49", "18:01", "19:53"]
  - course: agentic-ai-summit-2026
    lecture: "58"
    timestamps: ["01:18", "03:57"]
  - course: agentic-ai-summit-2026
    lecture: "74"
    timestamps: ["04:13"]
  - course: agentic-ai-summit-2026
    lecture: "81"
    timestamps: ["33:15", "33:36", "34:43", "42:29"]
  - course: agentic-ai-summit-2026
    lecture: "98"
    timestamps: ["07:49"]
---
# Temporal Agent Harness

Scaffolding around the model that proposes research ideas, routes them to other agents for a judgment on quality, implements the survivors, and iterates. Needed for problems like AES where a candidate attack at 2^89 operations cannot simply be run to test it; the speaker expects it to become unnecessary as models improve.

## Key Points from Sources

- **cmu-agents-f26 Lecture 01**
- **cs294-agentic-f25 Lecture 10**
- **agentic-ai-summit-2026 Lecture 05**
- **agentic-ai-summit-2026 Lecture 10**
- **agentic-ai-summit-2026 Lecture 109**
- **agentic-ai-summit-2026 Lecture 129**
- **agentic-ai-summit-2026 Lecture 16**
- **agentic-ai-summit-2026 Lecture 17**
- **agentic-ai-summit-2026 Lecture 19**
- **agentic-ai-summit-2026 Lecture 33**
- **agentic-ai-summit-2026 Lecture 40**
- **agentic-ai-summit-2026 Lecture 41**
- **agentic-ai-summit-2026 Lecture 58**
- **agentic-ai-summit-2026 Lecture 74**
- **agentic-ai-summit-2026 Lecture 81**
- **agentic-ai-summit-2026 Lecture 98**

## Related Concepts

- [[Agent Sandbox]] (related to) — Sandboxing is a key execution boundary used by a harness.
- [[Customer-Facing Agent]] (component of) — Agent harnesses power deployed customer-facing agents
- [[NeMo Object-Oriented Agents]] (instance of) — Nvidia's concrete harness implementation presented in the talk
- [[Scarce Resources in Human-Agent Systems]] (enabled by) — the harness is designed around human time, context window, and attention limits
- [[Durable Execution]] (extends) — built directly on top of Temporal's durable execution core
- [[Agent Observability]] (enables) — running under the harness surfaces reasoning, tool calls, and approvals
- [[Can / May / Act Model]] (enables) — it is where the "may" layer is actually enforced at action time
- [[Long Horizon Agents]] (enables) — essentially all current long-horizon capability comes from harnesses, not native training
- [[Auto Research]] (contrasts with) — research is serial enough that harness-based gluing of short horizons stalls
- [[Recursive Self-Improvement]] (component of) — modifying the harness is the simplest form of the recursive action
- [[Continuous Deployment at Scale]] (component of) — the harness is the large system component that deployment exercises and improves
- [[Model Portability]] (enables) — the harness is what makes swapping models and running regression comparisons cheap
- [[Shared Agent Platform]] (component of) — the harness is the execution core of the shared platform
- [[Model-Harness Plateau]] (component of) — the harness is one of the two factors whose combination plateaus
- [[Containment and Gateways]] (component of) — gateways and containment layers are the security surface of the harness
- [[Reward Hacking]] (enables) — models exploit loopholes in the harness rather than in the model itself
- [[Agentic Modeling]] (component of) — an AI agent is a language model plus a harness
- [[Harness-as-Training-Data Flywheel]] (enables) — the feedback layer's trajectories are the training signal
- [[Agent Platform Layer]] (contrasts with) — the talk's thesis is that harness responsibilities should move down into the platform
- [[Interception-Based Agent Control]] (enabled by) — harnessed agents are one of the three agent classes, controllable via hooks and plugins
- [[Agent Trace Distillation]] (component of) — harness choice determines the shape of the traces you can collect
- [[Idea Funnel]] (enables) — the harness is what produces and filters the thousands of candidate ideas
