---
aliases: ["loss of execution separation", "blast radius problem"]
tags: [security, isolation, blast-radius, reliability]
type: concept
first_seen: agentic-ai-summit-2026/74
sources:
  - course: agentic-ai-summit-2026
    lecture: "74"
    timestamps: ["02:30"]
---
# Execution Separation Loss

The collapse of static isolation boundaries that happens when an agent picks which external operations to run and in what order at runtime. With separation gone, containing the blast radius of a reliability failure or security compromise becomes very difficult.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 74**

## Related Concepts

- [[Sandbox Diversity]] (enables) — per-agent sandbox allocation is the platform's answer to restoring separation
