---
aliases: ["FFT boundary conditions", "DST", "DCT", "cosine transform", "discrete cosine basis", "Spectral Boundary Conditions"]
tags: [boundary-conditions, spectral-methods, discrete-cosine-transform, basis]
type: concept
first_seen: scientific-computing/55
sources:
  - course: scientific-computing
    lecture: "55"
    timestamps: ["07:58", "10:38"]
  - course: scientific-computing
    lecture: "56"
    timestamps: ["03:12", "05:55", "06:15"]
  - course: scientific-computing
    lecture: "76"
    timestamps: ["02:48", "02:56"]
---
# Discrete Cosine Transform

The boundary behavior tied to each transform on a 2 pi periodic domain: the FFT gives periodic boundaries, the discrete sine transform gives pinned zero boundaries, and the discrete cosine transform gives no-flux boundaries.

## Key Points from Sources

- **scientific-computing Lecture 55**
- **scientific-computing Lecture 56**
- **scientific-computing Lecture 76**

## Related Concepts

- [[Fourier Transform]] (related to) — The FFT's periodic assumption is its main limitation on boundary handling.
- [[Two Pi Periodic Domain]] (prerequisite for) — All three transforms assume a rescaled 2 pi periodic domain.
- [[Chebyshev Spectral Method]] (prerequisite for) — The cosine transform enables the Chebyshev transform to run in n log n time.
- [[n log n Speed]] (example of) — The discrete cosine transform is itself an n log n operation.
- [[Sparsity Promotion]] (related to) — The coefficient vector in this basis is mostly zero for the example signal.
- [[Measurement Model H]] (composes) — The basis is combined with the sampling matrix to form A in Ax = b.
