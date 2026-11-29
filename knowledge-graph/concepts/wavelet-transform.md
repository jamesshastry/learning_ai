---
aliases: ["continuous wavelet transform", "discrete wavelet transform", "wavelets"]
tags: [wavelets, time-frequency-analysis, wavelet-transform, compression]
type: concept
first_seen: scientific-computing/71
sources:
  - course: scientific-computing
    lecture: "71"
    timestamps: ["04:53", "14:45"]
  - course: scientific-computing
    lecture: "73"
    timestamps: ["03:18", "05:00"]
---
# Wavelet Transform

A linear transform that projects a signal onto dilated and translated copies of a wavelet, turning a one-dimensional time signal into a function of dilation (a) and translation (b) that carries both time and frequency information.

## Key Points from Sources

- **scientific-computing Lecture 71**
- **scientific-computing Lecture 73**

## Related Concepts

- [[Fourier Transform]] (related to) — Uses a wavelet as its kernel where the Fourier transform uses e^(i omega t).
- [[Wavelet]] (composes) — Built by projecting a function against dilated and translated wavelets.
- [[Short-Time Fourier Transform]] (contrasts with) — Wavelets use many window sizes at once, unlike the single-window Gabor transform.
- [[Wavelet Compression]] (prerequisite for) — The wavelet transform produces the coefficients that compression thresholds.
