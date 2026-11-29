---
aliases: ["optimization under constraints", "constrained policy search"]
tags: [optimization, constraints, revenue-management, scipy]
type: concept
first_seen: agentic-ai-summit-2026/92
sources:
  - course: agentic-ai-summit-2026
    lecture: "92"
    timestamps: ["26:55", "28:39", "36:26", "38:01"]
---
# Constrained Price Optimization

Maximizing an expected business reward (revenue = price x forecast demand) over a feasible action set subject to hard and soft constraints such as price bounds, limits on variance between consecutive prices, and ordering constraints between fare classes; implemented in the demo with SciPy over the market model's forward pass.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 92**

## Related Concepts

- [[Market Model]] (enabled by) — the objective is evaluated through the market model's forecast
