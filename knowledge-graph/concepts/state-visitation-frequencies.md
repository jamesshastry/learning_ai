---
aliases: ["State Densities"]
tags: [imitation-learning, dynamic-programming]
type: concept
first_seen: cs234/08
sources:
  - course: cs234
    lecture: "08"
    timestamps: ["39:05", "40:44", "48:24"]
---
# State Visitation Frequencies

The expected number of visits to each state under a policy, computed by dynamic programming: $\mu_{t+1}(s')=\sum_{s,a}\mu_t(s)\pi(a|s)P(s'|s,a)$, summed over time. It requires a known tabular dynamics model. It supplies the learner term of the max-ent IRL gradient.

## Key Points from Sources

- **cs234 Lecture 08**

## Related Concepts

- [[Maximum Entropy Inverse Reinforcement Learning]] (component of) — gradient computation
