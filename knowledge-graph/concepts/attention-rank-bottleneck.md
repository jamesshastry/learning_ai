---
aliases: ["Low-Rank Attention Bottleneck"]
tags: [transformers, attention]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Attention Rank Bottleneck

Attention scores QK^T have rank at most d_head, which is below the sequence length n, constraining possible attention patterns. The effect is muted because point retrieval (a one-hot row) needs only d_head near 16 for n=128, while random diffuse rows need d_head at least n.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Multi-Headed Attention]] (related to) — Head count and d_head trade off
- [[Softmax Bottleneck]] (contrasts with) — Less consequential than the output bottleneck
