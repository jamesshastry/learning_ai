---
aliases: ["LCRL"]
tags: [language-conditioned, reinforcement-learning]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Language-Conditioned Reinforcement Learning

Trains a language-conditioned policy to maximize cumulative instruction-following reward: theta* = argmax_theta E[sum_t gamma^t R(s_t, a_t, s_{t+1}, l)]. Compared to GCRL, reward is much harder to define — requires perceptual understanding of whether a state satisfies the language instruction, typically via a learned reward model.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Reinforcement Learning]] (type of)
- [[Language-Conditioned Policy]] (trains)
