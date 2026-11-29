---
aliases: ["P matrix", "row-swap matrix"]
tags: [permutation-matrix, pivoting]
type: concept
first_seen: scientific-computing/09
sources:
  - course: scientific-computing
    lecture: "09"
    timestamps: ["10:20"]
---
# Permutation Matrix

A matrix P that records row swaps made to avoid zero pivots, so that the decomposition is performed on the permuted matrix, giving PA = LU; the same P must be applied to b before solving.

## Key Points from Sources

- **scientific-computing Lecture 09**

## Related Concepts

- [[LU Decomposition]] (part of) — P handles zero pivots so that PA = LU can be factored.
