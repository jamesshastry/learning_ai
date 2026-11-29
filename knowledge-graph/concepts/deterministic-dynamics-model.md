---
aliases: ["Deterministic Transition Model"]
tags: [dynamics, planning]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Deterministic Dynamics Model

A dynamics model of the form s_{t+1} = f(s_t, a_t) that maps a state-action pair to a unique next state. This is a special (degenerate) case of the stochastic model where P_theta(s_{t+1} | s_t, a_t) = delta(s_{t+1} - f(s_t, a_t)). Simplifies trajectory optimization to a deterministic tree search over sampled action sequences.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Trajectory Optimization]] (part of) — Deterministic dynamics eliminates the need to sample states; trajectory optimization reduces to rolling out f(s,a) for each candidate action sequence.
- [[Stochastic Dynamics Model]] (contrasts with) — Deterministic models are simpler but fail to capture environment stochasticity; stochastic models require sampling states at each step.
