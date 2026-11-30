---
aliases: []
tags: [induction, bayesian, compression]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Solomonoff Induction

Predicts the next bit by Bayesian inference over all programs with prior 2^-K(P_i). It combines Occam's razor, Bayes' rule, and a universal complexity measure. Its excess error is at most K(P) + H(P), so per-sample loss decays like K(P)/n. It is incomputable.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Minimum Description Length]] (prerequisite for) — MDL is the computable objective reformulation
- [[Kolmogorov Complexity]] (uses) — Prior is 2^-K
