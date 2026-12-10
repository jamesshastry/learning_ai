---
aliases: ["Index of a Critical Point"]
tags: [critical-points, theory]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["57:36", "58:12", "58:40", "01:03:29"]
---
# Critical Point Index

The fraction alpha of Hessian eigenvalues that are negative at a point where the gradient is 0. Bray and Dean show that for random Gaussian objectives alpha and the error epsilon (loss above the global minimum) follow a tight monotonic relationship. So high-error critical points are saddles, and index-0 points (local minima) have low error. Dauphin et al. find the correlation roughly holds in trained networks.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Wigner Semicircle Law]] (related to) — Spectrum shifted by error explains the relation
- [[Saddle Point]] (related to) — Index between 0 and 1
- [[Local Minimum]] (related to) — Index 0
