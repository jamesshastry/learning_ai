---
aliases: ["cache-aware model switching"]
tags: [caching, agentic-systems, model-routing]
type: concept
first_seen: agentic-ai-summit-2026/152
sources:
  - course: agentic-ai-summit-2026
    lecture: "152"
    timestamps: ["11:33"]
---
# Cache-Aware Routing

Routing that accounts for prompt caching by avoiding mid-session model switches, since an agentic loop repeats the same prompt each iteration and changing models discards the warm cache the previous model had built.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 152**

## Related Concepts

- [[Inference Router]] (extends) — adds a cache-continuity constraint to the routing decision
