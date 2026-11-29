---
aliases: ["order n log n", "computational speed", "n log n", "N log N scaling", "spectral speed"]
tags: [computational-complexity, spectral-methods, performance]
type: concept
first_seen: scientific-computing/56
sources:
  - course: scientific-computing
    lecture: "56"
    timestamps: ["02:26", "02:42"]
  - course: scientific-computing
    lecture: "59"
    timestamps: ["00:33", "01:27"]
---
# n log n Speed

The computational scaling of spectral (FFT/cosine-transform-based) methods, which is dramatically faster than the order N-squared scaling of alternatives, making it worth pivoting a problem to use spectral methods.

## Key Points from Sources

- **scientific-computing Lecture 56**
- **scientific-computing Lecture 59**

## Related Concepts

- [[Fourier Transform]] (example of) — The Fourier transform achieves n log n speed due to a property of its kernel.
- [[Chebyshev Spectral Method]] (example of) — Chebyshev is the only other n log n transform, via the cosine transform.
- [[Spectral Method Boundary Condition Limitation]] (related to) — The speed advantage motivates working around the boundary-condition weakness.
- [[Fast Cosine Transform]] (related to) — Chebyshev methods achieve N log N speed via the fast cosine transform.
