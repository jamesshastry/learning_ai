---
aliases: ["structured max margin IRL", "SVM IRL"]
tags: [irl, max-margin, optimization]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Max Margin IRL

An IRL formulation that finds w with minimum norm satisfying w^T mu(pi*) > w^T mu(pi) + m(pi*, pi) for all pi, where m(pi*, pi) is a policy-specific margin. Standard form uses margin=1; structured prediction form uses m(pi*,pi) = number of states where pi* and pi disagree. Analogous to SVM in classification.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Inverse Reinforcement Learning]] (part of) — Max margin is one principled IRL algorithm
- [[Feature Expectation Matching]] (prerequisite for) — Formulated in terms of feature expectations mu(pi)
