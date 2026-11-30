---
aliases: ["task ID conditioning"]
tags: [meta-rl, multi-task, exploration]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["40:08", "41:48", "43:54"]
---
# Task Identifier Conditioning

Each training task gets an identifier (one-hot index, language string, or vector). An execution policy conditioned on the identifier is trained with plain multi-task RL so it does not depend on exploration quality, while an exploration policy is rewarded for allowing a model to predict the identifier. A one-hot identifier generalizes poorly to new tasks.

## Key Points from Sources

- **cs224r Lecture 14**

## Related Concepts

- [[DREAM]] (prerequisite for) — DREAM replaces the raw ID with a bottlenecked representation
- [[Multi-Task Learning]] (uses) — The execution policy is trained as multi-task RL
