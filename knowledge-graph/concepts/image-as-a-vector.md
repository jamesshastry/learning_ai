---
aliases: ["flattened image", "image row vector"]
tags: [image-as-vector, dimensionality-reduction]
type: concept
first_seen: scientific-computing/13
sources:
  - course: scientific-computing
    lecture: "13"
    timestamps: ["04:13"]
---
# Image as a Vector

A grayscale image is unrolled into a single row vector whose length equals its pixel count (height times width, here 120 times 80), so it can be treated with linear algebra.

## Key Points from Sources

- **scientific-computing Lecture 13**

## Related Concepts

- [[Snapshot Correlation Matrix]] (composes) — Stacked image row vectors form the rows of the data matrix.
- [[Image Preprocessing]] (prerequisite for) — Images must first be grayscaled, cropped, and resized to a common size.
