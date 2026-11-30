---
aliases: []
tags: [agent-memory, memory-maintenance]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["1:06:00", "1:11:18", "1:13:17"]
---
# Mem0

A background memory workflow that extracts entities and relations from messages, detects conflicts with existing memories, and resolves them with four actions: ADD, UPDATE, DELETE and NOOP. It keeps memory current as information changes, and helps with preference evolution in PersonaMem, but was the weakest controller in MemoryArena. A-Mem is similar in using an agent dedicated to memory management.

## Key Points from Sources

- **cs329z Lecture 07**

## Related Concepts

- [[Knowledge Graph Memory]] (uses) — graph variant resolves conflicts
- [[Agent Memory Benchmarks]] (related to) — evaluated on PersonaMem and MemoryArena
