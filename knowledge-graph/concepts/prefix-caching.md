---
aliases: ["prompt caching", "prompt-state reuse"]
tags: [inference, optimization, infrastructure]
type: concept
first_seen: cmu-agents-f26/03
sources:
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["53:00", "01:00:00", "01:05:00"]
---
# Prefix Caching

Reusing computed model state for stable initial prompt tokens across agent turns or requests, reducing prefill latency and cost.

## Key Points from Sources

- **cmu-agents-f26 Lecture 03**

## Related Concepts

- [[KV Cache]] (related to) — Prefix caches store or reconstruct reusable attention state.
