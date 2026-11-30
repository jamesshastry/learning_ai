---
aliases: ["Text Arena", "arena-style evaluation", "pairwise human preference ranking", "LM Arena"]
tags: [evaluation, human-evaluation, leaderboards, chat, elo, training]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:41:11", "01:41:35", "01:42:09"]
  - course: cs329z
    lecture: "13"
    timestamps: ["17:54", "18:25", "19:30"]
  - course: cs336
    lecture: "12"
    timestamps: ["15:00"]
---
# Chatbot Arena

Platforms where users ask a question, see two model answers, and pick the better one. Pairwise votes are aggregated into a model ranking that reflects user preference. Such rankings are expensive (providers' credits pay for free usage), slow (many pairwise observations needed for stability), and subjective (users may prefer answers that are wrong).

## Key Points from Sources

- **cme295 Lecture 07**
- **cs329z Lecture 13**
- **cs336 Lecture 12**

## Related Concepts

- [[Bradley-Terry / Elo Rating]] (uses) — Pairwise votes are converted to a ranking (math skipped in lecture)
- [[Artificial Analysis Intelligence Index]] (contrasts with) — User-preference ranking vs benchmark aggregation
- [[Benchmark Saturation and Lifecycle]] (contrasts with) — Relative metrics resist the saturation seen in static sets
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
