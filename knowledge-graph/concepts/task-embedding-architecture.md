---
aliases: ["shared backbone with task embedding"]
tags: [multi-task-learning, model-architecture]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Task Embedding Architecture

Multi-task network architecture where a single shared backbone processes all states, and a task embedding (from one-hot or learned lookup) is concatenated into the latent representation before the action head. Scalable and enables efficient cross-task sharing, but may suffer from gradient interference across tasks.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Index-Conditioned Policy Architecture]] (type of)
- [[Multiple Networks Architecture]] (alternative)
- [[Multiple Prediction Heads Architecture]] (alternative)
