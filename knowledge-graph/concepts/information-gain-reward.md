---
aliases: ["per-step information gain"]
tags: [exploration, meta-rl, reward]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["01:01:44", "01:02:48", "01:03:41"]
---
# Information Gain Reward

A dense reward for the exploration policy equal to the prediction error of the task representation z from the first t-1 steps minus the error from the first t steps. It measures how much each step reduced uncertainty about the task, avoiding the sparse terminal reward of negative final prediction error.

## Key Points from Sources

- **cs224r Lecture 14**

## Related Concepts

- [[DREAM]] (component of) — The exploration reward in DREAM
- [[Sparse Reward]] (contrasts with) — A densification of the terminal prediction-error reward
