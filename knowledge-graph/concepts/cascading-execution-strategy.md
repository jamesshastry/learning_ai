---
aliases: ["escalation strategy", "early stopping cascade", "weak-to-strong cascade"]
tags: [execution-strategy, latency-cost-tradeoff, model-routing]
type: concept
first_seen: agentic-ai-summit-2026/118
sources:
  - course: agentic-ai-summit-2026
    lecture: "118"
    timestamps: ["11:09", "12:18", "13:17"]
---
# Cascading Execution Strategy

Chaining model calls in escalation order — start with the weakest model and stop at a confidence threshold — to cut cost, or running the same candidates in parallel with early stopping to cut latency instead; at fixed quality it is a dial between speed and spend. The coding variant mirrors a law firm: weak-model rollouts, a stronger model enriching them, and a frontier-tier model writing the final patch, at ~3x lower cost.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 118**

## Related Concepts

- [[Horizontal Scaling (Best-of-N)]] (extends) — adds ordering and stopping rules to plain best-of-N
