---
aliases: ["attention mask", "causal mask"]
tags: [transformer, attention, autoregressive]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# masking

A mechanism that restricts which tokens each query token is allowed to attend to by zeroing out (masking) certain entries in the attention matrix before the softmax. Three main variants:
  - Fully-visible: all tokens attend to all tokens.
  - Causal: token y_t can only attend to x_{t'} for t' <= t
    (lower-triangular attention matrix).
  - Causal with prefix: a prefix is fully visible; later tokens are causal.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[attention_matrix]] (applied to)
- [[decision_transformer]] (used in)
- [[autoregressive_generation]] (enables)
