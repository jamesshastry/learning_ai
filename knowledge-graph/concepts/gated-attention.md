---
aliases: []
tags: [attention, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["48:04", "48:32"]
---
# Gated Attention

Attention whose output is multiplied by a learned, input-dependent gate, like an input gate in an RNN. The gate can close, so the layer can do nothing without needing a sink. Used in Qwen3, where it cuts the sink from 46.7% to 4.8%. Other fixes in the same family are an extra logit in the softmax denominator and a learnable sink token.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Attention Sink]] (contrasts with) — Shrinks the sink
- [[Data-Dependent Gating]] (part of) — Gating ideas from recurrence applied to attention
