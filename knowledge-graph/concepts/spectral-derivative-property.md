---
aliases: ["FFT derivative", "Fourier differentiation", "ik derivative rule", "multiply by ik", "i*kx", "i*ky"]
tags: [spectral-derivatives, fft, fourier-transform, differentiation]
type: concept
first_seen: scientific-computing/47
sources:
  - course: scientific-computing
    lecture: "47"
    timestamps: ["05:35", "07:58"]
  - course: scientific-computing
    lecture: "55"
    timestamps: ["03:46", "12:58"]
  - course: scientific-computing
    lecture: "57"
    timestamps: ["06:16", "10:06"]
---
# Spectral Derivative Property

A method for computing the nth derivative by multiplying the transformed data by (ik)^n in the Fourier domain and then inverse transforming; it is the fastest and one of the most accurate methods on periodic domains.

## Key Points from Sources

- **scientific-computing Lecture 47**
- **scientific-computing Lecture 55**
- **scientific-computing Lecture 57**

## Related Concepts

- [[Fast Fourier Transform]] (example of) — It uses the FFT and its inverse to differentiate.
- [[Wave Number Scaling]] (prerequisite for) — The wave numbers k must be scaled by 2*pi/L before forming derivatives.
- [[Fourier Transform]] (part of) — One of the two key properties making the transform useful for PDEs.
- [[Finite Differences]] (contrasts with) — Replaces stencil-based differentiation matrices with simple multiplication.
- [[Wave Numbers]] (composes) — Uses the rescaled, reordered wave numbers as multipliers.
