---
aliases: ["x equals cosine theta", "cosine substitution", "x = cos theta", "Cosine Mapping"]
tags: [change-of-variables, chebyshev-polynomials, chebyshev, spectral-methods]
type: concept
first_seen: scientific-computing/56
sources:
  - course: scientific-computing
    lecture: "56"
    timestamps: ["05:52", "07:18", "07:45"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["00:57", "03:57"]
---
# Change of Variables x = cos theta

The transformation x = cos(theta) that maps the Chebyshev domain onto a grid of unevenly spaced collocation points with larger spacing in the middle and clustering at the edges.

## Key Points from Sources

- **scientific-computing Lecture 56**
- **scientific-computing Lecture 60**

## Related Concepts

- [[Chebyshev Spectral Method]] (composes) — Defines the polynomials through T_n(cos theta) = cos(n theta).
- [[Clustered Grid Points]] (prerequisite for) — Equal spacing in theta becomes unequal spacing in x, producing edge clustering.
- [[Collocation Grid]] (prerequisite for) — The mapping generates the uneven grid used for Chebyshev differentiation.
