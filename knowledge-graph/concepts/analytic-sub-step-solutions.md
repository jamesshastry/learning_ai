---
aliases: ["split-step Fourier", "exact split-step"]
tags: [operator-splitting, nonlinear-schrodinger]
type: concept
first_seen: scientific-computing/53
sources:
  - course: scientific-computing
    lecture: "53"
    timestamps: ["05:59", "06:26", "06:58"]
---
# Analytic Sub-Step Solutions

When each split piece of a PDE has a closed-form solution (as with the dispersion and nonlinearity terms of the nonlinear Schrödinger equation), the time-stepping scheme can advance each sub-step exactly over Δt instead of numerically.

## Key Points from Sources

- **scientific-computing Lecture 53**

## Related Concepts

- [[Operator Splitting]] (example of) — A powerful special case of operator splitting where sub-steps are solved exactly.
