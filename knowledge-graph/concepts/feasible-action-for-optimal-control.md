---
aliases: ["feasible action space", "hypercube action space"]
tags: [action-space, reinforcement-learning, motion-control]
type: concept
first_seen: agentic-ai-summit-2026/77
sources:
  - course: agentic-ai-summit-2026
    lecture: "77"
    timestamps: ["08:43"]
---
# Feasible Action for Optimal Control

A mapping from the counter-intuitive set of end-effector poses reachable by a 6-DOF arm on a 2-DOF base onto a hypercube in which every point is a feasible action, so the RL policy can only propose achievable targets for the downstream model-predictive controller.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 77**

## Related Concepts

- [[ACE Table Tennis Robot]] (component of) — solves the action-space problem that made RL control tractable
