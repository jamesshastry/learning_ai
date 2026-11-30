---
aliases: ["PDIS"]
tags: [offline-rl, variance-reduction]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["1:03:55", "1:04:16"]
---
# Per-Decision Importance Sampling

A variance-reduced importance sampling estimator that exploits temporal structure: later decisions cannot affect earlier rewards, so each reward is weighted only by ratios up to its time step. The same causality idea appeared in policy gradients.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Importance Sampling]] (example of) — Refinement of trajectory-level weighting
- [[Reward-to-Go]] (related to) — Same causality argument
