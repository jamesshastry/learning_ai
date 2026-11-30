---
aliases: ["RMS error", "root mean square error", "Least-Squares Error"]
tags: [rms-error, error-metrics, least-squares, error]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["03:39", "04:12"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["04:00", "04:47"]
---
# Root-Mean-Square Error

An error metric that squares the differences between model and data, sums them, and takes the square root; it derives from the L2 norm and Pythagorean theorem and is the default assumed error metric.

## Key Points from Sources

- **scientific-computing Lecture 19**
- **scientific-computing Lecture 21**

## Related Concepts

- [[Error Metric]] (part of) — RMS is one of several possible error metrics.
- [[L1 Minimization]] (contrasts with) — RMS squares distances, so outliers distort it more than the L1 norm.
- [[polyval]] (prerequisite for) — Requires polyval to evaluate the fit at the data points first.
