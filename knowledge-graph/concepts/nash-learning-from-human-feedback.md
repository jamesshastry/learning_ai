---
aliases: ["Direct Nash Optimization"]
tags: [preference-optimization, game-theory]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["1:00:12", "1:01:22", "1:14:16"]
---
# Nash Learning from Human Feedback

A family of methods that skip scalar reward maximization and optimize the policy's expected win rate against a baseline or adversary policy using a preference function. This handles non-transitive preferences such as rock-paper-scissors and matches the win-rate evaluation used in practice.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[DPO]] (contrasts with) — Avoids the reward-maximization and total-order assumption
- [[Bradley-Terry / Elo Rating]] (contrasts with) — Does not need a scalar-reward preference model
