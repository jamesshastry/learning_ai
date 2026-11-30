---
aliases: ["k", "spatial frequencies", "k-space", "k vectors", "kx ky", "butterfly ordering", "wave-number space", "Wave Number"]
tags: [fourier-transform, frequency, wave-numbers, fft]
type: concept
first_seen: scientific-computing/55
sources:
  - course: scientific-computing
    lecture: "55"
    timestamps: ["02:23", "08:37"]
  - course: scientific-computing
    lecture: "57"
    timestamps: ["06:30", "06:50"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["01:41", "01:58"]
---
# Wave Numbers

The Fourier-space frequencies used for spectral derivatives; they are rescaled by 2*pi/L to match the FFT's 2*pi-periodic assumption and reordered into the flipped butterfly layout (0 to N/2, then -N/2 to -1).

## Key Points from Sources

- **scientific-computing Lecture 55**
- **scientific-computing Lecture 57**
- **scientific-computing Lecture 58**

## Related Concepts

- [[Fourier Transform]] (part of) — Wave numbers index the Fourier (frequency) domain.
- [[Zeroth-Mode Divide-by-Zero Fix]] (related to) — The zeroth wave number would cause a divide-by-zero in the Poisson solve.
- [[Spectral Derivative]] (prerequisite for) — Derivatives multiply the data by i times these wave numbers.
- [[Numerical Stiffness]] (related to) — Large wave numbers raised to the derivative's power drive the stiffness.
