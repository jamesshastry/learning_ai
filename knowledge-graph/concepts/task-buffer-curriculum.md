---
aliases: []
tags: [curriculum, data, coding]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["28:09", "28:45", "29:16"]
---
# Task Buffer Curriculum

A buffer of validated (program, input, output) triplets with success and failure counts, from which the proposer samples references. Tasks are checked for program integrity, safety, and deterministic outputs before entering training. Together with the difficulty reward, this gives a curriculum that evolves over time.

## Key Points from Sources

- **cs329a Lecture 20**

## Related Concepts

- [[Absolute Zero]] (component of) — Conditions the proposer on past tasks to promote diversity
- [[Learnability Reward]] (related to) — Difficulty reward decides which tasks matter
