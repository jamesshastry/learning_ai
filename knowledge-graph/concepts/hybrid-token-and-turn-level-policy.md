---
aliases: ["Hybrid Token-Turn Policy"]
tags: [reinforcement-learning, code-generation, policy-optimization]
type: concept
first_seen: cs329a/04
sources:
  - course: cs329a
    lecture: "04"
    timestamps: ["32:16", "32:40", "32:55"]
---
# Hybrid Token and Turn-Level Policy

RLEF's optimization setup. The policy generates code token by token, which gives fine-grained control, but the value function and reward are computed at the turn level, using the last prompt token so that every token in a response shares one advantage value. The lecturer compared it to GSPO's sequence-level rewards.

## Key Points from Sources

- **cs329a Lecture 04**

## Related Concepts

- [[PPO]] (related to) — The underlying algorithm being adapted
- [[RLEF]] (component of) — The second of the two key techniques
