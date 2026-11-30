---
aliases: ["Every-Visit MC"]
tags: [reinforcement-learning, sampling]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["22:55", "32:50"]
---
# Every-Visit Monte Carlo

A Monte Carlo evaluator that updates a state at every visit in an episode. Returns from repeated visits in the same trajectory are correlated, so it is biased, but it is consistent and often has lower MSE because it uses more of each trajectory.

## Key Points from Sources

- **cs234 Lecture 03**

## Related Concepts

- [[First-Visit Monte Carlo]] (contrasts with) — Biased but often lower MSE
