---
aliases: ["MoS"]
tags: [softmax, expressivity, vocabulary-head]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Mixture of Softmaxes

A vocabulary head that mixes several softmax components. MoS-4 helps only at rank 64 and not at full rank. It behaves like an effective rank multiplier: despite a 4x larger effective dimension, MoS-4 at rank 64 matched a plain softmax at rank 128, about 2x.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Softmax Rank Bottleneck]] (related to) — mitigates it at low rank
