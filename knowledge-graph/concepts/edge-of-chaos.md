---
aliases: ["ordered-chaotic phase boundary"]
tags: [theory, initialization, phase-diagram]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["32:55", "33:27", "34:00", "35:18"]
---
# Edge of Chaos

The multiplier $\chi_1(\sigma_w,\sigma_b)$ is how fast two inputs become more or less correlated per layer. If $\chi_1<1$ (ordered phase, larger $\sigma_b$) inputs collapse onto each other and the net cannot tell them apart. If $\chi_1>1$ (chaotic phase, $\sigma_w$ much larger than $\sigma_b$) inputs are scrambled and decorrelate. At the boundary $\chi_1=1$ their relation is kept through depth.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Signal Propagation Theory]] (part of) — The central prediction of the theory
- [[Trainable Depth]] (prerequisite for) — chi_1 sets the depth scale
