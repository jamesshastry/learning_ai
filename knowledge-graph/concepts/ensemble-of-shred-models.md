---
aliases: ["SHRED ensembling", "ensemble state estimation"]
tags: [ensemble, uncertainty-quantification, noise-robustness]
type: concept
first_seen: scientific-computing/107
sources:
  - course: scientific-computing
    lecture: "107"
    timestamps: ["16:22", "19:11", "19:46", "28:47"]
---
# Ensemble of SHRED Models

Training many SHRED models on different random three-sensor subsets of the available sensors (e.g. 10 configurations drawn from 15 sensors) and combining them into a mean prediction plus a standard deviation, giving uncertainty quantification and robustness to noise and to unlucky trainings.

## Key Points from Sources

- **scientific-computing Lecture 107**

## Related Concepts

- [[Compressive SHRED]] (composes) — Each ensemble member is an independently trained SHRED model.
- [[Proper Orthogonal Decomposition]] (component of) — The mean and standard deviation are formed on the POD coefficients, then decompressed.
