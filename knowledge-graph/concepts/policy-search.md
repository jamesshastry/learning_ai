---
aliases: ["policy-based reinforcement learning", "direct policy search"]
tags: [reinforcement-learning, policy-search]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["04:09", "08:33", "17:58"]
---
# Policy Search

Directly parameterize the policy as pi_theta(a|s) and treat RL as an optimization problem over theta with objective V(s_0, theta), the start-state value. No explicit value function is required. It contrasts with value-based methods, which learn Q and derive a policy such as epsilon-greedy, and actor-critic methods combine both.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Q-Learning]] (contrasts with) — Value-based methods learn Q and act greedily instead of optimizing the policy directly
- [[Actor-Critic]] (related to) — Actor-critic sits at the intersection of value-based and policy-based methods
- [[Policy Gradients]] (prerequisite for) — Gradient-based policy search is the main focus
