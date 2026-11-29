---
aliases: ["Feedback Control"]
tags: [planning, control]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Closed-Loop Control

A control strategy that re-plans at each time step using the current observed state s_t rather than relying solely on the initial plan. Robustly handles model errors and external disturbances since deviations from the predicted trajectory are corrected at each cycle. Computationally more demanding than open-loop control.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Open-Loop Control]] (contrasts with) — Open-loop plans once and executes blindly; closed-loop incorporates state feedback continuously.
- [[Model Predictive Control]] (enables) — MPC is the standard realization of closed-loop control in the model-based RL setting.
