---
aliases: ["Tiered Memory", "GPU memory levels"]
tags: [agent-memory, architecture, hardware, optimization]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["44:06", "51:22"]
  - course: cs336
    lecture: "05"
    timestamps: ["45:00", "55:00"]
---
# Memory Hierarchy

Organizing memory into tiers such as in-context, short-term, medium-term and long-term stores, with promotion between them based on use. MemGPT lets the LLM decide, while MemoryOS uses a background workflow that promotes frequently accessed items into long-term persona memory.

## Key Points from Sources

- **cs329z Lecture 07**
- **cs336 Lecture 05**

## Related Concepts

- [[MemGPT]] (example of) — two-tier external storage plus context
- [[Memory Consolidation]] (related to) — moving items between tiers
- [[Flash Attention]] (enables) — Flash Attention exploits memory hierarchy by keeping computation in SRAM
