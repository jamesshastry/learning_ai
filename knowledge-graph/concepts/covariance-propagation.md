---
aliases: ["variance recursion", "P update"]
tags: [covariance-propagation, jacobian, taylor-expansion]
type: concept
first_seen: scientific-computing/112
sources:
  - course: scientific-computing
    lecture: "112"
    timestamps: ["05:12", "08:08", "08:22"]
---
# Covariance Propagation

The rule advancing the error covariance one step: in scalar form P_{k+1} = P_k (f'(x_0))^2 + Q_{k+1}^2, and in vector form P_{k+1} = J P_k J^T + Q, with J the Jacobian of the model F.

## Key Points from Sources

- **scientific-computing Lecture 112**

## Related Concepts

- [[Taylor Expansion of the Model]] (enabled by) — the recursion falls out of expanding f about x_0 and squaring
- [[Model Error Q]] (composes) — fresh model error is added at every step
