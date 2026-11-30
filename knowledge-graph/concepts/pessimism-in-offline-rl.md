---
aliases: ["Pessimism Under Uncertainty", "Pessimistic Q-Learning"]
tags: [offline-rl, uncertainty, safety]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["1:09:16", "1:12:26", "1:17:29"]
  - course: cs234
    lecture: "16"
    timestamps: ["44:55", "57:02", "57:13"]
---
# Pessimism in Offline RL

Assume the worst for state-action regions with insufficient data support or high uncertainty, so the learned value is a lower bound and the policy stays within well-covered regions. It applies in the model (MOPO-style penalties) or the Q function (MBS, BCQ, CQL), and is the offline analogue of KL constraints and PPO clipping.

## Key Points from Sources

- **cs234 Lecture 10**
- **cs234 Lecture 16**

## Related Concepts

- [[Conservative Q-Learning]] (related to) — A popular instance
- [[Offline Reinforcement Learning]] (part of) — Core technique for partial coverage
- [[Conservative Q-Learning]] (example of) — CQL is one such method
- [[Distribution Shift]] (related to) — Guards against it
