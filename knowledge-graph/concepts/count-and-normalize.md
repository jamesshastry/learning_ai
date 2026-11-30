---
aliases: ["count and normalise"]
tags: [learning, parameter-estimation]
type: concept
first_seen: cs221/14
sources:
  - course: cs221
    lecture: "14"
    timestamps: ["17:54", "21:23", "51:42"]
---
# Count and Normalize

The learning algorithm for fully observed Bayesian networks. For each local conditional distribution, count how often each local assignment (parent values plus node value) appears in the data, then normalize the counts separately for each parent assignment. Estimating one table ignores all other variables.

## Key Points from Sources

- **cs221 Lecture 14**

## Related Concepts

- [[Maximum Likelihood Estimation]] (example of) — It is the closed-form maximum likelihood solution
- [[Laplace Smoothing]] (prerequisite for) — Smoothing adds pseudocounts before normalizing
- [[Expectation-Maximization]] (prerequisite for) — The M-step is count and normalize with weighted counts
