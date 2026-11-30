---
aliases: ["Monte Carlo Q-value from rollouts", "prefix rollout value"]
tags: [reinforcement-learning, credit-assignment]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["33:30", "36:48", "38:04"]
---
# Rollout-Based Q-Value Estimation

Estimating the value of a solution prefix by sampling several completions from a rollout policy and averaging their 0/1 rewards. With gamma = 1 and terminal reward only, this equals the Q-function of the rollout policy. Always-succeeding prefixes are fine, always-failing ones are bad, and mixed ones are marginal.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Q-Function]] (example of) — Monte Carlo estimate of the rollout policy's Q-function
- [[Step-Level Advantage]] (prerequisite for) — Advantages are differences of these Q-values
- [[Monte Carlo Policy Evaluation]] (uses) — Value comes from averaging sampled returns
