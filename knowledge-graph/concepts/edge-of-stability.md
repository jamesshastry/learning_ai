---
aliases: ["EoS"]
tags: [optimization, sharpness, dynamics, loss-landscape, stability]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["00:14", "05:30", "07:00"]
  - course: cs312
    lecture: "10"
    timestamps: ["13:41", "14:37", "14:54", "15:33"]
---
# Edge of Stability

Under full-batch gradient descent the top Hessian eigenvalue rises until $\eta\lambda_{\max}\approx 2$ and then hovers there. In this setting it always overshoots $2/\eta$ and then slowly drops. A larger LR pushes the overshoot higher, and a larger dataset overfits more slowly, so the run stays on the edge longer. At $\eta=0.2$, $N=256$ the median sits in $[3,6)$.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 10**

## Related Concepts

- [[Sharpness]] (related to) — The threshold is on the top Hessian eigenvalue
- [[Self-Stabilization]] (related to) — Oscillation lowers sharpness and keeps training at the edge
- [[Central Flow]] (prerequisite for) — The central flow models training in this regime
- [[Progressive Sharpening]] (related to) — Sharpening drives the run to the edge
- [[Learning Rate]] (related to) — Edge threshold is $2/\eta$
