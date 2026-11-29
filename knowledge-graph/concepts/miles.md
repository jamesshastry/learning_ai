---
aliases: ["Miles RL engine", "Miles RL framework"]
tags: [reinforcement-learning, rl-infrastructure, sglang, distributed-training, post-training, rl-framework, megatron]
type: concept
first_seen: agentic-ai-summit-2026/116
sources:
  - course: agentic-ai-summit-2026
    lecture: "116"
    timestamps: ["35:53", "37:15", "42:42"]
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["01:21", "09:16"]
---
# Miles

RadixArk's enterprise-grade reinforcement learning framework for post-training, forked from and co-evolving with Slime (built by Zhipu AI with the SGLang community for GLM training). Uses SGLang for rollout and NVIDIA Megatron for the training stage, with day-zero support for open models such as Kimi, GLM, and Nemotron.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 116**
- **agentic-ai-summit-2026 Lecture 86**

## Related Concepts

- [[RL Environment]] (enabled by) — consumes environments and agent frameworks to generate scored trajectories
- [[Router Replay]] (component of) — R3 router replay is a reproducibility feature inside Miles
- [[Train-Inference Mismatch]] (enabled by) — correctness work on mismatch is Miles' central engineering focus
- [[Asynchronous Reinforcement Learning]] (component of) — Miles ships mature fully async RL support for throughput
