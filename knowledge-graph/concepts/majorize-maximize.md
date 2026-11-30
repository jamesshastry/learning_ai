---
aliases: ["MM algorithm"]
tags: [optimization, theory]
type: concept
first_seen: cs234/07
sources:
  - course: cs234
    lecture: "07"
    timestamps: ["31:25", "31:59"]
---
# Majorize-Maximize

An optimization scheme that repeatedly maximizes a surrogate lower bound that is tight at the current iterate. Because the current policy attains the bound value, the maximizer cannot be worse than it. Here the bound is the performance-difference lower bound.

## Key Points from Sources

- **cs234 Lecture 07**

## Related Concepts

- [[Monotonic Improvement Theory]] (part of) — The proof structure of the improvement guarantee
