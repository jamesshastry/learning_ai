---
aliases: ["context parallelism for decode"]
tags: [model-parallelism, kv-cache, decoding]
type: concept
first_seen: agentic-ai-summit-2026/85
sources:
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["04:44"]
---
# Decode Context Parallelism

A parallelism strategy that shards work around the KV cache during decoding; unlike tensor, pipeline, data, expert, and sequence parallelism, it has no counterpart in the training world and is specific to inference.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[Workload-Aware Model Parallelism]] (instance of) — one of the seven parallelism types vLLM must select and tune among
