---
aliases: ["trace clustering", "clustering step"]
tags: [clustering, machine-learning, trace-analysis]
type: concept
first_seen: agentic-ai-summit-2026/11
sources:
  - course: agentic-ai-summit-2026
    lecture: "11"
    timestamps: ["03:43", "04:18"]
---
# Semantic Trace Clustering

A deliberately basic ML step that groups millions of daily production traces by semantic relevance. Most clusters are discarded as intended behavior; the few new clusters that surface each day flag previously unseen tail behaviors.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 11**

## Related Concepts

- [[Production Trace Analysis]] (component of) — Cheap pre-filter that avoids running expensive per-trace LLM analysis on everything.
