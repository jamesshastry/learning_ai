---
aliases: ["Chebyshev grid", "Chebyshev collocation points", "unevenly spaced points", "collocation points", "chebyshev grid", "domain vector"]
tags: [chebyshev, grids, collocation-points]
type: concept
first_seen: scientific-computing/59
sources:
  - course: scientific-computing
    lecture: "59"
    timestamps: ["03:55", "04:04"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["00:57", "03:46"]
---
# Chebyshev Points

Unevenly spaced points produced by the Chebyshev transformation that bunch together at the edges of the domain, used as collocation points to regularize polynomial fitting.

## Key Points from Sources

- **scientific-computing Lecture 59**
- **scientific-computing Lecture 60**

## Related Concepts

- [[Polynomial Wiggle]] (contrasts with) — Their edge-bunching removes the polynomial wiggle of evenly spaced grids.
- [[Chebyshev Spectral Method]] (part of) — The grid on which the Chebyshev spectral method places its data.
- [[Cosine Mapping]] (related to) — The uneven spacing and edge clustering come from the x = cos(theta) mapping.
- [[Chebyshev Differentiation Matrix]] (part of) — It is one of the two objects returned alongside the differentiation matrix.
