---
aliases: ["SMT", "Scene Memory Transformer"]
tags: [robot-learning, transformer, POMDP, navigation]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# scene_memory_transformer

A transformer policy for embodied navigation in POMDP settings (Fang et al., CVPR 2019). At each step, the current observation (image, pose, previous action) is encoded and stored in a scene memory buffer. A transformer encoder-decoder attends over all stored embeddings to predict the next action. Supports long-horizon tasks: Roaming, Coverage, and Search.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Transformer Policy]] (is a)
- [[Transformer Architecture]] (uses)
- [[fang2019]] (reference)
