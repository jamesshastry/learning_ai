---
aliases: ["causal self-attention", "causal masking"]
tags: [attention, decoding]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["01:24:14", "01:38:00", "01:41:27"]
---
# Masked Self-Attention

Decoder self-attention where each token may attend only to itself and preceding tokens, since future tokens are not yet generated. Implemented with a triangular mask of minus infinities before the softmax, which zeroes those weights.

## Key Points from Sources

- **cme295 Lecture 01**

## Related Concepts

- [[Self-Attention]] (example of) — A causally restricted form of self-attention
