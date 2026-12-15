---
aliases: []
tags: [benchmark, evaluation, synthetic-data]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["46:13", "47:12", "48:06", "48:43"]
---
# ProactiveBench

A benchmark and training set for proactive agents (Lu et al., 2024). A user simulator role-plays coding, writing, and daily tasks seeded from real computer use, and an environment gym turns actions into events (about 6,000 training events). A reward model trained on human accept/reject labels reaches 91.8% F1 and scores agents. Fine- tuning raises F1 (about 60 to 67), but false alarms stay near 50%.

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[User Simulator]] (related to) — A user agent role-plays the person
- [[Reward Model]] (related to) — Learns human accept/reject judgments
- [[Proactive Agent]] (related to) — Scores and trains proactive help
