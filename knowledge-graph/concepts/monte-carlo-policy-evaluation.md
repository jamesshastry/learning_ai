---
aliases: ["MC Return", "MC Value Estimation"]
tags: [value-functions, training, bias-variance]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Monte Carlo Policy Evaluation

Estimating the value function by using full trajectory returns as targets: y_i = sum_{t'=t}^{T-1} R(s_{i,t'}, a_{i,t'}). A function approximator V^pi_phi is then fitted by minimizing the MSE loss L(phi) = (1/N) sum_i ||V^pi_phi(s_i) - y_i||^2. MC targets are unbiased estimates of V^pi but have high variance due to compounding randomness across the full trajectory.

## Key Points from Sources

- **cs4756 Lecture 09**

## Related Concepts

- [[Bootstrapped Estimation]] (contrasts with) — Bootstrapped targets trade unbiasedness for lower variance
- [[Value Function]] (related to) — MC evaluation provides unbiased training targets for the value function critic
