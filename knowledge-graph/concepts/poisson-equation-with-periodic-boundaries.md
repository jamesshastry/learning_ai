---
aliases: ["poison equation", "stream function equation", "poisson equation", "periodic boundary conditions", "no-flux boundary conditions"]
tags: [poisson-equation, stream-function, pde]
type: concept
first_seen: scientific-computing/46
sources:
  - course: scientific-computing
    lecture: "46"
    timestamps: ["01:29", "06:48"]
  - course: scientific-computing
    lecture: "48"
    timestamps: ["01:29", "02:21"]
---
# Poisson Equation with Periodic Boundaries

A partial differential equation with two derivatives in x and two in y relating the stream function to the vorticity, solved by transforming both x and y and dividing by minus (kx^2 + ky^2).

## Key Points from Sources

- **scientific-computing Lecture 46**
- **scientific-computing Lecture 48**

## Related Concepts

- [[Fast Poisson Solver]] (related to) — Efficiently solved via the FFT-based fast Poisson solver.
- [[Derivative Property of the Fourier Transform]] (related to) — Its x and y derivatives become multiplications by kx^2 and ky^2.
- [[Singular System (Zero Determinant)]] (related to) — Its arbitrary additive constant is why the discretized matrix is singular.
- [[Arbitrary Additive Constant]] (composes) — The freedom to add a constant is the source of non-uniqueness.
