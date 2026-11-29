---
aliases: ["feature matching", "mu(pi)"]
tags: [irl, linear-model, feature-expectation]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Feature Expectation Matching

The expected cumulative sum of features under a policy: mu(pi) = E_{tau~p_pi}[sum_t phi(s_t)]. Under linear reward R_w(s) = w^T phi(s), the expected return equals w^T mu(pi). IRL with linear reward reduces to finding w such that mu(pi*) has higher dot product with w than mu(pi) for all pi.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Linear Reward Function IRL]] (part of) — Feature expectations are the sufficient statistics for linear IRL
- [[Max Margin IRL]] (prerequisite for) — Max margin IRL maximizes margin between w^T mu(pi*) and w^T mu(pi)
