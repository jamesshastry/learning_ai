---
aliases: ["parallel POD", "randomized POD"]
tags: [pod, svd, parallel-computing, model-reduction]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["01:40", "06:44", "07:08"]
---
# Parallel Proper Orthogonal Decomposition

A distributed POD of the training snapshots, computed here in randomized form and truncated to eight modes. Spatial modes, singular values and temporal coefficients are all saved so the full field can be rebuilt later.

## Key Points from Sources

- **scientific-computing Lecture 108**

## Related Concepts

- [[POD Projection of Validation and Test Data]] (enables) — the training spatial modes are the basis onto which held-out data is projected
- [[Singular Value Loss Scaling]] (enables) — the singular values it produces define the per-mode loss weights
