---
aliases: ["Positional Embedding", "Sinusoidal Encoding", "position embedding", "sinusoidal position embedding", "position embeddings", "absolute position embedding", "positional embedding", "positional encoder"]
tags: [architecture, theory, position, transformer, positional-encoding, sequence-models]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["42:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["01:13:24", "01:14:03", "01:15:41"]
  - course: cme295
    lecture: "02"
    timestamps: ["46:16", "51:10", "55:22"]
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["47:40", "48:00"]
  - course: scientific-computing
    lecture: "115"
    timestamps: ["03:31", "03:43"]
---
# Positional Encoding

Vectors that encode a token's position and are added to its embedding, because self-attention alone loses word order. Learned absolute embeddings fail beyond the training length. Sinusoidal embeddings use sin/cos pairs whose frequency decreases with dimension index, so PE(m)·PE(n) = sum_i cos(omega_i (m-n)) depends only on the offset. Additive schemes push position through every layer, including the FFN.

## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cme295 Lecture 01**
- **cme295 Lecture 02**
- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 115**

## Related Concepts

- [[Transformer Architecture]] (part of) — Positional encoding is a required component to preserve word order in transformers
- [[Self-Attention]] (related to) — Positional encoding compensates for attention's lack of inherent position awareness
- [[Self-Attention]] (enables) — Restores word order information lost by order-agnostic attention
- [[RoPE]] (contrasts with) — RoPE injects position only inside attention instead of adding it to inputs
- [[transformer]] (required by)
- [[vision_transformer]] (used in)
- [[decision_transformer]] (used in)
- [[Transformer]] (part of) — Positional encodings are a required component of transformer architectures.
- [[Transformer Architecture]] (component of) — Applied to the embedded input before the attention head.
