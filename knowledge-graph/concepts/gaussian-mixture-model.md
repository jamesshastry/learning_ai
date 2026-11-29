---
aliases: ["GMM", "mixture of probability distributions"]
tags: [gaussian-mixture-models, probability]
type: concept
first_seen: scientific-computing/94
sources:
  - course: scientific-computing
    lecture: "94"
    timestamps: ["21:28", "22:43", "23:43"]
---
# Gaussian Mixture Model

A model that represents data as a weighted sum of K probability distributions (usually Gaussians), fitting each component's parameters and mixing weights so the total integrates to one.

## Key Points from Sources

- **scientific-computing Lecture 94**

## Related Concepts

- [[Number of Clusters]] (prerequisite for) — You choose K, the number of probability distributions, before fitting.
- [[Expectation-Maximization]] (related to) — EM provides the iterative rule to fit the mixture's parameters and weights.
- [[K-Means]] (contrasts with) — A GMM fits soft probability distributions rather than hard nearest-center labels.
