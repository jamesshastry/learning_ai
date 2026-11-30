---
aliases: ["Progress Ledger"]
tags: [multi-agent, coordination, infrastructure]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["57:03", "57:42", "58:37"]
---
# Task Ledger

An explicit, updated account of the work agents need to do, including the objective, plan, assignments, dependencies, progress, and blockers. It guides what runs next and supports recovery when an agent stalls. Magentic-One keeps a task ledger and a progress ledger, and OpenAI's Symphony uses an issue tracker for the same role.

## Key Points from Sources

- **cs329z Lecture 08**

## Related Concepts

- [[Multi-Agent Coordination]] (component of) — Coordination infrastructure
- [[Orchestrator-Worker Pattern]] (enables) — Gives the orchestrator an explicit state to route work
