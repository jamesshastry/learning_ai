---
aliases: ["Hessian Eigenvalues"]
tags: [hessian, curvature]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["26:31", "27:23", "32:10", "38:05"]
---
# Hessian Spectrum

The eigenvalues of the p-by-p loss Hessian, read in its eigenbasis. The absolute value says sharp or flat, and the sign says the direction curves up or down. Positive definite means a minimum, negative definite a peak, indefinite a saddle, semi-definite a flat direction. In real transformers there is a dominant part up to about the vocab size, then a faster-decaying bulk, and many eigenvalues are negative.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Gauss-Newton Matrix]] (related to) — Positive semi-definite substitute
- [[Saddle Point]] (prerequisite for) — Saddles are defined by mixed-sign eigenvalues
- [[River Valley Loss Landscape]] (prerequisite for) — Sharp walls are large eigenvalues, the river small ones
- [[Sharpness]] (prerequisite for) — Next lecture tracks the largest eigenvalue
