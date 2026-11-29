---
aliases: ["Fourier transform pair tradeoff", "mode count versus localization"]
tags: [fourier, error-analysis, multiscale, resolution]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["18:33", "20:02", "22:35"]
---
# Localization Cost in Spectral Bases

The Fourier-pair property that a function localized in x is broad in frequency and vice versa, so sharply localized or multiscale features require many more modes: a broad Gaussian reaches 1e-5 error in 15 modes while a tight one is still inaccurate at 40 and may need 100-200.

## Key Points from Sources

- **scientific-computing Lecture 101**

## Related Concepts

- [[Fast Fourier Transform]] (component of) — the tradeoff is an intrinsic property of the Fourier representation
- [[Reduced Order Model]] (enables) — motivates seeking a tailored basis where far fewer modes suffice
