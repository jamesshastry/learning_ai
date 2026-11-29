---
aliases: ["randomized numerical linear algebra", "random sampling linear algebra"]
tags: [randomized-linear-algebra, big-data]
type: concept
first_seen: scientific-computing/85
sources:
  - course: scientific-computing
    lecture: "85"
    timestamps: ["01:45", "01:57", "10:26"]
---
# Randomized Linear Algebra

A family of techniques that use random sampling to estimate a low-rank decomposition of a very large matrix, making SVD and DMD computations scalable to data that would otherwise be prohibitively expensive.

## Key Points from Sources

- **scientific-computing Lecture 85**

## Related Concepts

- [[Randomized SVD]] (composes) — Randomized linear algebra provides the sampling machinery that yields the randomized SVD.
- [[Low-Rank Structure Assumption]] (prerequisite for) — The technique relies on the data actually having low-rank structure.
