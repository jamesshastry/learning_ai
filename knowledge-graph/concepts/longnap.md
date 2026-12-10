---
aliases: ["Long-Context Next Action Prediction"]
tags: [prediction, retrieval, reinforcement-learning]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["31:23", "34:57", "36:06", "37:14"]
---
# LongNAP

A next action predictor (Shaikh et al., COLM 2026) that uses in-context learning instead of slow weight updates. It reasons about what to retrieve, fetches relevant past reasoning for this user, reasons about the current moment, then predicts the next actions. It is trained with rewards from "watching and waiting". It beats SFT and few-shot baselines by 39.4%, and some users are much more predictable than others.

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[Next Action Prediction]] (part of) — A method for the task
- [[RAG]] (related to) — Retrieves past reasoning before predicting
