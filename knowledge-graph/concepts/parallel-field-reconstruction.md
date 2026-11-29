---
aliases: ["pod.reconstruct", "flow field reconstruction"]
tags: [reconstruction, pod, parallel-computing, error-analysis]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["13:15", "13:32", "13:47"]
---
# Parallel Field Reconstruction

Recombining SHRED-predicted POD temporal coefficients with the stored spatial POD modes via matrix products, in parallel, then adding the mean back to the fluctuations and checking the result with an RMSE against the original snapshots.

## Key Points from Sources

- **scientific-computing Lecture 108**

## Related Concepts

- [[Parallel Proper Orthogonal Decomposition]] (enabled by) — consumes the spatial modes saved by the parallel POD step
