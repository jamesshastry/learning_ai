---
aliases: ["AWAC"]
tags: [offline-rl, actor-critic]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["52:32", "53:16"]
---
# Advantage-Weighted Actor-Critic

AWR with the advantage derived from a Q-function fit by bootstrapped TD, where the next action a' is taken from the dataset rather than from the learned policy. This avoids OOD queries and allows bootstrapping. It still estimates Q for the behavior policy, not the learned policy.

## Key Points from Sources

- **cs224r Lecture 07**

## Related Concepts

- [[Implicit Q-Learning]] (prerequisite for) — IQL adds an expectile V to get beyond the behavior policy
- [[Off-Policy Actor-Critic]] (contrasts with) — Samples a' from data, not from the policy
