---
aliases: ["transformer layer", "encoder block"]
tags: [transformer, architecture]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# transformer_block

The repeating unit of a transformer model, consisting of:
  1. Multi-head self-attention
  2. Add & Norm (residual connection + layer normalization)
  3. Feed-forward network (position-wise MLP)
  4. Add & Norm
Stacking multiple blocks yields the full transformer model.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Multi-Headed Attention]] (contains)
- [[Transformer Architecture]] (stacked to form)
- [[Residual Connection]] (uses)
- [[Layer Normalization]] (uses)
