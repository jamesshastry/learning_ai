---
aliases: ["Hoeffding bound"]
tags: [theory, bandits]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["40:34", "41:17", "43:44"]
---
# Hoeffding's Inequality

For i.i.d. variables in [0,1], $P(\mathbb{E}[X]>\bar X_n+u)\le\exp(-2nu^2)$, so the sample mean concentrates around the true mean exponentially fast in n. Setting the probability to delta and solving for u gives the confidence width used in UCB.

## Key Points from Sources

- **cs234 Lecture 11**

## Related Concepts

- [[Upper Confidence Bound]] (prerequisite for) — Supplies the bonus term
- [[Union Bound]] (related to) — Combined to make intervals hold simultaneously
