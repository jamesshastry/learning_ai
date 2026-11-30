---
aliases: ["difficulty screening"]
tags: [reinforcement-learning, data-selection, curriculum]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["09:37", "31:19", "36:37"]
---
# Learnable Task Screening

Keeping only tasks the current model solves sometimes but not always, such as 1-3 of 4 or at least 1 and at most 7 of 8 rollouts. Tasks never solved or always solved give no usable learning signal. LEGO-RL screening left 2,699 of 21,681 valid tasks.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[DAPO]] (related to) — Dynamic sampling enforces mixed-reward batches
- [[Self-Evolving Curriculum]] (prerequisite for) — Screening must be repeated as the policy improves
- [[Reinforcement Learning with Verifiable Rewards]] (part of) — Selection step for RL on verifiable tasks
