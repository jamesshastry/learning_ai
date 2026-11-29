---
aliases: ["LayerNorm", "layer norm"]
tags: [architecture, training, transformer, normalization, training-stability]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["50:00"]
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# Layer Normalization

A normalization technique that normalizes activations across the feature dimension (as opposed to batch normalization which normalizes across the batch). Applied after each sub-layer in the transformer block to stabilize training.


## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cs4756 Lecture 25**

## Related Concepts

- [[Transformer Architecture]] (part of) — Layer normalization is applied after each sub-layer in the transformer
- [[Residual Connections]] (related to) — Layer normalization is paired with residual connections in transformer blocks
- [[transformer_block]] (used in)
