---
aliases: ["Harbor Framework", "open-source eval runner"]
tags: [framework, agent-evaluation, infrastructure, evals, benchmarks, tooling, sandboxes]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["24:32", "25:10", "46:36"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["10:31", "11:10"]
---
# Harbor

An open framework of tools for eval-driven development, encoding the lessons from building Terminal-Bench. It defines a standard task format, runs independent trials in local or cloud sandboxes, and acts as a rollout engine for evaluation, optimization and task QA. Tasks can be swapped across models, agents, sandboxes and skills.

## Key Points from Sources

- **cs329z Lecture 10**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Harbor Task Anatomy]] (composes) — Defines the task package format
- [[Agent Evaluation]] (enables) — Infrastructure for running agent evals at scale
- [[Harbor Task Anatomy]] (component of) — the unit of work Harbor executes
- [[Private Benchmarks]] (enables) — the standard tooling for building your own domain benchmark
