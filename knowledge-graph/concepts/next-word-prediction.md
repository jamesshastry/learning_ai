---
aliases: ["conditional probability of the next word", "language modeling objective"]
tags: [next-word-prediction, probability, language-models]
type: concept
first_seen: scientific-computing/114
sources:
  - course: scientific-computing
    lecture: "114"
    timestamps: ["05:28", "06:07", "06:14"]
---
# Next-Word Prediction

The core language-modeling task of estimating p(w_{j+1} | w_j, w_{j-1}, …, w_{j-n+1}) — the probability of the next word given the preceding n words — with generation done by sampling among high-probability candidates rather than always taking the argmax.

## Key Points from Sources

- **scientific-computing Lecture 114**

## Related Concepts

- [[Sequence Model]] (enabled by) — a trained F_theta supplies the conditional distribution
- [[Trajectory]] (composes) — repeated next-word sampling produces a rollout
