---
aliases: ["Bradley-Terry model", "Bradley-Terry formulation", "Elo"]
tags: [preference, probability, statistics, ranking, human-preference]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["54:54", "55:07", "58:25"]
  - course: agentic-ai-summit-2026
    lecture: "131"
    timestamps: ["07:01"]
---
# Bradley-Terry / Elo Rating

A model of pairwise preference stating that the probability of y_i being preferred over y_j is sigma(r_i - r_j). Maximizing the log-likelihood of observed preferences yields the reward model loss -log sigma(r(x, y_w) - r(x, y_l)), which also underlies DPO.

## Key Points from Sources

- **cme295 Lecture 03**
- **agentic-ai-summit-2026 Lecture 131**

## Related Concepts

- [[Reward Model]] (prerequisite for) — Defines the pairwise training loss
- [[DPO]] (prerequisite for) — DPO plugs a log-ratio reward into the same formulation
