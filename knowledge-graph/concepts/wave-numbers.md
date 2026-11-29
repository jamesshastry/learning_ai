---
aliases: ["k vectors", "kx ky", "butterfly ordering"]
tags: [wave-numbers, fft]
type: concept
first_seen: scientific-computing/57
sources:
  - course: scientific-computing
    lecture: "57"
    timestamps: ["06:30", "06:50"]
---
# Wave Numbers

The Fourier-space frequencies used for spectral derivatives; they are rescaled by 2*pi/L to match the FFT's 2*pi-periodic assumption and reordered into the flipped butterfly layout (0 to N/2, then -N/2 to -1).

## Key Points from Sources

- **scientific-computing Lecture 57**

## Related Concepts

- [[Zeroth-Mode Divide-by-Zero Fix]] (related to) — The zeroth wave number would cause a divide-by-zero in the Poisson solve.
- [[Spectral Derivative]] (prerequisite for) — Derivatives multiply the data by i times these wave numbers.
