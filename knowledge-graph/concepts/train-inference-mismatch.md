---
aliases: ["rollout-training divergence"]
tags: [reinforcement-learning, correctness, off-policy, moe]
type: concept
first_seen: agentic-ai-summit-2026/86
sources:
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["08:18", "09:40"]
---
# Train-Inference Mismatch

Numerical and template-level divergence between the rollout (inference) engine and the training engine, which silently turns on-policy RL into off-policy RL and degrades the training run. Mitigated with deterministic kernels for exact zero-KL matching, chat-template alignment for multi-turn agentic conversations, rollout routing replay, and truncated importance sampling for large-scale MoE.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 86**

## Related Concepts

- [[Miles]] (component of) — the correctness problem Miles is primarily engineered to solve
