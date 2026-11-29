---
aliases: ["step mask", "mask filter"]
tags: [step-filter, band-pass-filter]
type: concept
first_seen: scientific-computing/74
sources:
  - course: scientific-computing
    lecture: "74"
    timestamps: ["04:50", "05:13"]
---
# Step Filter

A filter that zeros out all frequencies except one chosen region, built as a binary mask and multiplied into the Fourier transform before transforming back to denoise.

## Key Points from Sources

- **scientific-computing Lecture 74**

## Related Concepts

- [[Pseudo-Spectral Method with Filtering]] (example of) — A step mask acts as a band-pass filter with sharp boundaries.
- [[Gaussian Filter]] (contrasts with) — A step filter uses hard cutoffs whereas a Gaussian is smooth.
