---
aliases: ["L-infinity stopping criterion"]
tags: [mdp, optimization]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["52:49", "54:25", "1:05:24"]
---
# Convergence Tolerance

An iterative value algorithm stops when the maximum element-wise change between successive value sets (an L-infinity distance) is below a threshold such as 1e-5. The max ensures all states are close. Distances stay flat while states are being reached, then decay exponentially.

## Key Points from Sources

- **cs221 Lecture 07**

## Related Concepts

- [[Policy Evaluation]] (component of) — Termination test
- [[Value Iteration]] (component of) — Termination test
