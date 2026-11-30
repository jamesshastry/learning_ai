---
aliases: ["UCB", "UCB1"]
tags: [bandits, exploration, optimism]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["20:44", "23:10"]
  - course: cs234
    lecture: "11"
    timestamps: ["39:26", "44:39", "01:05:09"]
  - course: cs234
    lecture: "12"
    timestamps: ["05:51", "10:22", "11:50"]
---
# Upper Confidence Bound

A bandit strategy that is optimistic when uncertain. It exploits with the arm of highest mean reward but explores with the arm maximizing the mean plus C times an uncertainty estimate, so unseen arms have effectively infinite uncertainty and get tried first. The bonus shrinks as an arm is sampled, and regret guarantees can be derived.

## Key Points from Sources

- **cs224r Lecture 14**
- **cs234 Lecture 11**
- **cs234 Lecture 12**

## Related Concepts

- [[Posterior Sampling]] (contrasts with) — Optimism versus probability matching
- [[Epsilon-Greedy Exploration]] (contrasts with) — UCB wins long run, epsilon-greedy wins with few trials in the demo
- [[Hoeffding's Inequality]] (uses) — Gives the width of the confidence interval
- [[Optimism Under Uncertainty]] (example of) — Principled optimism via confidence intervals
- [[Exploration Bonus]] (uses) — Bonus term added to the empirical mean
