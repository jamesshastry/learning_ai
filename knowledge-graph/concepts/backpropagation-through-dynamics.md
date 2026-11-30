---
aliases: ["gradient-based planning", "backprop into actions", "analytic policy gradient", "differentiable dynamics"]
tags: [planning, optimization, model-based-rl, policy-optimization, gradient]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["21:41", "25:03", "26:14"]
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Backpropagation Through Dynamics

With differentiable dynamics and reward models, compute the gradient of the summed reward with respect to the actions by the chain rule (dr/ds times ds/da) and ascend it, a_hat <- a_hat + alpha grad. It backpropagates into actions rather than network parameters, and assumes continuous actions and deterministic models. It exploits errors in both dynamics and reward models.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs4756 Lecture 12**

## Related Concepts

- [[Model-Based Planning]] (component of) — One optimizer choice for the planning step
- [[Sampling-Based Optimization]] (contrasts with) — Needs gradients and smoothness but scales to high dimensions
- [[Dynamics Model]] (prerequisite for) — Requires a differentiable dynamics model
- [[Exploding and Vanishing Gradient Problem]] (related to) — Chaining Jacobians over T steps causes vanishing/exploding gradients
- [[Dyna]] (contrasts with) — Dyna avoids gradient-through-dynamics by using model-free RL on synthetic samples
