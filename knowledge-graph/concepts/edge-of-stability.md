---
aliases: ["EoS"]
tags: [optimization, sharpness, dynamics, loss-landscape, stability]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Edge of Stability

The regime in which full-batch gradient descent on a neural network drives sharpness up until it reaches $2/\eta$ and then hovers there, instead of diverging as a quadratic would. The loss decreases non-monotonically with spikes while sharpness equilibrates at a threshold set by the learning rate.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 10**

## Related Concepts

- [[Sharpness]] (uses) — The threshold is on the top Hessian eigenvalue
- [[Self-Stabilization]] (enables) — Oscillation reduces sharpness and keeps training at the edge
- [[Central Flow]] (prerequisite for) — The central flow models training in this regime
- [[Progressive Sharpening]] (prerequisite for) — Sharpening drives the run to the edge
- [[Learning Rate]] (related to) — Edge threshold is $2/\eta$
