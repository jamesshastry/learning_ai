---
aliases: ["skill consolidation", "consolidation"]
tags: [agents, memory, maintenance, agent-memory, memory-consolidation, streaming-data]
type: concept
first_seen: cmu-agents-f26/04
sources:
  - course: cmu-agents-f26
    lecture: "04"
    timestamps: ["01:08:00", "01:10:19"]
  - course: agentic-ai-summit-2026
    lecture: "111"
    timestamps: ["02:44", "03:00"]
---
# Memory Consolidation

The dedup-and-merge stage that turns ingested traces into stable memory candidates, described as the agent analogue of sleeping. Its cadence is domain dependent and not necessarily temporal — Formula 1 race-day telemetry, off-week, and season scale each imply different batching.

## Key Points from Sources

- **cmu-agents-f26 Lecture 04**
- **agentic-ai-summit-2026 Lecture 111**

## Related Concepts

- [[External Agent Memory]] (part of) — Persistent memory requires lifecycle management rather than append-only storage.
- [[Retention Benchmark]] (enabled by) — the retention benchmark is what tunes consolidation batch size and cadence
