---
aliases: ["gradient locality in time"]
tags: [gradient-flow, context, recurrence]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Gradient Decay Over Context Distance

For the last-token loss, the gradient with respect to earlier hidden states decays exponentially with distance for RNNs, much less for GRUs, and least for Transformers. For the full-sequence loss the profile is flat, because every token contributes through nearby loss terms.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Attention Sink]] (related to) — Shows up as a first-token uptick in the Transformer plot
