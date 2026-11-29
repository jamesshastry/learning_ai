---
aliases: ["asymmetric AC", "privileged-critic training"]
tags: [reinforcement-learning, sim-to-real, training-method]
type: concept
first_seen: agentic-ai-summit-2026/77
sources:
  - course: agentic-ai-summit-2026
    lecture: "77"
    timestamps: ["07:31"]
---
# Asymmetric Actor-Critic

Actor-critic RL in which the critic is given the simulator's true state while the actor receives only a noisy state matching real sensing; only the actor is deployed on the physical robot.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 77**

## Related Concepts

- [[Physics-Informed Simulator]] (enabled by) — privileged true state is only available inside simulation
