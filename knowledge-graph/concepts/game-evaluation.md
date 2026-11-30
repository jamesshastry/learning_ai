---
aliases: ["game value"]
tags: [games, evaluation]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["11:04", "14:45", "19:30"]
---
# Game Evaluation

The value of a game given a policy for each player is the expected utility to the agent over all rollouts. It can be estimated by simulation (Monte Carlo) or computed exactly by a recurrence that sums over actions weighted by policy probabilities, at exponential cost.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Policy Evaluation]] (example of) — Analogous to policy evaluation in MDPs
- [[Expectimax]] (prerequisite for) — Expectimax replaces the agent's sum with a max
