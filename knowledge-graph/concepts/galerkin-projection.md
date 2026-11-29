---
aliases: ["projection onto a basis", "modal expansion", "Galerkin projected model", "modal projection", "inner product projection"]
tags: [spectral-methods, projection, galerkin, galerkin-projection, reduced-order-modeling, modal-expansion, model-reduction, ode]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["12:26", "14:28", "25:58"]
  - course: scientific-computing
    lecture: "102"
    timestamps: ["02:03", "10:02", "10:34"]
  - course: scientific-computing
    lecture: "103"
    timestamps: ["15:52", "20:23"]
---
# Galerkin Projection

Substituting u = sum a_j(t) phi_j(x) into the PDE and taking inner products against each orthonormal mode, converting the PDE into a coupled system of ODEs for the modal amplitudes with coefficients computed once from inner products.

## Key Points from Sources

- **scientific-computing Lecture 101**
- **scientific-computing Lecture 102**
- **scientific-computing Lecture 103**

## Related Concepts

- [[Reduced Order Model]] (enables) — truncating the projected system at r modes produces the reduced model
- [[Nonlinear Term Bottleneck]] (contrasts with) — The linear projection is cheap and one-time; the nonlinear projection is not.
- [[Modal Amplitude Equations]] (composes) — The projection produces the amplitude ODEs.
- [[Reduced-Order Model]] (component of) — Projection is the step that turns the POD basis into a usable dynamical model.
