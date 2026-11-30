---
aliases: ["Model-Free Policy Iteration"]
tags: [reinforcement-learning, control]
type: concept
first_seen: cs234/04
sources:
  - course: cs234
    lecture: "04"
    timestamps: ["08:13", "09:26"]
---
# Generalized Policy Improvement

Policy iteration done from data rather than a model. Policy evaluation estimates Q from experience and policy improvement uses that estimated Q. A deterministic policy gives no data about other actions, so the policy must stay stochastic (for example epsilon-greedy) so Q can be estimated for all actions.

## Key Points from Sources

- **cs234 Lecture 04**

## Related Concepts

- [[Policy Iteration]] (related to) — Model-free, estimated-Q version of policy iteration
- [[Epsilon-Greedy Exploration]] (uses) — Keeps the policy stochastic so every action gets data
