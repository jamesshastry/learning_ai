---
aliases: ["in and out of the Fourier domain", "U-hat to V-hat stepping"]
tags: [pseudo-spectral, nonlinear-terms]
type: concept
first_seen: scientific-computing/58
sources:
  - course: scientific-computing
    lecture: "58"
    timestamps: ["07:19", "09:51", "10:36"]
---
# Physical-Spectral Domain Looping

The algorithmic pattern of stepping in the transformed variable V, returning to U-hat then to physical U to recompute the nonlinear term via FFT, and stepping again, because nonlinear terms must be evaluated in physical space.

## Key Points from Sources

- **scientific-computing Lecture 58**

## Related Concepts

- [[Pseudo-Spectral Method with Filtering]] (part of) — Handles the nonlinear term while the linear part is solved exactly.
- [[Fourier Transform]] (related to) — Requires repeated forward and inverse Fourier transforms per step.
