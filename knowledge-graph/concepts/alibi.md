---
aliases: ["Attention with Linear Biases"]
tags: [architecture, position]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:01:40"]
---
# ALiBi

A position method that adds a bias to the attention logits that varies linearly with the distance between query and key positions. Like the T5 learned relative bias, it acts only inside attention. Unlike T5 bias, nothing has to be learned per distance.

## Key Points from Sources

- **cme295 Lecture 02**

## Related Concepts

- [[RoPE]] (contrasts with) — RoPE rotates q and k instead of adding a bias, and is what is used today
