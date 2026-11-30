---
aliases: ["transformer-based policy", "transformer_policy"]
tags: [robot-learning, deep-learning, transformers, policy, transformer, POMDP]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# Transformer Policy

A robot control policy that uses a transformer neural network architecture (originally from NLP) to model long-range dependencies in observation sequences and produce robot actions. PI's 2024 system demonstrated generalist manipulation capabilities using transformer-based policies.

## Key Points from Sources

- **cs4756 Lecture 02**
- **cs4756 Lecture 25**

## Related Concepts

- [[End-to-End Robot Learning]] (related to) — Transformer policies are a class of end-to-end learned controllers
- [[Diffusion Policy]] (related to) — Both are high-capacity neural policy architectures for robot learning
- [[Transformer Architecture]] (uses)
- [[Partially Observable Markov Decision Process]] (addresses)
- [[scene_memory_transformer]] (instantiated by)
- [[decision_transformer]] (instantiated by)
- [[action_chunking]] (instantiated by)
