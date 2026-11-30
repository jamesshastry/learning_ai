---
aliases: []
tags: [offline-rl, causal-inference]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["16:19", "16:46"]
---
# Counterfactual Reasoning from Batch Data

Estimating the outcome of decisions that were not made in the logged data. Data are censored since only the outcome of the action taken is observed, which is the fundamental problem of causal inference, and generalization is required because policies cannot be enumerated.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Offline Reinforcement Learning]] (part of) — The core challenge of the setting
- [[No Hidden Confounding]] (prerequisite for) — Needed for valid counterfactual estimates
