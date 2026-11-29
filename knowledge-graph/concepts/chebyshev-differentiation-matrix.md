---
aliases: ["Chebyshev", "T_n", "Chebyshev transform", "Chebyshev method", "Chebyshev polynomials", "chbychev", "cheb", "differentiation matrix D", "chebyshev transform"]
tags: [chebyshev-polynomials, spectral-methods, chebyshev, differentiation-matrix]
type: concept
first_seen: scientific-computing/56
sources:
  - course: scientific-computing
    lecture: "56"
    timestamps: ["01:55", "03:51", "05:27"]
  - course: scientific-computing
    lecture: "59"
    timestamps: ["04:23", "04:43"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["00:15", "01:59"]
---
# Chebyshev Differentiation Matrix

A spectral method based on Chebyshev polynomial approximation on Chebyshev points, connected to the fast cosine transform, that gives N log N speed and a richer class of boundary conditions than Fourier methods.

## Key Points from Sources

- **scientific-computing Lecture 56**
- **scientific-computing Lecture 59**
- **scientific-computing Lecture 60**

## Related Concepts

- [[Discrete Cosine Transform]] (related to) — Chebyshev polynomials are expressed via cos(n theta), linking them to the cosine transform.
- [[Sturm-Liouville Problem]] (example of) — The Chebyshev polynomials solve a Sturm-Liouville boundary value problem on [-1, 1].
- [[Fourier Transform]] (contrasts with) — Chebyshev handles a broader class of boundary conditions than the restrictive Fourier transform.
- [[Fast Cosine Transform]] (related to) — Chebyshev polynomial approximation is connected to the fast cosine transform.
- [[Chebyshev Differentiation Matrix]] (composes) — Uses a differentiation matrix to take derivatives on the Chebyshev grid.
- [[Collocation Grid]] (composes) — The cheb function returns both the differentiation matrix and the collocation grid.
- [[Spectral Method]] (example of) — It is the operator that realizes Chebyshev spectral differentiation.
