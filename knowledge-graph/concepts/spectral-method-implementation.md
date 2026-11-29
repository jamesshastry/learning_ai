---
aliases: ["spectral method", "global basis methods", "spectral methods", "spectral technique", "spectral representation", "spectral discretization"]
tags: [spectral-methods, pde, fft, accuracy, chebyshev, derivatives]
type: concept
first_seen: scientific-computing/55
sources:
  - course: scientific-computing
    lecture: "55"
    timestamps: ["00:08", "20:55"]
  - course: scientific-computing
    lecture: "57"
    timestamps: ["00:06", "13:54"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["11:56", "12:27"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["03:20", "07:13"]
  - course: scientific-computing
    lecture: "62"
    timestamps: ["01:34", "10:26"]
  - course: scientific-computing
    lecture: "67"
    timestamps: ["08:38", "13:17"]
---
# Spectral Method Implementation

Numerical methods that solve ordinary and partial differential equations by transforming to the Fourier domain, reducing derivatives to algebra, solving there, and inverting back, achieving accuracy far beyond finite differences.

## Key Points from Sources

- **scientific-computing Lecture 55**
- **scientific-computing Lecture 57**
- **scientific-computing Lecture 58**
- **scientific-computing Lecture 60**
- **scientific-computing Lecture 62**
- **scientific-computing Lecture 67**

## Related Concepts

- [[Fourier Transform]] (composes) — The Fourier transform is the primary (workhorse) spectral basis used here.
- [[Finite Differences]] (contrasts with) — Uses global modes instead of local discretization.
- [[Fast Fourier Transform (FFT)]] (composes) — The FFT is the core engine that makes the spectral method efficient.
- [[Finite Difference Method]] (contrasts with) — Spectral wins on accuracy and efficiency but loses on boundary conditions.
- [[Fourier Transform]] (related to) — The Fourier transform is a common basis expansion for spectral methods.
- [[Chebyshev Differentiation Matrix]] (related to) — Chebyshev differentiation is a spectral method for bounded domains.
- [[FFT]] (related to) — The FFT-based spectral method is the periodic-domain counterpart to Chebyshev.
- [[Finite Element Method]] (contrasts with) — Fast on simple geometries but unsuitable for the complex ones FEM targets.
- [[Fourier Derivative Property]] (related to) — Relies on derivatives becoming multiplication by ik.
- [[Fast Fourier Transform]] (related to) — Uses the FFT to move efficiently in and out of the Fourier domain.
