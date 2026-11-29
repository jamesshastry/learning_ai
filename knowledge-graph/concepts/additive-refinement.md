---
aliases: ["additive tuning", "concatenation"]
tags: [fine-tuning, foundation-models]
type: concept
first_seen: scientific-computing/116
sources:
  - course: scientific-computing
    lecture: "116"
    timestamps: ["03:57", "04:05", "04:18"]
---
# Additive Refinement

The simplest refinement strategy: the output becomes a concatenation of the LLM with an extra model — effectively one additional layer at the end — that modulates the values toward the desired solutions.

## Key Points from Sources

- **scientific-computing Lecture 116**

## Related Concepts

- [[Transfer Learning]] (instance of) — A specific way to perform refinement tuning.
- [[LoRA Fine-Tuning]] (contrasts with) — Concatenates a new model alongside rather than merging it in.
