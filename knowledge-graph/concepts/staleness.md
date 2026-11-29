---
aliases: ["policy staleness", "inference policy lag"]
tags: [asynchronous-rl, training-stability, compute-utilization]
type: concept
first_seen: agentic-ai-summit-2026/88
sources:
  - course: agentic-ai-summit-2026
    lecture: "88"
    timestamps: ["08:39"]
---
# Staleness

The number of optimizer steps by which the rollout/inference policy lags the training policy in asynchronous RL. Cognition found the tolerable staleness budget scales with algorithmic stability — better recipes absorb more staleness, which in turn permits full utilization of the inference engines.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[Asynchronous Reinforcement Learning]] (component of) — staleness is the intrinsic trade-off introduced by async decoupling
