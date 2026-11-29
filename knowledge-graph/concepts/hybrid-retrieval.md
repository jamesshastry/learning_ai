---
aliases: ["hybrid search", "hybrid rank", "hybrid memory retrieval"]
tags: [retrieval, knowledge-graphs, streaming-data]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["23:26", "23:40", "23:58"]
  - course: agentic-ai-summit-2026
    lecture: "111"
    timestamps: ["03:57"]
---
# Hybrid Retrieval

Retrieval that spans two sources at once: stable domain memories held in a cold-storage graph, and live high-volume streaming data. The agent must reach both and judge which memory is best to use at that moment.

## Key Points from Sources

- **cme295 Lecture 06**
- **agentic-ai-summit-2026 Lecture 111**

## Related Concepts

- [[Bi-Encoder]] (composes) — Supplies the semantic ranking
- [[BM25]] (composes) — Supplies the keyword ranking
- [[Graph Ontology]] (enabled by) — graph structure and ontology materially affect retrieval accuracy
