---
aliases: ["multitask behavior cloning"]
tags: [imitation-learning, multi-task]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["44:51", "46:17", "51:02"]
---
# Multi-Task Imitation Learning

Behavior cloning with a task-conditioned policy, minimizing the negative log-likelihood of expert actions averaged over tasks' demonstration sets. Examples include BC-Z (language or video descriptors), OpenVLA and pi-0.5, where the task string is a prompt to a transformer.

## Key Points from Sources

- **cs224r Lecture 12**

## Related Concepts

- [[Stratified Task Sampling]] (uses) — Minibatch construction trick
- [[Vision-Language-Action Model]] (example of) — Modern prompt-conditioned robot policies
- [[Imitation Learning]] (part of) — Multi-task extension of the single-task objective
