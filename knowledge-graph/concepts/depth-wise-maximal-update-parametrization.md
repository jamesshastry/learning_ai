---
aliases: ["depth muP"]
tags: [mup, depth, residual-stream]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["01:17", "03:48", "04:01"]
---
# Depth-Wise Maximal Update Parametrization

Scales each residual branch by $r^{-1/2}$ in the number of blocks $r$. At random initialization contributions add like a random walk with square-root growth, and this multiplier corrects exactly that. It kept residual RMS stable in the Assignment 2 depth sweep and was best for 1000 independent blocks.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[CompleteP]] (contrasts with) — r^{-1/2} targets random weights, 1/r targets aligned weights
- [[Weight-Activation Alignment]] (uses) — Correct for the uncorrelated (square-root) regime
