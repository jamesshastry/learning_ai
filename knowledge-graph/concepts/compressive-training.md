---
aliases: ["compressive training loss", "coefficient-space training"]
tags: [compressive-training, pod, efficiency]
type: concept
first_seen: scientific-computing/106
sources:
  - course: scientific-computing
    lecture: "106"
    timestamps: ["05:36", "07:21", "16:06"]
---
# Compressive Training

A SHRED training variant in which the shallow decoder outputs only the coefficients of a reduced basis rather than the full high-dimensional state, so the loss measures discrepancy in coefficient space. This compresses the network output, giving fast training and small memory usage.

## Key Points from Sources

- **scientific-computing Lecture 106**

## Related Concepts

- [[Proper Orthogonal Decomposition]] (enabled by) — POD/SVD of the snapshot matrix provides the coefficients the decoder predicts.
- [[Spherical Harmonics Basis]] (enabled by) — Physics-driven bases can replace POD as the compression target.
- [[Parametric SHRED]] (component of) — Used unchanged in the parametric architecture.
