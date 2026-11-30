---
aliases: ["MHA", "multi-head attention", "ensemble of attention heads", "multi_head_attention"]
tags: [architecture, attention, transformer, multi-head-attention, ensembles, transformers]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["30:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["01:24:32", "01:35:26", "01:36:01"]
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: scientific-computing
    lecture: "115"
    timestamps: ["12:23", "12:42", "13:24"]
---
# Multi-Headed Attention

An extension of dot-product attention that runs h independent attention heads in parallel, each with separate learned projections W_i^Q, W_i^K, W_i^V. Results are concatenated and projected:
  MultiHead(Q,K,V) = Concat(head_1, ..., head_h) W^O
  head_i = Attention(Q W_i^Q, K W_i^K, V W_i^V)
Multiple heads allow the model to capture different relationship types simultaneously.


## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cme295 Lecture 01**
- **cs4756 Lecture 25**
- **scientific-computing Lecture 115**

## Related Concepts

- [[Self-Attention]] (related to) — Each head performs independent self-attention with its own projections
- [[Transformer Architecture]] (part of) — Multi-head attention is the core building block of transformer layers
- [[Self-Attention]] (composes) — Each head computes scaled dot-product attention
- [[Self-Attention]] (extends)
- [[transformer_block]] (component of)
- [[Attention Is All You Need]] (reference)
- [[Attention Mechanism]] (extends) — Generalizes a single attention head into a weighted ensemble.
- [[Transformer Architecture]] (component of) — Multi-headed attention units sit in both encoder and decoder blocks.
