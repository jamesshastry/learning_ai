---
aliases: ["in-hand rotation"]
tags: [robotics, manipulation]
type: concept
first_seen: cs224r/17
sources:
  - course: cs224r
    lecture: "17"
    timestamps: ["38:26", "39:49"]
---
# In-Hand Object Rotation

A dexterous manipulation task solved with the RMA recipe. One simulation-trained policy rotates objects of 5 to 198 g with varied friction, center of mass and shape, zero-shot on a real hand. Proprioceptive history serves as contact detection, from which shape and size can be inferred.

## Key Points from Sources

- **cs224r Lecture 17**

## Related Concepts

- [[Rapid Motor Adaptation]] (uses) — Same two-phase adaptation structure
- [[Proprioception]] (uses) — Contact detection from joint-versus-action mismatch
