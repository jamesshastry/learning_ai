---
aliases: ["Text Arena", "arena-style evaluation", "pairwise human preference ranking"]
tags: [evaluation, human-evaluation, leaderboards, training]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:41:11", "01:41:35", "01:42:09"]
  - course: cs336
    lecture: "12"
    timestamps: ["15:00"]
---
# Chatbot Arena

Platforms where users ask a question, see two model answers, and pick the better one. Pairwise votes are aggregated into a model ranking that reflects user preference. Such rankings are expensive (providers' credits pay for free usage), slow (many pairwise observations needed for stability), and subjective (users may prefer answers that are wrong).

## Key Points from Sources

- **cme295 Lecture 07**
- **cs336 Lecture 12**

## Related Concepts

- [[Bradley-Terry / Elo Rating]] (uses) — Pairwise votes are converted to a ranking (math skipped in lecture)
- [[Artificial Analysis Intelligence Index]] (contrasts with) — User-preference ranking vs benchmark aggregation
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
