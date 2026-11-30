---
aliases: ["total regret", "Regret"]
tags: [bandits, exploration, theory]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["10:00", "12:10", "15:03", "15:22"]
  - course: cs234
    lecture: "11"
    timestamps: ["19:44", "21:04", "23:11"]
  - course: cs234
    lecture: "12"
    timestamps: ["04:48", "24:04", "28:01"]
  - course: cs234
    lecture: "16"
    timestamps: ["13:43", "13:46"]
---
# Cumulative Regret

After T episodes, the expected reward of the best action times T minus the sum of rewards of the actions actually taken. Linear regret growth means the algorithm is not improving, while a good algorithm shows sublinear regret that flattens once it is exploiting. It is an analysis object rather than a training objective because it requires knowing the true bandit.

## Key Points from Sources

- **cs224r Lecture 14**
- **cs234 Lecture 11**
- **cs234 Lecture 12**
- **cs234 Lecture 16**

## Related Concepts

- [[Multi-Armed Bandit]] (component of) — The standard optimality measure for bandits
- [[Upper Confidence Bound]] (related to) — UCB comes with regret guarantees
- [[Suboptimality Gap]] (uses) — Regret weights each arm's count by its gap
- [[Sublinear Regret]] (related to) — Target growth rate
- [[Probably Approximately Correct RL]] (contrasts with) — Regret penalizes every suboptimal pull, PAC only non-epsilon-optimal ones
- [[Bayesian Regret]] (related to) — Bayesian regret adds an expectation over the prior
