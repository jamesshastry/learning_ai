---
aliases: ["hybrid models", "mixed attention"]
tags: [hybrid, sequence-models, long-context, attention, linear-attention]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["01:17:53", "01:18:40"]
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["07:56"]
---
# Hybrid Attention Models

Architectures that mix a few attention layers with many linear recurrent layers. Qwen uses three Gated DeltaNet layers per attention layer, paying a third of the quadratic cost and making long-context serving much cheaper; "basically everybody" does this. A careful study finds ratios like 6:1 or 12:1 still work on many tasks, and hybrids can even beat pure attention: you need some attention, but not much.

## Key Points from Sources

- **cs312 Lecture 12**
- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[Gated DeltaNet]] (related to) — Recurrent layer in the hybrid
- [[Self-Attention]] (related to) — Occasional global-mixing layer
- [[Architecture-Systems Co-Design]] (related to) — Driven by serving cost
- [[Dynamic KV Cache Partitioning]] (enabled by) — their divergent per-layer memory behavior is what forces dynamic memory splits
