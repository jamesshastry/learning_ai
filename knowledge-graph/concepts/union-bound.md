---
aliases: ["Boole's inequality"]
tags: [theory, bandits]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["49:51", "50:29", "51:07"]
---
# Union Bound

$P(\cup_i E_i)\le\sum_iP(E_i)$. UCB needs every confidence interval to hold for every arm at every time step, so with known horizon T it uses delta over the number of arms times T per event. This inflates the log term, which tighter methods like the law of the iterated logarithm reduce.

## Key Points from Sources

- **cs234 Lecture 11**

## Related Concepts

- [[Hoeffding's Inequality]] (related to) — Applied to Hoeffding events across arms and times
