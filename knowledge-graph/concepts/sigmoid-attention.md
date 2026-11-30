---
aliases: []
tags: [attention, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
---
# Sigmoid Attention

Attention that replaces softmax with a sigmoid, optionally with no normalization so rows can sum to anything. Gu et al. 2025 report sink on token 1 falling from 18.2% to 0.4% at equal validation loss, and from 45.1% to 2.5% at 1B parameters. Related fixes include sink logits, a learnable sink token, and attention gating (Qwen3: 46.7% to 4.8%).

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Attention Sink]] (contrasts with) — Eliminates the need for a dump token
