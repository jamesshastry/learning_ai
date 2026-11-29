---
aliases: ["band pass filter", "frequency filtering"]
tags: [band-pass-filter, signal-processing]
type: concept
first_seen: scientific-computing/74
sources:
  - course: scientific-computing
    lecture: "74"
    timestamps: ["03:06", "04:04"]
---
# Band-Pass Filtering

An operation that keeps a chosen band of frequencies and zeros out the rest by multiplying the Fourier-transformed data by a filter, then inverse transforming; the same trick used for radar is reused to clean up images.

## Key Points from Sources

- **scientific-computing Lecture 74**

## Related Concepts

- [[Gaussian Filter]] (composes) — A Gaussian is one filter shape used for band-pass filtering.
- [[Step Filter]] (composes) — A step mask is an alternative band-pass filter shape.
