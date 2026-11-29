---
aliases: ["analytic policy gradient", "differentiable dynamics"]
tags: [model-based-rl, policy-optimization, gradient]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Backpropagation Through Dynamics

A model-based policy optimization approach that unrolls the policy through the learned dynamics and backpropagates the return gradient end-to-end: gradient flows from r(s_t, a_t) back through f_phi and pi_theta at each step. Enables analytic policy gradients but suffers from vanishing/exploding gradient problems over long horizons.

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Dynamics Model]] (prerequisite for) — Requires a differentiable dynamics model
- [[Vanishing Exploding Gradient]] (related to) — Chaining Jacobians over T steps causes vanishing/exploding gradients
- [[Dyna]] (contrasts with) — Dyna avoids gradient-through-dynamics by using model-free RL on synthetic samples
