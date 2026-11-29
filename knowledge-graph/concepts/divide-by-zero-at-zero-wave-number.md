---
aliases: ["zero wave number", "kx0 ky0 divide by zero"]
tags: [fft, well-posedness]
type: concept
first_seen: scientific-computing/48
sources:
  - course: scientific-computing
    lecture: "48"
    timestamps: ["06:35", "07:19"]
---
# Divide-by-Zero at Zero Wave Number

The failure mode of the FFT Poisson solver when kx and ky are zero, fixed by replacing the zero wave number with a small value like 10^-6, which is perturbatively negligible and makes the problem well-posed.

## Key Points from Sources

- **scientific-computing Lecture 48**

## Related Concepts

- [[FFT Fast Poisson Solver]] (part of) — This is the specific defect that arises within the FFT solver.
- [[Diagonal Pinning Fix]] (related to) — Its small-perturbation fix mirrors the matrix diagonal change.
