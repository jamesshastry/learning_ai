---
aliases: ["savitzky-golay", "savitzky-golay filter", "savgol"]
tags: [savitzky-golay, smoothing]
type: concept
first_seen: scientific-computing/18
sources:
  - course: scientific-computing
    lecture: "18"
    timestamps: ["04:35", "05:52"]
---
# Savitzky-Golay Filtering

A mature technique, built into scipy.signal, that fits a smooth low-order polynomial to a sliding window of neighboring points and differentiates it, and can also be used simply to denoise a signal.

## Key Points from Sources

- **scientific-computing Lecture 18**

## Related Concepts

- [[Numerical Differentiation of Noisy Data]] (example of) — A practical method for estimating derivatives from noisy data.
- [[Smoothing Spline]] (related to) — Like smoothing splines, it fits near points while penalizing higher derivatives.
