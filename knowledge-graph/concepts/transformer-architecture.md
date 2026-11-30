---
aliases: ["Transformer", "Encoder-Decoder Transformer", "transformer model", "Transformer Architecture", "transformer", "transformer head", "attention heads", "attention mechanism", "Transformer Architecture with Attention"]
tags: [architecture, transformer, sequence-modeling, transformers, encoder-decoder, deep-learning, attention, large-language-models]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["50:00"]
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["42:47", "54:50"]
  - course: scientific-computing
    lecture: "115"
    timestamps: ["03:16", "04:25", "14:36"]
  - course: scientific-computing
    lecture: "116"
    timestamps: ["00:17", "01:08", "02:02"]
---
# Transformer Architecture

A sequence model that maps an input sequence to an output sequence using repeated self-attention and feed-forward layers. Each output token attends directly to all input tokens, giving O(1) maximum path length. Total complexity per layer: O(n^2 * d) for sequence length n and dimension d.


## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 115**
- **scientific-computing Lecture 116**

## Related Concepts

- [[Multi-Headed Attention]] (related to) — Multi-head attention is the core mechanism in each transformer block
- [[Residual Connection]] (related to) — Residual connections enable gradient flow through deep transformer stacks
- [[transformer_block]] (composed of)
- [[Positional Encoding]] (requires)
- [[masking]] (uses)
- [[vision_transformer]] (specialization)
- [[Transformer Policy]] (applied in)
- [[Attention Is All You Need]] (reference)
- [[Self-Attention]] (built on) — The transformer is built on stacked self-attention heads.
- [[Attention Mechanism]] (composes) — The attention head is the critical piece inside the transformer block.
- [[Tokenization]] (composes) — Input embedding of the transformer is a tokenization procedure.
- [[Positional Encoding]] (composes) — Position of each token is encoded before entering the attention head.
- [[Recurrent Neural Network]] (contrasts with) — Transformers replace the RNN's finite look-back with a near-infinite one.
- [[Value, Key, and Query Matrices]] (composes) — These matrices are the weights inside the attention mechanism.
