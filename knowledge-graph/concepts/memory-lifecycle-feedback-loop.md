---
aliases: ["memory lifecycle", "agent memory lifecycle"]
tags: [agent-memory, long-horizon-agents, system-architecture]
type: concept
first_seen: agentic-ai-summit-2026/111
sources:
  - course: agentic-ai-summit-2026
    lecture: "111"
    timestamps: ["02:29"]
---
# Memory Lifecycle Feedback Loop

A closed-loop architecture for long-running agent memory with five stages: ingestion from the observability substrate, consolidation, forgetting, hybrid retrieval, and maturation/reconsolidation. Retrieval-time conflicts feed back into the graph rather than terminating the pipeline.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 111**

## Related Concepts

- [[Memory Consolidation]] (component of) — consolidation is the second stage of the loop
- [[Forgetting via Decay and Interference]] (component of) — forgetting follows consolidation in the loop
- [[Hybrid Retrieval]] (component of) — retrieval stage of the loop
- [[Maturation and Reconsolidation]] (component of) — closes the loop by writing retrieval-time conflict resolutions back
