---
aliases: ["river valley landscape", "River Valley"]
tags: [loss-landscape, optimization, learning-rate-schedule]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["13:00"]
  - course: cs312
    lecture: "08"
    timestamps: []
---
# River Valley Loss Landscape

A mental model in which training oscillates across high-curvature valley walls while making slow progress along the low-curvature river direction. High learning rates make hidden progress, and decaying the LR or averaging iterates reveals it. It predicts that re-warming the LR can make further progress.

## Key Points from Sources

- **cs312 Lecture 04**
- **cs312 Lecture 08**

## Related Concepts

- [[Warmup-Stable-Decay Schedule]] (enables) — Explains the sharp drop during the decay phase
- [[Polyak Averaging]] (enables) — Averaging estimates river-bottom loss
- [[Warmup-Stable-Decay Schedule]] (related to) — Wen et al. 2024 analyze WSD with this picture
- [[Noisy Quadratic Model]] (uses) — Classical theory behind it
