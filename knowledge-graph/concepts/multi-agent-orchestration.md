---
aliases: ["multi-agent orchestrations", "agent swarms"]
tags: [multi-agent, orchestration, architecture, agentic-ai, research-frontier]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["16:54", "19:59", "21:30", "23:14"]
  - course: agentic-ai-summit-2026
    lecture: "01"
    timestamps: ["02:02"]
---
# Multi-Agent Orchestration

The way multiple agents are organized and run. The lecture names four core patterns: independent (aggregator only), centralized (orchestrator), decentralized (swarm), and hybrid (orchestrator plus limited peer communication). Cost and communication overhead rise from independent and centralized toward swarms and hybrid, and the best choice is task dependent.

## Key Points from Sources

- **cs329z Lecture 08**
- **agentic-ai-summit-2026 Lecture 01**

## Related Concepts

- [[Orchestrator-Worker Pattern]] (composes) — Centralized variant
- [[Agent Swarm]] (composes) — Decentralized variant
- [[DyLAN]] (related to) — Learns a dynamic team instead of a fixed pattern
- [[Autonomous Reasoning Loop]] (extends) — Orchestration composes multiple reasoning agents into a coordinated system.
