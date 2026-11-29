---
aliases: ["image compression", "Fourier compression"]
tags: [compression, fourier-domain]
type: concept
first_seen: scientific-computing/74
sources:
  - course: scientific-computing
    lecture: "74"
    timestamps: ["01:41", "01:49"]
---
# Compression

A technique that discards the many near-zero small components of an image's Fourier transform while still reconstructing the image very well, exploiting the concentration of information near zero frequency.

## Key Points from Sources

- **scientific-computing Lecture 74**

## Related Concepts

- [[Frequency Concentration]] (example of) — Compression works because information concentrates near zero frequency.
- [[Image Denoising]] (related to) — Both exploit frequency structure but pursue different goals.
