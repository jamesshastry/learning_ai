---
aliases: []
tags: [code-generation, search, reward-model]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["24:41", "29:00", "30:06", "38:06"]
---
# AlphaCode 2

Successor system that fine-tunes Gemini Pro instead of pretraining its own model. It uses a family of fine-tuned generators for diversity, C++-only sampling, and a learned scoring model that picks the best sample per cluster. It matches AlphaCode's 1M-sample solve rate with about 100 samples and reaches 43% vs 25% at 1M samples.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Reward Model]] (uses) — Scoring model estimates correctness in [0, 1]
- [[AlphaCode]] (related to) — Improves on it with a stronger base model and learned selection
- [[Solution Clustering]] (uses) — Keeps the top 10 largest clusters before scoring
