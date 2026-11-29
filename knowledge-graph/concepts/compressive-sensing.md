---
aliases: ["compressed sensing", "compressive sampling"]
tags: [compressive-sensing, signal-reconstruction]
type: concept
first_seen: scientific-computing/76
sources:
  - course: scientific-computing
    lecture: "76"
    timestamps: ["00:14", "10:44"]
---
# Compressive Sensing

A signal reconstruction technique that recovers a signal from far fewer samples than Nyquist requires by assuming the signal is sparse in some basis and solving Ax = b while promoting a sparse solution.

## Key Points from Sources

- **scientific-computing Lecture 76**

## Related Concepts

- [[Nyquist Theorem]] (contrasts with) — Circumvents the Nyquist sampling requirement by exploiting sparsity.
- [[Sparsity Promotion]] (prerequisite for) — Only works when the underlying signal has a sparse representation.
