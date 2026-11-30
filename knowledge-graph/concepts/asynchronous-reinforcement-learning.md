---
aliases: ["async RL", "partial-rollout RL", "asynchronous reinforcement learning", "Fully Async RL", "Asynchronous RL"]
tags: [reinforcement-learning, throughput, training-infrastructure, gpu-utilization, async, distributed-training, infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/62
sources:
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["39:58", "41:36", "42:13"]
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["11:06"]
  - course: agentic-ai-summit-2026
    lecture: "88"
    timestamps: ["07:56", "12:46"]
---
# Asynchronous Reinforcement Learning

A training architecture that separates the trainer from the rollout workers: rollouts push batches of groups into a shared data buffer, the trainer consumes the buffer as it fills, and the trainer pushes weight updates back to the rollouts. It maximizes throughput for long rollouts and is what makes geographically distributed training runs possible.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 62**
- **agentic-ai-summit-2026 Lecture 86**
- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[Agent Sandbox]] (enabled by) — Long, variable-length sandboxed rollouts are the bottleneck async RL is designed around.
- [[Low-Precision Rollout]] (contrasts with) — a second, complementary throughput lever alongside async execution
- [[Staleness]] (contrasts with) — the cost of decoupling trainer and inference policies
