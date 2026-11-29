---
aliases: []
tags: [dynamic-mode-decomposition, eigenvalues]
type: concept
first_seen: scientific-computing/83
sources:
  - course: scientific-computing
    lecture: "83"
    timestamps: ["06:02", "06:19", "19:26"]
---
# Exact DMD

An elegant, easy-to-implement DMD algorithm that goes after the dynamics matrix A directly, but under noise it biases eigenvalues into the unit circle so reconstructions and forecasts decay to zero.

## Key Points from Sources

- **scientific-computing Lecture 83**

## Related Concepts

- [[Dynamic Mode Decomposition]] (contrasts with) — Exact DMD is less robust; its noise-biased eigenvalues cause decaying reconstructions.
