---
aliases: ["EM Algorithm", "EM algorithm", "maximum likelihood estimation"]
tags: [learning, latent-variables, clustering, expectation-maximization, optimization]
type: concept
first_seen: cs221/14
sources:
  - course: cs221
    lecture: "14"
    timestamps: ["01:04:52", "01:08:16", "01:09:02", "01:18:05"]
  - course: scientific-computing
    lecture: "94"
    timestamps: ["24:33", "25:26", "25:53"]
---
# Expectation-Maximization

An iterative algorithm for maximum likelihood with hidden variables. The E-step computes the posterior over hidden variables given observed data and current parameters, yielding weighted full assignments; the M-step count-and-normalizes those weighted assignments to update parameters. It increases the likelihood every iteration and reaches a local maximum, needs non-uniform initialization, and identifies labels only up to permutation.

## Key Points from Sources

- **cs221 Lecture 14**
- **scientific-computing Lecture 94**

## Related Concepts

- [[Partially Observed Data]] (uses) — Applied when some variables are unobserved
- [[Count and Normalize]] (uses) — M-step uses weighted counts
- [[Maximum Likelihood Estimation]] (related to) — Local-optimization method for the observed-data likelihood
- [[Gaussian Mixture Model]] (part of) — EM is the fitting procedure that determines the GMM's parameters.
