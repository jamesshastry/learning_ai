---
aliases: ["Control Variate"]
tags: [statistics, variance-reduction]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["1:05:30", "1:07:07"]
---
# Control Variates

A variance reduction technique that subtracts an offset with known zero mean from an estimator. The expectation is unchanged by linearity, but variance can drop sharply. In the lecture's four-point example the variance fell from about 36 to far less.

## Key Points from Sources

- **cs221 Lecture 09**

## Related Concepts

- [[Baseline Subtraction]] (prerequisite for) — the baseline is a zero-mean offset for the policy gradient
