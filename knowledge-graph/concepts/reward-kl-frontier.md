---
aliases: ["Reward-KL Trade-off Curve"]
tags: [evaluation, optimization]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["34:09", "34:42", "37:51"]
---
# Reward-KL Frontier

A plot of achieved reward against KL to the reference model, used to judge how efficiently an optimizer trades the two off. A method Pareto-dominates another if it gets more reward at equal KL. The guests argue that win rates alone hide where on this curve a method sits.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[KL Divergence]] (uses) — KL is the x-axis
- [[DPO]] (related to) — DPO traced a better frontier than PPO on the sentiment task
