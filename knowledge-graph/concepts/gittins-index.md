---
aliases: []
tags: [bandits, theory]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["01:16:03", "01:16:35"]
---
# Gittins Index

An index that gives the optimal policy for maximizing expected discounted reward in a Bayesian multi-armed bandit, depending only on each arm's statistics. Thompson sampling does not in general equal it. The general optimal approach would otherwise be intractable POMDP planning over beliefs.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Index Policy]] (example of) — Optimal index policy
- [[Posterior Sampling]] (contrasts with) — TS is not Gittins-optimal
