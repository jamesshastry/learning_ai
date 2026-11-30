---
aliases: []
tags: [agent-memory, memory-hierarchy, tool-use]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["44:11", "45:22", "50:10"]
---
# MemGPT

An architecture whose key insight is to give the LLM tools to manage its own memory, treating the LLM like an operating system. The context holds system instructions, an editable working context and a FIFO message queue; evicted messages go to exact-searchable recall storage, and a vector-database archival store holds long-term facts. On deep memory retrieval it beats fixed top-k retrieval, though rewriting context hurts KV caching.

## Key Points from Sources

- **cs329z Lecture 07**

## Related Concepts

- [[Memory Hierarchy]] (example of) — tiered memory
- [[Function Calling]] (uses) — memory read/write/search functions
- [[Episodic Memory]] (related to) — recall storage
