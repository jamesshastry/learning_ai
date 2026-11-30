---
aliases: ["maximum likelihood principle", "maximum likelihood", "MLE"]
tags: [statistics, estimation, learning, foundations]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["40:43", "41:56", "42:16"]
  - course: cs221
    lecture: "14"
    timestamps: ["52:55", "54:42", "55:21", "59:07"]
  - course: cs221
    lecture: "20"
    timestamps: ["03:44", "03:48"]
---
# Maximum Likelihood Estimation

Choose parameters theta that maximize the likelihood of the data, the product of P(X=x; theta) over examples, or equivalently the sum of log-probabilities. For fully observed Bayesian networks the problem splits into independent per-table problems with a closed form solution found with a Lagrange multiplier. The lecture notes that LLM training by cross-entropy is the same principle.

## Key Points from Sources

- **cs221 Lecture 03**
- **cs221 Lecture 14**
- **cs221 Lecture 20**

## Related Concepts

- [[Binary Cross-Entropy]] (enables) — Yields the logistic loss for binary classification
- [[Cross-Entropy Loss]] (enables) — Yields cross-entropy for multiclass classification
- [[Count and Normalize]] (enables) — Closed form solution requires no iterative optimization
- [[Expectation-Maximization]] (prerequisite for) — EM maximizes the observed-data likelihood when variables are hidden
- [[Overfitting]] (related to) — Few samples make the maximum likelihood estimate overfit
- [[Hidden Markov Model]] (prerequisite for) — Used to fit the early language model
- [[Large Language Model]] (related to) — Same principle at larger scale
