---
aliases: ["MAS", "Multi-Agent Systems"]
tags: [multi-agent, agents, architecture]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["05:01", "08:01", "10:24", "13:00"]
---
# Multi-Agent System

A collection of multiple agents oriented toward a shared task, where control flow lives in several places at once and each agent has its own context window. Designers must decide orchestration, communication, and coordination. It adds parallelism, specialization, focused context, and broader exploration at the cost of overhead, information loss, and complexity.

## Key Points from Sources

- **cs329z Lecture 08**

## Related Concepts

- [[Multi-Agent Orchestration]] (uses) — Choice of how agents are run
- [[Multi-Agent Coordination]] (uses) — Task ownership, dependencies, and conflict resolution
- [[Agent-to-Agent Context Sharing]] (uses) — Standardized agent-to-agent communication
- [[Agent Failure Taxonomy]] (related to) — Catalogs why MAS fail
