---
aliases: ["pseudospectral filtering", "spectral filtering", "frequency filter"]
tags: [pseudo-spectral, numerical-stiffness, spectral-filtering, frequency-domain]
type: concept
first_seen: scientific-computing/58
sources:
  - course: scientific-computing
    lecture: "58"
    timestamps: ["00:19", "03:33", "07:05"]
  - course: scientific-computing
    lecture: "68"
    timestamps: ["03:35", "04:32", "05:25"]
---
# Pseudo-Spectral Method with Filtering

A technique that solves the problematic linear part of a PDE exactly using an integrating factor in Fourier space, while handling the nonlinear term by looping in and out of physical space, thereby removing numerical stiffness and allowing much larger time steps.

## Key Points from Sources

- **scientific-computing Lecture 58**
- **scientific-computing Lecture 68**

## Related Concepts

- [[Integrating Factor]] (composes) — Uses the integrating-factor method to solve the linear part explicitly.
- [[Numerical Stiffness]] (related to) — Designed specifically to overcome numerical stiffness from higher derivatives.
- [[Gaussian Filter]] (composes) — The filter used is a Gaussian centered at the frequency of interest.
- [[Noise]] (contrasts with) — Filtering removes noise at frequencies away from the signal of interest.
