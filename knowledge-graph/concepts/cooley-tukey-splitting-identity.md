---
aliases: ["omega_2n squared equals omega_n", "butterfly relationship"]
tags: [fft, algorithm]
type: concept
first_seen: scientific-computing/55
sources:
  - course: scientific-computing
    lecture: "55"
    timestamps: ["15:36", "18:23"]
---
# Cooley-Tukey Splitting Identity

The observation that squaring the 2n Fourier kernel component yields the nth component, allowing the transform matrix to split recursively into even and odd halves and producing the butterfly pattern of the FFT.

## Key Points from Sources

- **scientific-computing Lecture 55**

## Related Concepts

- [[Fast Fourier Transform]] (part of) — It is the critical insight enabling the n log n operation count.
