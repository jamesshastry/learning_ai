---
aliases: ["KDA"]
tags: [attention, kv-cache, model-architecture, kimi-k3]
type: concept
first_seen: agentic-ai-summit-2026/70
sources:
  - course: agentic-ai-summit-2026
    lecture: "70"
    timestamps: ["05:28", "06:02"]
---
# Kimi Delta Attention

A linear attention mechanism with recurrent layers used in 69 of Kimi K3's 93 layers, fixing the number of tokens computed in those layers so KV cache stays small — about 15.5 GB measured on an AMD MI355 node of eight 288 GB GPUs.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 70**

## Related Concepts

- [[Tiered KV Cache]] (contrasts with) — attacks KV cache growth in the model rather than in the serving stack
