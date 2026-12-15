---
aliases: ["subagents", "multi-agent", "MAS", "Multi-Agent Systems"]
tags: [agents, multi-agent, context, architecture]
type: concept
first_seen: cmu-agents-f26/14
sources:
  - course: cmu-agents-f26
    lecture: "14"
    timestamps: ["36:48", "37:54", "39:51"]
  - course: cs329z
    lecture: "08"
    timestamps: ["05:01", "08:01", "10:24", "13:00"]
---
# Multi-Agent System

A collection of multiple agents oriented toward a shared task, where control flow lives in several places at once and each agent has its own context window. Designers must decide orchestration, communication, and coordination. It adds parallelism, specialization, focused context, and broader exploration at the cost of overhead, information loss, and complexity.

## Key Points from Sources

- **cmu-agents-f26 Lecture 14**
- **cs329z Lecture 08**

## Related Concepts

- [[Deep Research]] (related to) — Splitting work is easier for deep research than for code that agents must integrate.
- [[Multi-Agent Orchestration]] (uses) — Choice of how agents are run
- [[Multi-Agent Coordination]] (uses) — Task ownership, dependencies, and conflict resolution
- [[Agent-to-Agent Context Sharing]] (uses) — Standardized agent-to-agent communication
- [[Agent Failure Taxonomy]] (related to) — Catalogs why MAS fail
