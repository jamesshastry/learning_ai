---
aliases: ["fourier expansion", "Fourier series", "cosine expansion", "Fourier expansion", "Fourier basis"]
tags: [fourier-series, frequency-domain, orthonormal-basis, signal-decomposition, basis]
type: concept
first_seen: scientific-computing/67
sources:
  - course: scientific-computing
    lecture: "67"
    timestamps: ["00:51", "01:41"]
  - course: scientific-computing
    lecture: "72"
    timestamps: ["01:36", "02:10", "11:25"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["01:13", "02:52"]
---
# Fourier Series

A representation of a function f(x) on a fixed domain (e.g. -pi to pi) as a constant DC offset plus a weighted sum of sines and cosines, whose coefficients a_n and b_n encode how much of each frequency the function contains.

## Key Points from Sources

- **scientific-computing Lecture 67**
- **scientific-computing Lecture 72**
- **scientific-computing Lecture 81**

## Related Concepts

- [[Fourier Transform]] (prerequisite for) — The Fourier transform is the continuous limit of the Fourier series.
- [[Orthogonality]] (related to) — Coefficients are extracted using the orthogonality of sines and cosines.
- [[Orthonormal Basis]] (example of) — Sines and cosines are orthogonal, forming an orthonormal basis.
- [[Wavelet]] (contrasts with) — Wavelets add a dilation dimension, giving a double sum over scale and shift.
- [[Modal Expansion]] (example of) — A Fourier series is a modal expansion in Fourier modes.
- [[Proper Orthogonal Decomposition]] (contrasts with) — Fourier uses a fixed analytical basis while POD derives its basis from data.
