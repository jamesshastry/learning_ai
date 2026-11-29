---
aliases: ["Dataset Aggregation", "DAGGER"]
tags: [algorithm, imitation-learning, model-free]
type: concept
first_seen: cs4756/20
sources:
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# DAgger

An iterative imitation learning algorithm that fixes behavior cloning's distribution shift. Starting from an initial (possibly BC) policy and empty buffer, each iteration: (1) rolls out the current learner π_i in the real world to collect visited states, (2) queries the expert for optimal actions π*(s) on those learner states, (3) aggregates the labeled data into the buffer, and (4) retrains the learner on the aggregated dataset. The best policy across iterations is selected. By training on the learner's own state distribution, it eliminates the compounding-error gap of BC.

## Key Points from Sources

- **cs4756 Lecture 20**

## Related Concepts

- [[Imitation Learning]] (contrasts with) — DAgger improves on BC by aggregating expert-labeled data from learner rollouts
- [[Distribution Shift]] (related to) — DAgger directly targets the covariate shift that BC suffers from
