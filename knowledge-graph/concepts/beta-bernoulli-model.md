---
aliases: ["Beta prior for Bernoulli rewards"]
tags: [bayesian, bandits]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["45:58", "46:46", "54:37"]
---
# Beta-Bernoulli Model

Bernoulli arm rewards with a Beta($\alpha,\beta$) prior on the success probability; after reward $r\in\{0,1\}$ the posterior is Beta($\alpha+r,\beta+1-r$). The parameters are pseudo-counts of successes and failures, and Beta(1,1) is uniform and uninformative. Observing zeros shifts mass toward lower theta.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Conjugate Prior]] (example of) — Beta is conjugate to Bernoulli
- [[Posterior Sampling]] (component of) — Used in the broken-toes example
