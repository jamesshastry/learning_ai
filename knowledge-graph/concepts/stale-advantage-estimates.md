---
aliases: ["advantage staleness"]
tags: [reinforcement-learning, stability]
type: concept
first_seen: cs224r/05
sources:
  - course: cs224r
    lecture: "05"
    timestamps: ["13:20", "19:09", "21:16"]
---
# Stale Advantage Estimates

Advantages are estimated from a finite batch under the old policy, so after many gradient steps they no longer describe the updated policy. Overfitting them gives unstable learning or collapse, for example a near-deterministic policy that stops exploring. This failure motivates keeping the new policy close to the old one.

## Key Points from Sources

- **cs224r Lecture 05**

## Related Concepts

- [[KL Divergence]] (related to) — A KL penalty keeps the advantages valid
- [[Clipped Surrogate Objective]] (related to) — Clipping removes the incentive to leave the valid region
