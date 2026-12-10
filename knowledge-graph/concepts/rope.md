---
aliases: ["Rotary Position Embedding", "rotary positional embeddings", "rotary positional embedding", "rotary positional encoding"]
tags: [architecture, position, attention, positional-encoding]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:02:06", "01:06:46", "01:08:12"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "13"
    timestamps: ["06:14", "08:12", "08:58"]
  - course: cs336
    lecture: "03"
    timestamps: ["32:58", "36:00"]
---
# RoPE

Encodes position by rotating the query and key vectors by angles proportional to their positions, applied block-wise to 2D dimension pairs with pair-dependent frequencies. Because (R_m q)^T (R_n k) = q^T R_{n-m} k, attention scores depend only on the relative offset. It requires no learning, extends to any length, and its scores roughly decay with distance.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs312 Lecture 02**
- **cs312 Lecture 13**
- **cs336 Lecture 03**

## Related Concepts

- [[Positional Encoding]] (contrasts with) — replaces additive embeddings in modern LLMs
- [[ALiBi]] (contrasts with) — rotation of q/k vs additive linear bias
- [[Self-Attention]] (component of) — Applied to queries and keys
- [[Recurrent Neural Network]] (contrasts with) — RNNs do not need positional encodings
- [[Sinusoidal Position Encoding]] (contrasts with) — RoPE multiplies with sines/cosines (no cross-terms) vs adding embeddings
