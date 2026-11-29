---
aliases: ["frequency filter", "filter", "Gaussian mask", "Gaussian kernel"]
tags: [gaussian-filter, spectral-filtering, band-pass-filter, image-processing]
type: concept
first_seen: scientific-computing/68
sources:
  - course: scientific-computing
    lecture: "68"
    timestamps: ["03:40", "03:53"]
  - course: scientific-computing
    lecture: "74"
    timestamps: ["03:38", "04:12"]
  - course: scientific-computing
    lecture: "75"
    timestamps: ["00:58", "01:16"]
---
# Gaussian Filter

A filter that multiplies an image by a Gaussian in the Fourier domain (with exponent proportional to D(kx² + ky²)) to attenuate high-frequency content; solving the heat equation is equivalent to applying it.

## Key Points from Sources

- **scientific-computing Lecture 68**
- **scientific-computing Lecture 74**
- **scientific-computing Lecture 75**

## Related Concepts

- [[Pseudo-Spectral Method with Filtering]] (part of) — It is the specific filter shape applied during frequency filtering.
- [[Pseudo-Spectral Method with Filtering]] (example of) — A Gaussian is a specific band-pass filter shape.
- [[Step Filter]] (contrasts with) — A Gaussian is smooth whereas a step filter has hard cutoffs.
- [[Heat Equation]] (related to) — The heat equation performs the same operation as a Gaussian filter.
- [[Image Denoising]] (example of) — Used as a band-pass filter to suppress high-frequency noise.
