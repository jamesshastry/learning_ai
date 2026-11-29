---
aliases: ["policy evaluation in simulation", "in-world-model evaluation"]
tags: [robotics, evaluation, reinforcement-learning, benchmarking]
type: concept
first_seen: agentic-ai-summit-2026/24
sources:
  - course: agentic-ai-summit-2026
    lecture: "24"
    timestamps: ["11:03"]
---
# Scalable Policy Evaluation

Evaluating a robot policy (e.g. a VLA or pi-0.5-style model) by predicting the outcome of each action inside the world model and feeding it back into the policy. Task success inside the world model was found to correlate well with real-world success on matched teleop trajectories, and the same loop is a foundation for RL.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 24**

## Related Concepts

- [[Failure Simulation]] (component of) — Evaluation is only meaningful if the simulator lets bad policies fail.
