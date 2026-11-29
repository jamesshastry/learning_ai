---
aliases: ["credit assignment", "per-token credit"]
tags: [reinforcement-learning, reasoning]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["36:16", "37:24", "01:25:20"]
---
# Token-Level Credit Assignment

Attributing a completion-level reward to the individual tokens or reasoning steps that caused it. With outcome-only rewards, every token gets the same signal, so a correct answer reached through wrong steps (Teddy "climbing out" of a sealed box) reinforces the wrong steps too. PPO's value function provides it, GRPO lacks it, and on-policy distillation restores it via a teacher.

## Key Points from Sources

- **cme295 Lecture 04**

## Related Concepts

- [[Value Function]] (related to) — Value differences give token-level advantages in PPO
- [[Process Reward Model]] (related to) — Process supervision needs costly step-level labels
