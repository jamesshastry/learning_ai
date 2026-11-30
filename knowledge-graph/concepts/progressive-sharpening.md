---
aliases: []
tags: [optimization, sharpness, dynamics, loss-landscape]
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
# Progressive Sharpening

The rise of $\lambda_{\max}$ during training. The quiz data show deeper nets cross $\eta\lambda_{\max}>2$ sooner (225, 375 and 575 updates for depths 16, 8 and 4), and the EoS paper finds more sharpening for narrow, deep nets and large datasets.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 10**

## Related Concepts

- [[Edge of Stability]] (prerequisite for) — Sharpness must rise to the threshold first
- [[Gradient Flow]] (contrasts with) — Gradient flow keeps raising sharpness past the threshold
- [[Edge of Stability]] (enables) — Sharpening reaches the stability threshold
