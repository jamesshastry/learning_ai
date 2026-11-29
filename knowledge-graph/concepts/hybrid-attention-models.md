---
aliases: ["hybrid models", "mixed attention"]
tags: [long-context, attention, linear-attention]
type: concept
first_seen: agentic-ai-summit-2026/85
sources:
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["07:56"]
---
# Hybrid Attention Models

Modern LLMs that interleave global (full) attention layers with cheaper mechanisms such as sliding-window or linear attention (e.g. Kimi Delta Attention), which is what makes ~1M-token contexts feasible since global attention alone is too memory-hungry.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[Dynamic KV Cache Partitioning]] (enabled by) — their divergent per-layer memory behavior is what forces dynamic memory splits
