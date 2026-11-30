---
aliases: ["CQL"]
tags: [offline-rl, value-learning, q-learning, regularization, pessimism]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: []
  - course: cs224r
    lecture: "08"
    timestamps: ["07:23", "13:05", "17:25"]
  - course: cs234
    lecture: "10"
    timestamps: ["1:18:51", "1:17:18"]
---
# Conservative Q-Learning

An offline RL method that adds a regularizer to the standard critic loss which pushes down Q-values on actions from a distribution mu (chosen to have high Q) and pushes up Q-values on actions in the dataset. It yields a critic whose expected value under the policy lower-bounds the true value on dataset states. The hyperparameter alpha controls how pessimistic the critic is.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs224r Lecture 08**
- **cs234 Lecture 10**

## Related Concepts

- [[Offline Q-Value Overestimation]] (contrasts with) — Directly penalizes the overestimation
- [[Implicit Q-Learning]] (contrasts with) — Pessimism versus implicit data constraint
- [[Overestimation Bias]] (enables) — Penalizing OOD Q-values counters overestimation
- [[Offline Reinforcement Learning]] (part of) — One of the offline RL approaches covered
- [[Pessimism in Offline RL]] (example of) — Conservative value estimates
