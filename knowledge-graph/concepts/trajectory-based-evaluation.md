---
aliases: ["trajectory evaluation", "trajectory quality"]
tags: [agent-evaluation, trajectory-evaluation, reliability]
type: concept
first_seen: agentic-ai-summit-2026/134
sources:
  - course: agentic-ai-summit-2026
    lecture: "134"
    timestamps: ["01:17", "03:46", "06:57"]
---
# Trajectory-Based Evaluation

Evaluating an agent by the sequence of tool calls and intermediate steps it takes, not only by its final answer. Used here to expose repeated reads, backtracking and dead-end searches, plus inconsistency across runs, none of which appear in the result.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 134**

## Related Concepts

- [[Agent Failure Taxonomy]] (benchmark for) — efficiency failures are only measurable at the trajectory level
- [[Setup Tools]] (enabled by) — trajectory inspection was what revealed the variance benefit of setup tools
