---
aliases: ["oneway wave equation", "advection equation", "one-way wave equation", "hyperbolic wave system", "advection", "Wave Equation"]
tags: [pde, one-way-wave-equation, wave-equation, hyperbolic, stability, advection]
type: concept
first_seen: scientific-computing/50
sources:
  - course: scientific-computing
    lecture: "50"
    timestamps: ["01:03"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["03:37", "05:56"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["01:56", "02:02"]
  - course: scientific-computing
    lecture: "53"
    timestamps: ["01:01", "02:15"]
---
# One-Way Wave Equation

A linear hyperbolic PDE describing propagating waves that serves as the test problem for comparing time-stepping schemes; wave/hyperbolic systems require very different schemes than heat or diffusion problems.

## Key Points from Sources

- **scientific-computing Lecture 50**
- **scientific-computing Lecture 51**
- **scientific-computing Lecture 52**
- **scientific-computing Lecture 53**

## Related Concepts

- [[Center Difference Discretization]] (related to) — Its space derivative is discretized with a center-difference formula.
- [[CFL Condition]] (related to) — Stepping schemes for this equation carry the CFL number lambda.
- [[von Neumann Analysis]] (related to) — Stability of its various discretizations is assessed through von Neumann analysis.
- [[Leapfrog Scheme]] (related to) — Leapfrog on the wave equation is stable for CFL less than one.
- [[Heat Equation]] (contrasts with) — Its milder delta x scaling makes it cheaper to refine than diffusion.
- [[Advection-Diffusion Equation]] (part of) — Forms the advection term in a combined advection-diffusion PDE.
