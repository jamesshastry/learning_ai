---
aliases: ["MBRL", "Model-Based RL"]
tags: [planning, model-based-rl, dynamics]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Model-Based Reinforcement Learning

A class of RL methods that leverage an explicit dynamics model P_theta(s_{t+1} | s_t, a_t) — either known (from simulation) or learned from interaction data — to plan action sequences without requiring a parameterized policy. Contrasts with model-free RL, which treats the transition model as unknown and learns purely from reward signals.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Trajectory Optimization]] (enables) — The dynamics model is the engine that makes trajectory optimization possible — it allows simulating the future without real interaction.
- [[Model Predictive Control]] (enables) — MPC is the dominant algorithmic framework for applying MBRL at each time step online.
