---
aliases: ["shaped reward", "distance reward"]
tags: [reward, dense, rl]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Dense Reward

A reward function that provides feedback at every step, typically via a distance function: R(s,a,s') = -d(s',g) or d(s,g)-d(s',g). Example: d(s',g) = ||g-s'||^2. Gives fine-grained learning signal but must be designed carefully to avoid misalignment with the true objective.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Sparse Reward]] (contrasts with) — Dense rewards are informative every step; sparse only at goal
- [[Potential-Based Reward Shaping]] (related to) — Distance improvement d(s,g)-d(s',g) is a potential-based shaping function
