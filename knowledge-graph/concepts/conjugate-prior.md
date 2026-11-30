---
aliases: ["conjugate distribution"]
tags: [bayesian, probability]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["44:16", "44:48", "45:30"]
---
# Conjugate Prior

A prior whose posterior, after a Bayes update with the given likelihood, stays in the same parametric family, so the update is analytic (e.g. exponential families). Without such structure the Bayes update needs an intractable normalizing integral. Gaussian priors stay Gaussian, and Beta priors stay Beta under Bernoulli likelihood.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Beta-Bernoulli Model]] (prerequisite for) — Main example
- [[Bayesian Bandit]] (enables) — Cheap posterior updates
