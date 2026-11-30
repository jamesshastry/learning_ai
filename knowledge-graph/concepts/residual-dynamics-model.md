---
aliases: ["residual model", "delta model"]
tags: [dynamics, model-based-rl]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Residual Dynamics Model

A dynamics model that predicts the change in state rather than the next state directly: f_phi(s, a) = s + Delta_phi(s, a). Because Delta is small, the regression targets are near zero, improving training stability.

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Dynamics Model]] (related to) — A specific parameterization of the dynamics model
- [[System Identification]] (related to) — Both aim to fit robot dynamics from data
