---
aliases: ["Bayesian state estimation", "hidden state inference"]
tags: [probabilistic-inference, hidden-markov-model, bayes, state-estimation]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# Probabilistic State Estimation

The formulation of state estimation as inference in a Hidden Markov Model (HMM) where states s_t are latent and observations o_t are measured. The graphical model has the chain s_{t-1} → s_t → s_{t+1} with each s_t emitting an observation o_t. Two inference modes exist: (1) single-step inference p(s_t | o_t), and (2) temporal inference p(s_t | o_{0:t}), which conditions on all observations from time 0 through t.

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[Filtering]] (enables) — Temporal inference p(s_t | o_{0:t}) is computed recursively via the predict-update filtering equations.
- [[State Estimation]] (part of) — Probabilistic framing is the mathematical backbone of state estimation.
- [[Markov Assumption]] (prerequisite for) — The HMM structure assumes the Markov property — s_t is conditionally independent of o_{0:t-1} given s_{t-1}.
