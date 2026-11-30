---
aliases: ["Bradley-Terry model", "Bradley-Terry formulation", "Bradley-Terry objective", "Bradley-Terry Model", "Elo"]
tags: [preference, probability, preference-modeling, loss-function, preference-learning, preferences, reward-learning, evaluation, elo, competition, statistics, ranking, human-preference]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["54:54", "55:07", "58:25"]
  - course: cs224r
    lecture: "08"
    timestamps: ["50:00", "51:04", "55:25"]
  - course: cs224r
    lecture: "09"
    timestamps: ["23:19", "23:53", "24:44"]
  - course: cs234
    lecture: "08"
    timestamps: ["1:01:07", "1:04:09", "1:08:02", "1:09:00"]
  - course: cs234
    lecture: "09"
    timestamps: ["02:35", "19:27", "31:29"]
  - course: cs329z
    lecture: "13"
    timestamps: ["19:00", "20:29", "45:09", "1:07:32"]
  - course: agentic-ai-summit-2026
    lecture: "131"
    timestamps: ["07:01"]
---
# Bradley-Terry / Elo Rating

A discrete-choice model in which the probability of preferring one option is the sigmoid of the difference between their rewards. Fitting it by maximum likelihood is a binary classification problem with the reward difference as the logit. Adding a constant to all rewards leaves the preferences unchanged, which DPO exploits to cancel the partition function.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs224r Lecture 08**
- **cs224r Lecture 09**
- **cs234 Lecture 08**
- **cs234 Lecture 09**
- **cs329z Lecture 13**
- **agentic-ai-summit-2026 Lecture 131**

## Related Concepts

- [[Reward Model]] (prerequisite for) — Defines the pairwise training loss
- [[DPO]] (prerequisite for) — DPO plugs a log-ratio reward into the same formulation
- [[Reward Model]] (enables) — Gives the training objective
- [[Reward Model]] (component of) — Loss used to fit it
- [[Plackett-Luce Model]] (related to) — Plackett-Luce generalizes it to rankings
- [[CodeClash]] (enables) — Ranks codebases by tournament outcomes
- [[Chatbot Arena]] (enables) — Ranks chat models from pairwise votes
