---
aliases: ["First-Visit MC"]
tags: [reinforcement-learning, sampling]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["20:42", "32:20"]
---
# First-Visit Monte Carlo

A Monte Carlo evaluator that updates a state's value at most once per episode, at its first visit, using V(s)=G(s)/N(s). Its returns are i.i.d. samples of the true expectation, so it is unbiased and, by the law of large numbers, consistent.

## Key Points from Sources

- **cs234 Lecture 03**

## Related Concepts

- [[Every-Visit Monte Carlo]] (contrasts with) — Every-visit uses all visits and is biased
- [[Consistent Estimator]] (example of) — Unbiased and consistent
