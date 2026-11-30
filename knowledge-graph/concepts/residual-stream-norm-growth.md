---
aliases: ["activation norm growth over depth"]
tags: [stability, depth, activations]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Residual Stream Norm Growth

The tendency of residual-stream norms to increase with layer depth. It appears comparably in RNNs and Transformers, so it is not attention-specific; later layers simply seem to want to contribute more. A plain RNN without MLPs, residuals, or pre-norm shows no growth after layer 2.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Norm Pinning]] (related to) — Pinning norms after training a while is nearly harmless
- [[Pre-Norm]] (related to) — Pre-norm models show growing activations
