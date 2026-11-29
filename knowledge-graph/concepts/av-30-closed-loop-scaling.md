---
aliases: ["AV 3.0", "closed-loop scaling"]
tags: [autonomous-driving, reinforcement-learning, scaling]
type: concept
first_seen: agentic-ai-summit-2026/25
sources:
  - course: agentic-ai-summit-2026
    lecture: "25"
    timestamps: ["01:14", "05:47"]
---
# AV 3.0 Closed-Loop Scaling

The autonomy training paradigm in which policies are scaled by closed-loop reinforcement learning inside a reactive simulator, rather than by scaling open-loop imitation on logged human driving (AV 2.0).

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 25**

## Related Concepts

- [[Reactive World Model]] (enabled by) — Closed-loop scaling requires a simulator that reacts to the ego policy.
- [[Imitation-Free Autonomy]] (enables) — Closed-loop RL removes the need for human demonstrations in training.
