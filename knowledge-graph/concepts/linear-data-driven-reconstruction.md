---
aliases: ["qrp", "QR/POD reconstruction"]
tags: [reconstruction, linear-algebra]
type: concept
first_seen: scientific-computing/88
sources:
  - course: scientific-computing
    lecture: "88"
    timestamps: ["02:52", "03:26"]
---
# Linear Data-Driven Reconstruction

A reconstruction that takes the SVD of a training data matrix to obtain POD modes and uses a linear measurement matrix, inverting it over the first r modes to estimate the high-dimensional field from sensor measurements.

## Key Points from Sources

- **scientific-computing Lecture 88**

## Related Concepts

- [[Proper Orthogonal Decomposition]] (composes) — Uses the first r POD modes as the reconstruction basis.
- [[Measurement Matrix C]] (related to) — Relies on a well-conditioned measurement matrix for the inverse.
- [[Shallow Decoder Network]] (contrasts with) — Nonlinear decoders relax the placement and nonlinearity limits of the linear method.
