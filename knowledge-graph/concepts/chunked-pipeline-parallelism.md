---
aliases: ["chunked prefill pipeline", "long-context chunking"]
tags: [long-context, parallelism, prefill, million-token-context]
type: concept
first_seen: agentic-ai-summit-2026/86
sources:
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["06:17"]
---
# Chunked Pipeline Parallelism

Long-context technique that splits a long prompt into smaller chunks processed in parallel rather than prefilling the whole sequence at once, combined with an orthogonal dimension that splits sequences across GPUs.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 86**

## Related Concepts

- [[SGLang]] (component of) — SGLang's answer to 1M-token context windows
