---
aliases: ["selective fine-tuning"]
tags: [fine-tuning, attention, foundation-models]
type: concept
first_seen: scientific-computing/116
sources:
  - course: scientific-computing
    lecture: "116"
    timestamps: ["03:32", "03:41"]
---
# Selective Refinement

A refinement strategy that randomly selects a subset of the attention heads and updates only those weights with new application-specific data, because updating the full model is very expensive.

## Key Points from Sources

- **scientific-computing Lecture 116**

## Related Concepts

- [[Refinement Tuning]] (instance of) — A specific way to perform refinement tuning.
- [[Additive Refinement]] (contrasts with) — Modifies existing weights in place rather than appending a new model.
