---
aliases: ["heuristic evaluation function"]
tags: [games, heuristics, approximation]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["1:06:46", "1:07:47", "1:11:29"]
---
# Evaluation Function

A fast function that scores how good a state is, encoding prior knowledge, typically as a sum of feature-like terms. In chess it covers material, mobility, king safety and center control. It can be hand-designed or learned, and it resembles a value or Q-function in RL.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Depth-Limited Search]] (enables) — Supplies the value at the depth cutoff
- [[Value Iteration]] (related to) — Both approximate state value
