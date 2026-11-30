---
aliases: ["hybrid models", "mixed attention"]
tags: [hybrid, sequence-models, long-context, attention, linear-attention]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["07:56"]
---
# Hybrid Attention Models

Architectures that mix attention with linear recurrent layers; the newest Qwen models use a 3:1 Gated DeltaNet to attention ratio. They aim for attention's capacity with good inference cost. Controlled ablations are scarce, with some evidence of low loss at small hybrid ratios.

## Key Points from Sources

- **cs312 Lecture 12**
- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[Gated DeltaNet]] (uses) — Recurrent layer in the hybrid
- [[Self-Attention]] (uses) — Periodic global-mixing layer
- [[Dynamic KV Cache Partitioning]] (enabled by) — their divergent per-layer memory behavior is what forces dynamic memory splits
