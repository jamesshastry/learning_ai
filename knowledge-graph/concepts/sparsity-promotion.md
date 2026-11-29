---
aliases: ["sparse regression", "sparsity", "sparse signal", "sparse representation"]
tags: [sparsity, model-selection, signal-processing]
type: concept
first_seen: scientific-computing/22
sources:
  - course: scientific-computing
    lecture: "22"
    timestamps: ["01:14", "03:51"]
  - course: scientific-computing
    lecture: "76"
    timestamps: ["00:47", "03:53"]
---
# Sparsity Promotion

A model-selection technique that, given a large library of candidate functions, drives most coefficients to zero so that only a few terms are used to fit the data well.

## Key Points from Sources

- **scientific-computing Lecture 22**
- **scientific-computing Lecture 76**

## Related Concepts

- [[Candidate Function Library]] (related to) — Selects the few useful terms out of the full candidate library.
- [[L1 Norm Minimization]] (composes) — Sparsity is achieved by minimizing the L1 norm of the coefficient vector.
- [[Discrete Cosine Transform]] (related to) — The example signal is sparse when expressed in the discrete cosine basis.
- [[L1 Minimization]] (prerequisite for) — L1 minimization is used to recover the sparse coefficient vector.
