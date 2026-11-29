---
aliases: ["Gabor window", "window function g", "sliding window"]
tags: [gabor-transform, windowed-transform, gaussian-window]
type: concept
first_seen: scientific-computing/70
sources:
  - course: scientific-computing
    lecture: "70"
    timestamps: ["04:48", "05:33", "09:53"]
  - course: scientific-computing
    lecture: "73"
    timestamps: ["03:29", "03:46"]
---
# Sifting Window Function

A Gaussian-shaped weighting function that is essentially zero outside a small region, so that only the portion of the signal near its center contributes to each transform.

## Key Points from Sources

- **scientific-computing Lecture 70**
- **scientific-computing Lecture 73**

## Related Concepts

- [[Short-Time Fourier Transform]] (part of) — Multiplying by this window is what makes a Fourier transform short-time.
- [[Gabor Transform]] (part of) — Slid across the signal to localize it before transforming.
