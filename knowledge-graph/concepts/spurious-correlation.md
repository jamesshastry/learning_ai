---
aliases: ["spurious correlations"]
tags: [ai-society, machine-learning]
type: concept
first_seen: cs221/18
sources:
  - course: cs221
    lecture: "18"
    timestamps: ["25:24", "27:14", "27:51"]
---
# Spurious Correlation

A pattern in the training data that does not generalize because it is not the right causal variable. In the chest X-ray example, the model used the presence of a chest drain to predict collapsed lung, doing well on treated patients and poorly on untreated ones. Minority subpopulations are often hit hardest.

## Key Points from Sources

- **cs221 Lecture 18**

## Related Concepts

- [[Algorithmic Bias]] (related to) — Hidden subgroup failures
- [[Overfitting]] (related to) — Both are failures to generalize beyond training patterns
