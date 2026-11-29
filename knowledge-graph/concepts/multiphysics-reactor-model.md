---
aliases: ["multiphysics approach", "neutronics-thermal hydraulics coupling"]
tags: [multiphysics, nuclear-reactors, pde]
type: concept
first_seen: scientific-computing/107
sources:
  - course: scientific-computing
    lecture: "107"
    timestamps: ["04:22", "08:39", "09:52"]
---
# Multiphysics Reactor Model

A single-environment description of a nuclear reactor that couples neutron transport, thermal hydraulics and thermal mechanics together; in this work the multi-group diffusion equation is coupled to RANS with the Boussinesq approximation, giving roughly 20 coupled nonlinear PDEs solved in OpenFOAM.

## Key Points from Sources

- **scientific-computing Lecture 107**

## Related Concepts

- [[Neutronics-Thermal Hydraulics Feedback Loop]] (composes) — The dominant coupling that the multiphysics approach must capture.
- [[Unobservable Field Inference]] (enables) — Coupling is what lets a measured field carry information about unmeasured ones.
