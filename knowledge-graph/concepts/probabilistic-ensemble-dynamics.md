---
aliases: ["dynamics ensemble", "ensemble of dynamics models", "PETS", "ensemble dynamics model"]
tags: [model-based, uncertainty, dynamics, ensemble, neural-network]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["1:08:23", "1:08:43"]
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Probabilistic Ensemble Dynamics

Train several dynamics networks with different random initializations and minibatch orderings, so one model's optimistic error is counterbalanced by others and the planner cannot exploit a single model. The case study used three networks with two hidden layers of 500 units, and ablations showed the ensemble was needed.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs4756 Lecture 12**

## Related Concepts

- [[Model Exploitation]] (related to) — Mitigates it
- [[PDDM]] (component of) — Part of the PDDM method
- [[Gaussian Process Dynamics]] (contrasts with) — Ensembles scale better to high dimensions; GPs have principled uncertainty
- [[Epistemic Uncertainty]] (enables) — Ensemble disagreement is a proxy for epistemic uncertainty
- [[Dynamics Model]] (part of) — Ensemble is a specific family of probabilistic dynamics models
