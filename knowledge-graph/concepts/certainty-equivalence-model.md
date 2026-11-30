---
aliases: ["Certainty Equivalence", "Maximum Likelihood MDP"]
tags: [reinforcement-learning, model-based]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["1:02:10", "1:02:53", "1:03:30"]
---
# Certainty-Equivalence Model

Estimate dynamics and rewards from data (in the tabular case by counts, N(s,a,s')/N(s,a)) and then evaluate the policy by dynamic programming on the fitted MDP, ignoring the model's error. It is very data efficient and consistent for Markov models, but computationally expensive (about |S|^2|A| per iteration).

## Key Points from Sources

- **cs234 Lecture 03**

## Related Concepts

- [[Temporal Difference Learning]] (related to) — Batch TD(0) converges to the same answer
- [[Policy Evaluation]] (uses) — DP evaluation on the fitted model
