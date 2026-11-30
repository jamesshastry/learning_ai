---
aliases: ["greedy algorithm"]
tags: [bandits, exploration]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["16:36", "18:52", "19:28"]
---
# Greedy Action Selection

Estimate each arm's mean by Monte Carlo averaging and always pull the arm with the highest estimate. If an unlucky first sample makes the best arm look bad, the greedy rule never resamples it, so it can lock onto a suboptimal arm forever and has linear regret.

## Key Points from Sources

- **cs234 Lecture 11**

## Related Concepts

- [[Epsilon-Greedy Exploration]] (prerequisite for) — Epsilon-greedy adds random actions to greedy
- [[Cumulative Regret]] (related to) — Greedy regret can be linear
