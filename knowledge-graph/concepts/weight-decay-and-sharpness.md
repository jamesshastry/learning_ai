---
aliases: []
tags: [weight-decay, sharpness, normalization]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Weight Decay and Sharpness

Higher weight decay yields higher final $\lambda_{\max}$ (2.55, 5.95 and 14.9 for decay 0, .1 and .3) because decay shrinks matrices that RMSNorm gains compensate. Decaying the gains as well removes this compensation and lowers sharpness, and a fixed $\eta w$ does not fix it.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Weight Norm Equilibrium]] (related to) — Shrunk matrices are offset by larger gains
- [[Edge of Stability]] (related to) — Sharpness is the quantity at the edge
