---
aliases: ["basis expansion", "spectral representation", "separation of variables", "sensory constraint on modal coefficients", "transform", "element basis expansion", "interior and boundary elements", "basis projection", "separation of variable", "time-space separation", "Separation of Variables Argument"]
tags: [spectral-methods, modal-basis, orthonormality, separation-of-variables, parametric-pdes, theory, applied-math, finite-elements, basis, modal-expansion, pdes]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["10:11", "12:00", "12:26"]
  - course: scientific-computing
    lecture: "106"
    timestamps: ["11:04", "12:00", "12:29", "13:19"]
  - course: scientific-computing
    lecture: "56"
    timestamps: ["00:34", "08:14"]
  - course: scientific-computing
    lecture: "63"
    timestamps: ["11:49", "12:16"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["01:11", "01:32", "02:02"]
  - course: scientific-computing
    lecture: "87"
    timestamps: ["02:12", "04:17", "11:21"]
---
# Modal Expansion

The theoretical justification for parametric SHRED: separating a parametric PDE gives an eigenfunction expansion whose only unknowns are the coefficients a_n. Instead of fixing them from an initial condition via orthogonality inner products, one imposes measured sensor values at times t_k as constraints, for fixed or mobile sensors and a truncated N-term sum.

## Key Points from Sources

- **scientific-computing Lecture 101**
- **scientific-computing Lecture 106**
- **scientific-computing Lecture 56**
- **scientific-computing Lecture 63**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 87**

## Related Concepts

- [[Galerkin Projection]] (composes) — substituting the expansion and taking inner products yields the coefficient ODEs
- [[SHRED]] (enables) — Explains why a sensor time history determines the state at unseen parameters.
- [[Proper Orthogonal Decomposition]] (contrasts with) — Eigenfunctions of the operator play the role that data-driven POD modes play numerically.
- [[Chebyshev Spectral Method]] (related to) — The Chebyshev polynomials serve as the basis functions in a Chebyshev expansion.
- [[Fourier Transform]] (example of) — The Fourier transform is a basis expansion using sines, cosines, or e^(ikx).
- [[Solving Ax = b]] (prerequisite for) — Substituting the expansion and minimizing over weights yields the system.
- [[Finite Element Method]] (part of) — The expansion is the core construction of the FEM solution.
- [[Orthogonality]] (related to) — An orthonormal basis makes coefficients trivial to compute by projection.
- [[Fourier Series]] (example of) — A Fourier expansion is a modal expansion in Fourier modes.
- [[Eigenvalue Problem]] (prerequisite for) — Substituting the product form yields the operator eigenvalue problem.
- [[SHRED]] (related to) — SHRED generalizes separation of variables into learned components.
