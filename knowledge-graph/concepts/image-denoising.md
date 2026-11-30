---
aliases: ["image denoising", "noise removal", "PDE denoising", "band-pass filtering", "Denoising"]
tags: [denoising, image-processing, image-denoising]
type: concept
first_seen: scientific-computing/74
sources:
  - course: scientific-computing
    lecture: "74"
    timestamps: ["02:55", "03:49"]
  - course: scientific-computing
    lecture: "75"
    timestamps: ["00:21", "03:48"]
---
# Image Denoising

The process of recovering a cleaner approximation of a true image after it has been corrupted with noise, achieved by transforming to the Fourier domain and filtering out the high-frequency noise.

## Key Points from Sources

- **scientific-computing Lecture 74**
- **scientific-computing Lecture 75**

## Related Concepts

- [[Pseudo-Spectral Method with Filtering]] (composes) — Denoising is carried out by band-pass filtering in the Fourier domain.
- [[Filter-Width Trade-off]] (related to) — The quality of denoising depends on the chosen filter width.
- [[Heat Equation]] (related to) — The heat equation is the mechanism used to filter and denoise the image.
- [[Initial Value Problem]] (related to) — The noisy image serves as the initial condition to be evolved.
