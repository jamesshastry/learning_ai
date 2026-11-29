---
aliases: ["random sampling", "sketching", "random projections"]
tags: [random-projections, sketching]
type: concept
first_seen: scientific-computing/85
sources:
  - course: scientific-computing
    lecture: "85"
    timestamps: ["04:58", "05:41"]
---
# Random Projection

The operation of multiplying a data matrix A by random (typically Gaussian) vectors omega to produce a small sample matrix Y whose columns capture the dominant column space of A.

## Key Points from Sources

- **scientific-computing Lecture 85**

## Related Concepts

- [[Randomized SVD]] (part of) — Forms stage one of the randomized SVD by sampling the column space into Y.
- [[QR Decomposition]] (prerequisite for) — The sample matrix Y is fed into a QR decomposition to extract an orthonormal basis.
