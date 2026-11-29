---
aliases: ["periodic boundaries", "periodic domain"]
tags: [boundary-conditions, discretization, spectral-methods]
type: concept
first_seen: scientific-computing/44
sources:
  - course: scientific-computing
    lecture: "44"
    timestamps: ["05:50", "12:33"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["01:39", "04:48"]
  - course: scientific-computing
    lecture: "57"
    timestamps: ["05:22", "13:23"]
---
# Periodic Boundary Conditions

Boundary conditions assumed by the FFT in which the domain wraps around, so a feature leaving one side reappears on the other; the grid uses N+1 points but keeps only the first N to enforce periodicity.

## Key Points from Sources

- **scientific-computing Lecture 44**
- **scientific-computing Lecture 54**
- **scientific-computing Lecture 57**

## Related Concepts

- [[Collocation Grid]] (related to) — They link the edge grid points, wrapping the domain around on itself.
- [[Chebyshev Differentiation Matrix]] (related to) — Realized through corner entries of the derivative matrices.
- [[Fast Fourier Transform]] (prerequisite for) — The FFT inherently assumes a periodic domain, enabling its use here.
