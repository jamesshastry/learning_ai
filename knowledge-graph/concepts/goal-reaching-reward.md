---
aliases: ["sparse goal reward", "binary success reward"]
tags: [goal-conditioned, reward-design, reinforcement-learning]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Goal-Reaching Reward

Reward function for goal-conditioned RL. Sparse form: R(s,a,s',g) = 1[s'=g]. Offset form: R = 1[s' in S_success] - 1 = -1[s' not in S_success], which encourages faster goal-reaching and makes V(s) approximate the negative discounted distance to goal.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Goal-Conditioned Reinforcement Learning]] (used in)
