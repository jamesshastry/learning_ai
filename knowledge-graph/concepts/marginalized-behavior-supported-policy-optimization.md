---
aliases: ["MBS"]
tags: [offline-rl, pessimism, theory]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["1:12:35", "1:14:17", "1:14:54"]
---
# Marginalized Behavior Supported Policy Optimization

A pessimistic offline method (Liu, Swaminathan, Agarwal, Brunskill, NeurIPS 2020) that multiplies Bellman backups by a data-density filter, giving zero value to next state-actions with insufficient support. It is guaranteed to find the best policy in the well-supported class under function approximation.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Pessimism in Offline RL]] (example of) — Model-free instance with finite-sample guarantees
- [[Conservative Q-Learning]] (contrasts with) — Compared on D4RL tasks
