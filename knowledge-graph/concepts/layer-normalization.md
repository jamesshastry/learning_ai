---
aliases: ["LayerNorm", "layer norm", "layer_normalization"]
tags: [architecture, training, deep-learning, normalization, transformers, transformer, training-stability]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["50:00"]
  - course: cs221
    lecture: "04"
    timestamps: ["59:14", "59:43", "1:00:00", "1:00:44", "1:02:42"]
  - course: cs312
    lecture: "11"
    timestamps: ["48:07", "49:08", "52:37"]
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# Layer Normalization

Standardizes a layer's activations by subtracting the mean and dividing by the standard deviation, using $\sqrt{\sigma^2+\epsilon}$ to avoid division by zero. Learnable scale $\gamma$ (initialized 1) and shift $\beta$ (initialized 0) add expressivity. It keeps activation magnitudes away from zero and infinity.

## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cs221 Lecture 04**
- **cs312 Lecture 11**
- **cs4756 Lecture 25**

## Related Concepts

- [[Transformer Architecture]] (part of) — Layer normalization is applied after each sub-layer in the transformer
- [[Residual Connection]] (related to) — Layer normalization is paired with residual connections in transformer blocks
- [[Exploding and Vanishing Gradient Problem]] (contrasts with) — Controls activation magnitude
- [[Batch Normalization]] (related to) — Vision-oriented alternative the instructor calls more annoying to use
- [[Pre-LN vs Post-LN]] (related to) — Placement is the key choice
- [[transformer_block]] (used in)
