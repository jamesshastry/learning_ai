---
aliases: []
tags: [weight-decay, sharpness, normalization]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["18:05", "18:36", "19:33", "20:20"]
---
# Weight Decay and Sharpness

Higher weight decay gives higher final $\lambda_{\max}$, because decay shrinks the matrices and pushes constants into the RMSNorm gains, which makes the net sharper. Decaying the gains too removes this escape, so sharpness falls (ratio about 0.7). At a fixed $\eta\lambda_{wd}$ product, weight decay alone still decides sharpness.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Sharpness Reparameterization]] (related to) — The mechanism behind the effect
- [[Weight Norm Equilibrium]] (related to) — Shrunk matrices are offset by larger gains
- [[Edge of Stability]] (related to) — Sharpness is the quantity at the edge
