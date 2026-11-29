---
aliases: ["Bayesian filtering", "recursive Bayesian estimation", "temporal filtering"]
tags: [kalman-filter, particle-filter, bayes-filter, temporal-estimation, recursive]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# Filtering

A recursive algorithm for estimating the state distribution p(s_t | o_{0:t}) over time using a two-step structure. (1) Predict step: compute the prior over the current state by marginalizing over the previous state:
  p(s_t | o_{0:t-1}) = ∫ p(s_t | s_{t-1}) p(s_{t-1} | o_{0:t-1}) ds_{t-1}.
(2) Update step: incorporate the new observation via Bayes' rule:
  p(s_t | o_{0:t}) ∝ p(o_t | s_t) p(s_t | o_{0:t-1}).
Three canonical implementations: Bayesian filter (general, nonparametric), Kalman filter (linear dynamics + Gaussian noise → closed-form Gaussian updates), and Particle filter (nonlinear/non-Gaussian → weighted sample approximation). Temporal filtering outperforms naive averaging because it propagates uncertainty through a motion model rather than treating all observations uniformly.

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[Probabilistic State Estimation]] (part of) — Filtering is the recursive algorithm that solves temporal Bayesian state estimation.
- [[Object Tracking]] (enables) — The Kalman filter predict-update cycle is the classical engine for object trackers.
- [[SLAM]] (enables) — EKF-SLAM applies the Kalman filter to the high-dimensional joint pose-map state.
- [[Markov Assumption]] (prerequisite for) — The recursive predict step is valid only when the state satisfies the Markov property.
