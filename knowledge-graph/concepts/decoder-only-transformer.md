---
aliases: ["decoder-only", "GPT-style model", "causal language model", "transformer block", "multi-head causal self-attention"]
tags: [architecture, llm, autoregressive, attention, transformers]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["14:24", "17:00", "28:29"]
  - course: cs329z
    lecture: "02"
    timestamps: ["17:45", "19:16", "21:00", "27:19", "28:49"]
---
# Decoder-Only Transformer

The architecture behind most modern LLMs. Tokens are embedded and combined with positional embeddings, then pass through stacked blocks of multi-head causal self-attention (Q, K, V projections, a causal mask, scaled softmax) and a feed-forward layer, each with layer norm and residual connections, followed by an LM head over the vocabulary. Attention gives O(1) sequential steps for parallel training but O(n^2) cost in sequence length.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs329z Lecture 02**

## Related Concepts

- [[Encoder-Decoder Architecture]] (contrasts with) — causal attention over the input vs bidirectional encoder attention
- [[GPT]] (related to) — GPT is the canonical decoder-only family
- [[Attention Mechanism]] (composes) — Multi-head causal self-attention is the core layer
- [[Positional Encoding]] (uses) — Learned positional embeddings are the only ordering signal and bound context length
- [[Linear Attention]] (contrasts with) — Linear attention removes the softmax to avoid n^2 cost
