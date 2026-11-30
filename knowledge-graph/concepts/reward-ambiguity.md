---
aliases: ["reward identifiability problem", "Reward Non-Identifiability"]
tags: [inverse-rl, identifiability, reward-learning]
type: concept
first_seen: cs234/07
sources:
  - course: cs234
    lecture: "07"
    timestamps: ["01:09:02", "01:09:31", "01:17:47"]
  - course: cs234
    lecture: "08"
    timestamps: ["11:51", "12:06"]
---
# Reward Ambiguity

Many reward functions, including positive rescalings and the zero reward, make the same expert policy optimal, and many stochastic policies match the same feature counts, so the reward cannot be uniquely identified from demonstrations. Extra assumptions such as maximum entropy are needed.

## Key Points from Sources

- **cs234 Lecture 07**
- **cs234 Lecture 08**

## Related Concepts

- [[Inverse Reinforcement Learning]] (related to) — The core obstacle
- [[RLHF]] (related to) — The same problem returns when learning rewards from preferences
- [[Principle of Maximum Entropy]] (related to) — one tie-breaker
