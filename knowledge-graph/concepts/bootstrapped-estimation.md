---
aliases: ["TD Target", "Temporal Difference Target", "One-step Bootstrap"]
tags: [value-functions, training, bias-variance]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Bootstrapped Estimation

A method of constructing value function training targets using the current value estimate for the next state: y_i = R(s_i, a_i) + gamma * V^pi_phi(s_{i+1}). Compared to Monte Carlo targets (full trajectory sums), bootstrapped targets have lower variance because they depend on only one step of reward noise, but they introduce bias because V^pi_phi is itself an approximation.

## Key Points from Sources

- **cs4756 Lecture 09**

## Related Concepts

- [[Monte Carlo Policy Evaluation]] (contrasts with) — MC uses full trajectory sums (unbiased, high variance); bootstrap uses one-step + V estimate (biased, low variance)
- [[Value Function]] (related to) — The bootstrap target depends on the current V^pi_phi approximation
- [[Bias-Variance Tradeoff]] (related to) — Bootstrap reduces variance at the cost of introducing bias from the approximation error
