---
aliases: ["Hessian Eigenvalues"]
tags: [hessian, curvature]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Hessian Spectrum

The eigenvalues of the loss Hessian: magnitude gives sharpness or flatness, sign gives whether the direction curves up or down. Spectra are estimated with Lanczos iterations; empirically they decay smoothly and are mostly positive. The max eigenvalue (sharpness) is the focus of the next lecture.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Gauss-Newton Matrix]] (related to) — PSD substitute for the Hessian
- [[Saddle Point]] (prerequisite for) — Saddle defined by mixed-sign eigenvalues
- [[River Valley Loss Landscape]] (prerequisite for) — High-curvature oscillation vs. low-curvature progress
