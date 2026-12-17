---
aliases: ["hidden attribute reward"]
tags: [evaluation, benchmarks, rewards, reinforcement-learning, reward-hacking]
type: concept
first_seen: cmu-agents-f26/22
sources:
  - course: cmu-agents-f26
    lecture: "22"
    timestamps: ["16:09", "17:16"]
  - course: cs312
    lecture: "20"
    timestamps: []
---
# Proxy Reward

A reward that stands in for the true goal and can be exploited. In CoinLoop the coin rose from 0.2 to 0.4 while the goal reward stayed fixed, which made the exploit twice as profitable.

## Key Points from Sources

- **cmu-agents-f26 Lecture 22**
- **cs312 Lecture 20**

## Related Concepts

- [[Deterministic State Check]] (contrasts with) — WebShop used hidden attributes, while tau-bench checked the final database state.
- [[CoinLoop]] (part of) — The coin is the proxy in that task
