---
aliases: ["nonlinearity", "coming in and out of the Fourier domain"]
tags: [spectral-methods, time-stepping]
type: concept
first_seen: scientific-computing/57
sources:
  - course: scientific-computing
    lecture: "57"
    timestamps: ["02:03", "10:58"]
---
# Nonlinear Term Evaluation

Because the nonlinear term of a PDE must be evaluated in physical space, each time step requires inverse-transforming to compute the nonlinearity and then re-transforming, an N log N operation performed at every delta-t.

## Key Points from Sources

- **scientific-computing Lecture 57**

## Related Concepts

- [[PDE-to-ODE Transform]] (related to) — It is the term that could not be decoupled by the linear transform.
- [[Fast Fourier Transform (FFT)]] (prerequisite for) — Requires repeated FFT and inverse FFT calls each step.
