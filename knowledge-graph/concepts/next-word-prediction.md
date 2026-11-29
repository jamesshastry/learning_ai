---
aliases: ["next-word prediction", "language modeling", "conditional probability of the next word", "language modeling objective"]
tags: [training, foundation, next-word-prediction, probability, language-models]
type: concept
first_seen: cs294-agentic-f25/01
sources:
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["00:27", "12:00"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["05:28", "06:07", "06:14"]
---
# Next-Word Prediction

The core language-modeling task of estimating p(w_{j+1} | w_j, w_{j-1}, …, w_{j-n+1}) — the probability of the next word given the preceding n words — with generation done by sampling among high-probability candidates rather than always taking the argmax.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 01**
- **scientific-computing Lecture 114**

## Related Concepts

- [[Scaling Laws]] (enables) — Pre-training performance follows predictable scaling laws with compute
- [[Mid-training]] (followed by) — Mid-training continues pre-training on higher-quality curated data
- [[Sequence Model]] (enabled by) — a trained F_theta supplies the conditional distribution
- [[Rollout]] (composes) — repeated next-word sampling produces a rollout
