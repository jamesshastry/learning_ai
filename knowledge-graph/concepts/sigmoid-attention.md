---
aliases: []
tags: [attention, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["46:00", "46:55", "47:31"]
---
# Sigmoid Attention

Attention that uses a sigmoid on each query-key score instead of a softmax. With normalization (dividing by the sum) sinks remain. With no normalization, weights need not sum to one, so a head can truly do nothing and the sink essentially disappears. Gu et al. 2025 report the token-1 sink falling from 18.2% to 0.4% with about the same loss, and the effect holds at 1B parameters.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Attention Sink]] (contrasts with) — Removes the need for a dump token
- [[Gated Attention]] (related to) — Another fix that allows a no-op
