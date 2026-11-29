---
aliases: ["Scaled Dot-Product Attention", "scaled dot-product attention", "self-attention", "attention mechanism", "Intra-Attention"]
tags: [architecture, theory, transformer, attention]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["10:00"]
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["47:05", "50:02"]
---
# dot_product_attention

A mechanism that lets each token directly attend to all other tokens by computing attention weights from Query-Key dot products and aggregating Values. Formally:
  Attention(Q, K, V) = Softmax(Q K^T / sqrt(d_k)) V
where Q in R^{n_q x d_k}, K in R^{n_k x d_k}, V in R^{n_k x d_v}. Scaling by 1/sqrt(d_k) prevents softmax saturation.


## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**

## Related Concepts

- [[Multi-Head Attention]] (prerequisite for) — Self-attention is run in parallel across multiple heads in multi-head attention
- [[Query-Key-Value]] (related to) — Q, K, V projections are the core components of the self-attention computation
- [[transformer_block]] (component of)
- [[multi_head_attention]] (extended by)
- [[query_key_value]] (uses)
- [[vaswani2017]] (reference)
- [[Attention Mechanism]] (variant of) — Self-attention is attention applied within a single input.
