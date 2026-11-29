---
aliases: ["ViT", "image transformer"]
tags: [transformer, vision, architecture]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# vision_transformer

A transformer applied to images by treating fixed-size image patches as tokens. Pipeline: split image into patches → linear embed each patch → add position embeddings → prepend [CLS] token → standard transformer encoder → MLP head for classification. Learns edge-detector-like filters and spatial position similarities without convolutional inductive bias.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Transformer Architecture]] (specializes)
- [[cls_token]] (uses)
- [[Positional Encoding]] (uses)
- [[dosovitskiy2020]] (reference)
