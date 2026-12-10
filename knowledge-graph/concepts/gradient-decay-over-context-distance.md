---
aliases: ["gradient locality in time"]
tags: [gradient-flow, context, recurrence]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["11:06", "11:50", "13:58", "14:05"]
---
# Gradient Decay Over Context Distance

The size of the loss gradient with respect to each earlier hidden state. For the last-token loss it decays exponentially with distance for the RNN, much less for the GRU, and least for the Transformer. For the full-sequence loss the profile is flat, because the total loss mixes all per-token losses and so depends on each hidden state about equally.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Attention Sink]] (related to) — Shows up as a first-token spike in the Transformer plot
