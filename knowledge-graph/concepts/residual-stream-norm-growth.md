---
aliases: ["activation norm growth over depth"]
tags: [stability, depth, activations]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["03:56", "04:21", "05:04"]
---
# Residual Stream Norm Growth

The rise of the residual-stream norm with depth. It is about the same in a Transformer and a tanh RNN, so it comes from the residual structure, not the layer type. A plain stack with no residuals or MLPs grows a bit at first but stops after a few layers.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Norm Pinning]] (related to) — Pinning norms halfway through training is nearly harmless
- [[Unraveled View of Residual Networks]] (related to) — The main cause of the growth
