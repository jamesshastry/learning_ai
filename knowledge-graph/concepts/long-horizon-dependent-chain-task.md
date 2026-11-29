---
aliases: ["chain task", "dependent chain"]
tags: [long-horizon-tasks, agent-reliability, error-propagation]
type: concept
first_seen: agentic-ai-summit-2026/155
sources:
  - course: agentic-ai-summit-2026
    lecture: "155"
    timestamps: ["00:51", "01:09"]
---
# Long-Horizon Dependent Chain Task

A multi-step task, roughly 20 steps in this bench, where each later step consumes the output of an earlier one. Single-task pass rates of 88-97% fall to 44-73% on chains even though no individual step got harder, because early mistakes propagate instead of being contained.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 155**

## Related Concepts

- [[API Failure Mode Taxonomy]] (component of) — chains are assembled from the individual failure-mode task types
- [[Golden Replay]] (enabled by) — golden replay is what certifies an assembled chain is correct
