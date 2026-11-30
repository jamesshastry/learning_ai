---
aliases: ["MCMC"]
tags: [sampling, mcmc]
type: concept
first_seen: cs221/13
sources:
  - course: cs221
    lecture: "13"
    timestamps: ["17:30", "17:52", "57:51"]
---
# Markov Chain Monte Carlo

A family of algorithms producing a sequence of samples in which each depends on the previous one, hence a Markov chain. Samples are correlated, so more are needed than with independent samples. Gibbs sampling and Metropolis-Hastings are examples.

## Key Points from Sources

- **cs221 Lecture 13**

## Related Concepts

- [[Gibbs Sampling]] (related to) — Gibbs is a special case
- [[Metropolis-Hastings]] (related to) — A more general MCMC algorithm
- [[Mixing Time]] (related to) — Mixing times analyze how fast chains run
