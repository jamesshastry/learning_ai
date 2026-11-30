---
aliases: ["Matrix Inverse Policy Evaluation"]
tags: [policy-evaluation, linear-algebra]
type: concept
first_seen: cs234/02
sources:
  - course: cs234
    lecture: "02"
    timestamps: ["10:25", "11:41"]
---
# Analytic Solution for MRP Value

For a finite MRP, the Bellman equation V = R + gamma P V rearranges to (I - gamma P) V = R, giving V = (I - gamma P)^{-1} R. It costs about O(N^3) in the number of states and requires the matrix to be invertible, so it is impractical for large state spaces.

## Key Points from Sources

- **cs234 Lecture 02**

## Related Concepts

- [[Bellman Equation]] (uses) — Matrix form of the Bellman equation
- [[Policy Evaluation]] (contrasts with) — Iterative dynamic programming avoids the inverse at O(S^2) per sweep
