---
aliases: ["RMS error", "L2 norm", "root mean square error", "Frobenius norm", "Fro norm"]
tags: [rms-error, error-metrics, least-squares, error, norms, svd]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["03:39", "04:12"]
  - course: scientific-computing
    lecture: "21"
    timestamps: ["04:00", "04:47"]
  - course: scientific-computing
    lecture: "78"
    timestamps: ["10:53", "11:02"]
---
# Root-Mean-Square Error

Measures of matrix size expressible via singular values: the L2 norm equals the largest singular value σ1, while the Frobenius norm is the square root of the sum of the squares of the singular values.

## Key Points from Sources

- **scientific-computing Lecture 19**
- **scientific-computing Lecture 21**
- **scientific-computing Lecture 78**

## Related Concepts

- [[Error Metric]] (part of) — RMS is one of several possible error metrics.
- [[L1 Norm]] (contrasts with) — RMS squares distances, so outliers distort it more than the L1 norm.
- [[polyval]] (prerequisite for) — Requires polyval to evaluate the fit at the data points first.
- [[Singular Values]] (related to) — Both norms are defined in terms of the singular values.
- [[Low-Rank Approximation]] (related to) — These norms quantify the approximation error of a truncated SVD.
