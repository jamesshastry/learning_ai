---
aliases: ["Fourier modes", "FFT", "fast Fourier transform", "spectral solve", "fast for transform", "np.fft.fft", "Cooley-Tukey algorithm", "FFT2", "IFFT2", "Fourier transform", "fast fourier transform", "fft", "ifft", "fftshift", "Fourier Mode Basis", "Fourier Spectral Method", "Fast Fourier Transform (FFT)"]
tags: [fourier, spectral-methods, fft, basis-functions, spectral-method, fourier-transform, numerical-methods, computational-cost, algorithm]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["11:13", "15:29", "16:01"]
  - course: scientific-computing
    lecture: "103"
    timestamps: ["04:53", "05:28"]
  - course: scientific-computing
    lecture: "46"
    timestamps: ["00:38", "01:23"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["01:32", "02:54"]
  - course: scientific-computing
    lecture: "55"
    timestamps: ["04:47", "13:10"]
  - course: scientific-computing
    lecture: "57"
    timestamps: ["02:44", "12:26"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["01:50"]
  - course: scientific-computing
    lecture: "67"
    timestamps: ["09:56", "10:37"]
---
# Fast Fourier Transform

A PDE solver that represents the field in Fourier modes with wave numbers rescaled by 2 pi / L for a periodic domain, computing derivatives spectrally and marching the transformed coefficients with an ODE integrator.

## Key Points from Sources

- **scientific-computing Lecture 101**
- **scientific-computing Lecture 103**
- **scientific-computing Lecture 46**
- **scientific-computing Lecture 47**
- **scientific-computing Lecture 55**
- **scientific-computing Lecture 57**
- **scientific-computing Lecture 60**
- **scientific-computing Lecture 67**

## Related Concepts

- [[Modal Expansion]] (instance of) — one specific orthonormal basis choice for the expansion
- [[Reduced Order Model]] (contrasts with) — a generic basis does not find the reduction space that ROMs seek
- [[Snapshot Correlation Matrix]] (enables) — The spectral solve generates the high-fidelity snapshots that feed the SVD.
- [[Computational Complexity of Ax = b]] (contrasts with) — Its n log n cost is far below the order n-squared or n-cubed of direct solves.
- [[Fourier Transform]] (example of) — The FFT is the fast computational realization of the Fourier transform.
- [[FFT Shift]] (related to) — The butterfly reordering leaves output in a shifted frame that fftshift undoes.
- [[Spectral Derivative]] (prerequisite for) — Derivatives are computed in the Fourier domain produced by the FFT.
- [[Iterative Methods]] (contrasts with) — FFT is preferred at N log N when boundary conditions allow; otherwise use iterative solvers.
- [[Cooley-Tukey Splitting Identity]] (composes) — The n log n speed relies on the omega squaring identity.
- [[Wave Numbers]] (related to) — The FFT orders wave numbers in a flipped butterfly layout.
- [[Spectral Method]] (example of) — The FFT underlies the Fourier spectral method for periodic domains.
- [[Chebyshev Differentiation Matrix]] (contrasts with) — FFT assumes a 0-to-2-pi periodic domain whereas Chebyshev assumes [-1, 1].
