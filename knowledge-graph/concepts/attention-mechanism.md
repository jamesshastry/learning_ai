---
aliases: ["attention", "Attention", "transformer", "foundation model", "scaled dot-product attention", "attending"]
tags: [architecture, attention, sequence-modeling, transformer, transformers, foundation-models, attention-mechanism, softmax, inner-product]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["55:22", "57:04"]
  - course: mit-6s191
    lecture: "02"
    timestamps: ["42:35", "43:15"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["00:12", "08:55", "15:34"]
  - course: scientific-computing
    lecture: "115"
    timestamps: ["09:29", "11:28", "12:03"]
---
# Attention Mechanism

A mechanism that enables neural networks to learn which parts of an input sequence are most important by computing similarity scores between query and key representations, then extracting relevant features via weighted combination with value representations. Eliminates the need for sequential recurrence and enables parallel processing.

## Key Points from Sources

- **cme295 Lecture 01**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 114**
- **scientific-computing Lecture 115**

## Related Concepts

- [[Self-Attention]] (enables) — Self-attention is attention "on steroids" across the whole sequence
- [[Self-Attention]] (generalizes) — Self-attention applies attention within a single sequence.
- [[Transformer Architecture]] (enables) — The attention mechanism is the foundational building block of transformers.
- [[Recurrent Neural Network]] (extends) — generalizes the recurrent sequence model presented here
- [[Query, Key, Value Matrices]] (enabled by) — Attention is defined entirely in terms of the learned Q, K and V matrices.
- [[Multi-Headed Attention]] (component of) — A single attention head is one member of the multi-head ensemble.
