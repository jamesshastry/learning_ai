---
aliases: ["exponential failure accumulation", "getting off the rails"]
tags: [reinforcement-learning, reliability, error-accumulation]
type: concept
first_seen: agentic-ai-summit-2026/16
sources:
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["02:08"]
---
# Compounding Trajectory Failure

The classical reinforcement learning observation that because each step of a neural network is probabilistic and can fail, the chance something goes wrong grows exponentially with trajectory length. Cited as the reason agents did not work for many years before RL scaling.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 16**

## Related Concepts

- [[Test-Time Compute Scaling]] (contrasts with) — RL-scaled models escaped the trap by learning to recover from their own mistakes
