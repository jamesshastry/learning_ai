---
aliases: ["Orchestrator-Worker Pattern", "Centralized Orchestration", "Orchestrator Pattern", "Orchestrator-Workers"]
tags: [workflows, design-patterns, multi-agent, orchestration]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["12:12", "17:44"]
  - course: cs329z
    lecture: "08"
    timestamps: ["18:37", "19:44"]
---
# Orchestrator-Worker Pattern

One orchestrator agent divides the task, assigns work to specialized worker agents, receives their results, and decides what happens next. Central oversight simplifies coordination but the orchestrator can become a bottleneck. In a MAS the orchestrator tends to receive high-level goals rather than narrow subtasks.

## Key Points from Sources

- **cs329z Lecture 06**
- **cs329z Lecture 08**

## Related Concepts

- [[Parallelization]] (contrasts with) — Dynamic versus fixed fan-out
- [[STORM]] (part of) — STORM's LLM-chosen set of perspectives is orchestrator-workers
- [[Context Isolation]] (related to) — Sub-agents give workers isolated contexts
- [[Multi-Agent Orchestration]] (part of) — One of four core patterns
- [[Handoff vs Agent-as-Tool]] (related to) — Agent-as-tool is the call-level form of this pattern
- [[Task Ledger]] (uses) — Magentic-One's orchestrator maintains one
