---
aliases: ["skill consolidation", "Reflective Memory Consolidation", "consolidation"]
tags: [agents, memory, maintenance, agent-memory, reflection, memory-maintenance, memory-consolidation, streaming-data]
type: concept
first_seen: cmu-agents-f26/04
sources:
  - course: cmu-agents-f26
    lecture: "04"
    timestamps: ["01:08:00", "01:10:19"]
  - course: cs329z
    lecture: "07"
    timestamps: ["54:27", "1:00:58"]
  - course: agentic-ai-summit-2026
    lecture: "111"
    timestamps: ["02:44", "03:00"]
---
# Memory Consolidation

Processing memories before or after storing them (reflecting on trajectories, rewriting related facts into a compact form) so that later retrieval needs less reasoning. Reflexion and Generative Agents store reflections rather than only raw traces, and Sleep-Time Compute rewrites related preferences into one ranked statement.

## Key Points from Sources

- **cmu-agents-f26 Lecture 04**
- **cs329z Lecture 07**
- **agentic-ai-summit-2026 Lecture 111**

## Related Concepts

- [[External Agent Memory]] (part of) — Persistent memory requires lifecycle management rather than append-only storage.
- [[Reflexion]] (uses) — reflection step
- [[Sleep-Time Memory Update]] (related to) — offline consolidation
- [[Generative Agents]] (related to) — reflections in memory stream
- [[Retention Benchmark]] (enabled by) — the retention benchmark is what tunes consolidation batch size and cadence
