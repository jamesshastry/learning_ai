---
aliases: ["ViT", "image transformer"]
tags: [vision, transformers, multimodal, transformer, architecture]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["40:39", "41:44", "42:37", "43:45"]
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# vision_transformer

ViT, published in 2020, applies the transformer encoder to an image. The image is cut into patches, a learned linear transformation turns each patch into a vector, and position embeddings plus a class token join the sequence. Self-attention then builds each patch from all the others, and the class token output gets projected to say what the image shows. Its limit is a fixed category.

## Key Points from Sources

- **cme295 Lecture 09**
- **cs4756 Lecture 25**

## Related Concepts

- [[Self-Attention]] (uses) — Patches are vectors, so attention needs no text tokens
- [[CLIP]] (prerequisite for) — CLIP moves past fixed categories to free-form captions
- [[BERT]] (related to) — The class token follows the BERT pattern
- [[Transformer Architecture]] (specializes)
- [[cls_token]] (uses)
- [[Positional Encoding]] (uses)
- [[dosovitskiy2020]] (reference)
