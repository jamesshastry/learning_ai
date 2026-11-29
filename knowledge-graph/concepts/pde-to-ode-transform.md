---
aliases: ["transform to system of ODEs", "Fourier-transformed PDE"]
tags: [spectral-methods, pdes]
type: concept
first_seen: scientific-computing/57
sources:
  - course: scientific-computing
    lecture: "57"
    timestamps: ["00:53", "01:18"]
---
# PDE-to-ODE Transform

Fourier-transforming a PDE turns it into a system of ODEs where the linear operator becomes a decoupled multiplier (alpha*k) and all coupling is confined to the nonlinear term.

## Key Points from Sources

- **scientific-computing Lecture 57**

## Related Concepts

- [[Nonlinear Term Evaluation]] (related to) — The transform decouples the linear part but leaves the nonlinearity to be evaluated in physical space.
- [[Spectral Method Implementation]] (part of) — This transform is the first conceptual step of the spectral implementation.
