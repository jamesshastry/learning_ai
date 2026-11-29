---
aliases: ["planner and executor model"]
tags: [agent-architecture, planner-executor, kernel-optimization]
type: concept
first_seen: agentic-ai-summit-2026/142
sources:
  - course: agentic-ai-summit-2026
    lecture: "142"
    timestamps: ["02:24"]
---
# Planner-Executor Loop

The kernel optimization architecture: a planner agent measures the gap to roofline and picks optimization campaigns from a knowledge base, executor agents run them, outcomes (success, failure, constraints) are written back, end-to-end performance is measured, and the kernel is promoted or rejected.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 142**

## Related Concepts

- [[Gap to Roofline]] (enabled by) — gap to roofline is the objective the loop steers toward
