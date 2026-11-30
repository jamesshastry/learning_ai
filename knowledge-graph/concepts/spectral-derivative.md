---
aliases: ["Fourier-domain differentiation", "spectral derivatives", "FFT derivative", "Fourier differentiation", "multiply by ik", "i*kx", "i*ky", "Spectral Differentiation"]
tags: [spectral-methods, derivative-property, spectral-derivatives, fft]
type: concept
first_seen: scientific-computing/46
sources:
  - course: scientific-computing
    lecture: "46"
    timestamps: ["04:04", "04:16"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["05:35", "07:58"]
  - course: scientific-computing
    lecture: "57"
    timestamps: ["06:16", "10:06"]
---
# Spectral Derivative

A method for computing the nth derivative by multiplying the transformed data by (ik)^n in the Fourier domain and then inverse transforming; it is the fastest and one of the most accurate methods on periodic domains.

## Key Points from Sources

- **scientific-computing Lecture 46**
- **scientific-computing Lecture 47**
- **scientific-computing Lecture 57**

## Related Concepts

- [[Derivative Property of the Fourier Transform]] (example of) — It is the direct computational application of the derivative property.
- [[Fast Fourier Transform]] (example of) — It uses the FFT and its inverse to differentiate.
- [[Wave Number Scaling]] (prerequisite for) — The wave numbers k must be scaled by 2*pi/L before forming derivatives.
- [[Wave Numbers]] (composes) — Uses the rescaled, reordered wave numbers as multipliers.
- [[Finite Difference Method]] (contrasts with) — Replaces finite-difference approximations with exact spectral multiplication.
