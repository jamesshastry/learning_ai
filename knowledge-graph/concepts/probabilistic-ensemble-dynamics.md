---
aliases: ["PETS", "ensemble dynamics model"]
tags: [dynamics, uncertainty, ensemble, neural-network]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Probabilistic Ensemble Dynamics

A dynamics model consisting of K neural networks with probabilistic outputs (each outputs a Gaussian N(mu_phi, Sigma_phi)). Epistemic uncertainty is estimated from variance across ensemble members. Used in PETS (Chua et al. 2018). Disagreement between members can serve as an exploration bonus.

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Gaussian Process Dynamics]] (contrasts with) — Ensembles scale better to high dimensions; GPs have principled uncertainty
- [[Epistemic Uncertainty]] (enables) — Ensemble disagreement is a proxy for epistemic uncertainty
- [[Dynamics Model]] (part of) — Ensemble is a specific family of probabilistic dynamics models
