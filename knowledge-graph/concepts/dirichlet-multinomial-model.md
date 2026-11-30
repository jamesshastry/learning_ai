---
aliases: ["Dirichlet prior over dynamics"]
tags: [bayesian, model-based]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["39:24", "41:29"]
---
# Dirichlet-Multinomial Model

A multinomial over next states for each state-action pair models the dynamics, and a Dirichlet distribution is its conjugate prior. Observed transition counts update the Dirichlet parameters in closed form, like the Beta update for Bernoulli rewards. Sampling from it yields sampled dynamics models.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Conjugate Prior]] (example of) — Conjugate to the multinomial
- [[Posterior Sampling]] (component of) — Dynamics posterior in PSRL
