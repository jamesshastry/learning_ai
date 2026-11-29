---
aliases: ["infinite lookback", "long context window"]
tags: [context-window, attention-mechanism, long-range-dependencies]
type: concept
first_seen: scientific-computing/115
sources:
  - course: scientific-computing
    lecture: "115"
    timestamps: ["02:39", "03:00", "10:14"]
---
# Infinite Look-Back Period

The transformer's ability to preserve associations across an entire document or book — information from page one is still available on page one hundred. Technically finite but so large it is called infinite.

## Key Points from Sources

- **scientific-computing Lecture 115**

## Related Concepts

- [[Recurrent Neural Network]] (contrasts with) — RNNs have a finite look-back that significantly limits capability.
- [[Attention Mechanism]] (enabled by) — Attention scores can be computed against the whole prior sequence.
