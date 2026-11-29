---
aliases: ["GQA", "group query attention", "grouped query attention"]
tags: [attention, efficiency, inference, architecture, optimization]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:15:55", "01:16:30", "01:17:56"]
  - course: cme295
    lecture: "05"
    timestamps: ["01:28:16", "01:28:49", "01:29:25", "01:30:07"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["33:00", "35:01"]
  - course: cs336
    lecture: "03"
    timestamps: ["01:21:09", "01:22:36"]
---
# Grouped-Query Attention

An attention variant in which groups of query heads share one key/value projection. It sits between multi-head attention (one K/V per head) and multi-query attention (one K/V shared by all heads). It cuts the keys and values that must be cached during autoregressive decoding, which saves memory, and is very common in today's LLMs.

## Key Points from Sources

- **cme295 Lecture 02**
- **cme295 Lecture 05**
- **cmu-agents-f26 Lecture 03**
- **cs336 Lecture 03**

## Related Concepts

- [[KV Cache]] (enables) — fewer K/V heads shrink the cache that grows with decoding length
- [[Multi-Headed Attention]] (contrasts with) — MHA learns separate K/V projections for every head
- [[Multi-Latent Attention]] (contrasts with) — MLA compresses K/V into one latent rather than reducing head count
- [[Multi-Query Attention]] (related to) — GQA generalizes MQA by allowing more than one KV head
