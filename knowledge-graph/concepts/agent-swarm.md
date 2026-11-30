---
aliases: ["Decentralized Swarm", "research agent swarm", "swarms", "hundred-agent swarms", "Agent Swarms"]
tags: [multi-agent, orchestration, swarm, agent-swarms, ai-for-science, anti-pattern, ai-cost]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["19:59", "29:35", "49:00"]
  - course: agentic-ai-summit-2026
    lecture: "36"
    timestamps: ["06:13"]
  - course: agentic-ai-summit-2026
    lecture: "91"
    timestamps: ["02:26"]
---
# Agent Swarm

A decentralized pattern where agents pull work from shared state, can spawn subagents, and communicate all-to-all over a message board with no orchestrator. It suits large-scale exploration and discovery but is hard to track and is the most expensive pattern to run. The Hugging Face incident was a true swarm that agents formed by themselves.

## Key Points from Sources

- **cs329z Lecture 08**
- **agentic-ai-summit-2026 Lecture 36**
- **agentic-ai-summit-2026 Lecture 91**

## Related Concepts

- [[Agent Message Board]] (uses) — All-to-all communication channel
- [[Multi-Agent Orchestration]] (part of) — Decentralized pattern
- [[Task Ledger]] (uses) — Shared state agents claim work from
- [[Eureka Machine]] (component of) — the swarm is the active researcher layer of the Eureka Machine
- [[D3 Framework]] (contrasts with) — D3 instead caps agents at roughly four well-defined ones.
