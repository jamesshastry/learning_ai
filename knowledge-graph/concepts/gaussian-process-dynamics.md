---
aliases: ["GP dynamics", "PILCO"]
tags: [dynamics, gaussian-process, uncertainty, model-based-rl]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Gaussian Process Dynamics

A nonparametric Bayesian approach to dynamics learning where the transition function is modeled as a GP: f ~ GP(mu, k). Provides principled uncertainty quantification. Scales as O(n^3) in training data. Used in PILCO (Deisenroth & Rasmussen 2011) to propagate uncertainty through multi-step rollouts for sample-efficient control.

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Dynamics Model]] (part of) — GP is one family of dynamics model
- [[Probabilistic Ensemble Dynamics]] (contrasts with) — Ensembles scale better; GPs have principled uncertainty but are O(n^3)
- [[Epistemic Uncertainty]] (enables) — GPs naturally provide calibrated predictive uncertainty
