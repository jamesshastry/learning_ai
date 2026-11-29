---
aliases: ["decoder-only", "GPT-style model", "causal language model"]
tags: [architecture, llm, autoregressive]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["14:24", "17:00", "28:29"]
---
# Decoder-Only Transformer

The original Transformer decoder with the encoder and the cross-attention block removed, leaving stacked causal multi-head attention plus feed-forward layers. Every task is framed as text-to-text next-token prediction decoded autoregressively, so fine-tuning is optional. It beat encoder-decoder models for generation because it is simpler and treats input and output tokens the same way.

## Key Points from Sources

- **cme295 Lecture 02**

## Related Concepts

- [[Encoder-Decoder Architecture]] (contrasts with) — causal attention over the input vs bidirectional encoder attention
- [[GPT]] (related to) — GPT is the canonical decoder-only family
