---
aliases: ["tiered caching", "prefix cache tiering"]
tags: [inference-serving, memory-hierarchy, kv-cache, gpu]
type: concept
first_seen: agentic-ai-summit-2026/70
sources:
  - course: agentic-ai-summit-2026
    lecture: "70"
    timestamps: ["06:45", "08:02"]
---
# Tiered KV Cache

A serving-stack redesign that spills prefix cache down through HBM, CPU DRAM, SSD and pooled memory, using the idle time while an agent waits on tool calls so the prefix is warm when the model resumes; p99 TTFT fell from 17.3 s to 5.4 s.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 70**
