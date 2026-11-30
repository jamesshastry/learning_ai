---
aliases: ["MIPRO"]
tags: [dspy, prompt-optimization, bayesian-optimization]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["27:54", "28:44", "30:35", "33:12", "37:27"]
---
# MIPROv2

A DSPy optimizer (Opsahl-Ong et al., 2024) with three stages. It bootstraps demonstrations, proposes instructions grounded in the program code, a training-data summary, successful traces and prompting tips, and then searches combinations with a Bayesian surrogate (tree-structured Parzen estimator). It evaluates on minibatches with periodic full evaluations and returns one best instruction and demo set.

## Key Points from Sources

- **cs329z Lecture 09**

## Related Concepts

- [[Bootstrap Few-Shot]] (uses) — Step one creates demonstration candidates
- [[Bayesian Optimization]] (uses) — Models beliefs over instruction and demo choices
- [[DSPy]] (part of) — An optimizer in the DSPy library
- [[GEPA]] (contrasts with) — GEPA reflects on rollouts and keeps a Pareto frontier instead
