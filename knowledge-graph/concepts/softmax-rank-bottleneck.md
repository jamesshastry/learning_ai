---
aliases: []
tags: [architecture, softmax, expressivity]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Softmax Rank Bottleneck

A vocabulary head of limited rank restricts the logits the model can express, so loss rises at low rank (NLL falls from 3.26 at rank 32 to 2.93 at rank 512 in the assignment plot). A width of 1280 should not be bottlenecked. Fixes help only to the extent that they address this bottleneck.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Mixture of Softmaxes]] (related to) — acts as a rank multiplier
- [[Sigsoftmax]] (related to) — does not remove the bottleneck
- [[CPLM]] (related to) — helps at all ranks
