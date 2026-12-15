---
aliases: ["async RL", "partial-rollout RL", "asynchronous reinforcement learning", "Asynchronous RL Systems", "Fully Async RL"]
tags: [reinforcement-learning, systems, agents, rl-systems, training, inference, throughput, training-infrastructure, gpu-utilization, async, distributed-training, infrastructure]
type: concept
first_seen: cmu-agents-f26/11
sources:
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["26:09", "27:19"]
  - course: cmu-agents-f26
    lecture: "12"
    timestamps: ["47:10", "50:08"]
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
# Asynchronous RL

A training architecture that separates the trainer from the rollout workers: rollouts push batches of groups into a shared data buffer, the trainer consumes the buffer as it fills, and the trainer pushes weight updates back to the rollouts. It maximizes throughput for long rollouts and is what makes geographically distributed training runs possible.

## Key Points from Sources

- **cmu-agents-f26 Lecture 11**
- **cmu-agents-f26 Lecture 12**
- **agentic-ai-summit-2026 Lecture 62**
- **agentic-ai-summit-2026 Lecture 86**
- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[On-Policy Reinforcement Learning]] (contrasts with) — Rollouts come partly from an older policy instead of the current one.
- [[Importance Sampling Ratio]] (related to) — Stale rollouts need a correction before they can train the new policy.
- [[Continuous Batching]] (related to) — Both reduce idle time from uneven rollout lengths.
- [[Agent Sandbox]] (enabled by) — Long, variable-length sandboxed rollouts are the bottleneck async RL is designed around.
- [[Low-Precision Rollout]] (contrasts with) — a second, complementary throughput lever alongside async execution
- [[Staleness]] (contrasts with) — the cost of decoupling trainer and inference policies
