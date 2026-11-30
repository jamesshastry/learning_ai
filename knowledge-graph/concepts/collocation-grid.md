---
aliases: ["grid", "collocation points", "mesh", "chebyshev grid", "domain vector", "Spatial Grid"]
tags: [spatial-grid, discretization, collocation-points, chebyshev]
type: concept
first_seen: scientific-computing/44
sources:
  - course: scientific-computing
    lecture: "44"
    timestamps: ["10:11", "10:59"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["00:57", "03:46"]
---
# Collocation Grid

A partition of a 2D domain into a finite number of points in x (N) and y (M), where each point is a collocation point whose derivatives are computed from its immediate neighbors.

## Key Points from Sources

- **scientific-computing Lecture 44**
- **scientific-computing Lecture 60**

## Related Concepts

- [[Discretization]] (part of) — The grid is the concrete structure produced by discretizing a domain.
- [[Change of Variables x = cos theta]] (related to) — The uneven spacing and edge clustering come from the x = cos(theta) mapping.
- [[Chebyshev Differentiation Matrix]] (part of) — It is one of the two objects returned alongside the differentiation matrix.
