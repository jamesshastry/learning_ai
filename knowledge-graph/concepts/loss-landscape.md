---
aliases: []
tags: [loss-landscape, optimization]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["00:29", "02:20", "04:30"]
---
# Loss Landscape

The relationship between the loss and the parameters, $L(\theta)$. No property is guaranteed in advance: the architecture changes it (residual connections make a bumpy landscape smooth), and it can even be optimized to show any picture. People study it with slices, isolated parts, toy models, and summary statistics. The lecture gives three mental models: basins, river valley, and critical points.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Mode Connectivity]] (related to) — Mental model 1 (basins)
- [[River Valley Loss Landscape]] (related to) — Mental model 2
- [[Saddle Point]] (related to) — Mental model 3 (critical points)
- [[Hessian Spectrum]] (related to) — Local curvature summary of the landscape
