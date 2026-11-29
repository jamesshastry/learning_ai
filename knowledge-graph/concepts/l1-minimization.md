---
aliases: ["average error", "E1 error", "L1 norm", "L1 regularization", "one norm"]
tags: [error-metrics, robustness, l1-minimization, optimization]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["05:59", "06:41"]
  - course: scientific-computing
    lecture: "76"
    timestamps: ["06:47", "08:04"]
---
# L1 Minimization

An error metric that minimizes the sum of the unsquared distances between the fit and the data, promoting robustness to outliers because large errors are not amplified by squaring.

## Key Points from Sources

- **scientific-computing Lecture 19**
- **scientific-computing Lecture 76**

## Related Concepts

- [[Root-Mean-Square Error]] (contrasts with) — Less sensitive to outliers than the squared L2 error.
- [[L0 Norm]] (related to) — L1 is a nice proxy for the true L0 sparsest-solution objective.
- [[L2 Reconstruction]] (contrasts with) — L1 recovers the signal while L2 methods produce garbage.
