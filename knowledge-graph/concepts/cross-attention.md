---
aliases: ["encoder-decoder attention"]
tags: [attention, architecture]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["01:19:26", "01:20:09", "01:38:15"]
---
# Cross-Attention

Attention in the decoder where queries come from the decoder tokens and keys and values come from the final encoder output. Every decoder block receives the last encoder embeddings, letting each generated token be expressed in terms of the source text.

## Key Points from Sources

- **cme295 Lecture 01**

## Related Concepts

- [[Self-Attention]] (contrasts with) — Q and K/V come from different sequences
- [[Encoder-Decoder Architecture]] (component of) — Bridges encoder and decoder
