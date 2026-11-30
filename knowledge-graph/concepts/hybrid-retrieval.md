---
aliases: ["hybrid search", "hybrid rank", "Hybrid Search", "hybrid memory retrieval"]
tags: [retrieval, fusion, knowledge-graphs, streaming-data]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["23:26", "23:40", "23:58"]
  - course: cs329z
    lecture: "03"
    timestamps: ["31:35", "01:00:47", "01:00:52"]
  - course: agentic-ai-summit-2026
    lecture: "111"
    timestamps: ["03:57"]
---
# Hybrid Retrieval

Running sparse (BM25) and dense retrievers together and fusing the ranked lists. The two fail differently: BM25 misses paraphrase and dense retrieval misses rare literals such as error codes and product IDs. Fusion usually beats either alone.

## Key Points from Sources

- **cme295 Lecture 06**
- **cs329z Lecture 03**
- **agentic-ai-summit-2026 Lecture 111**

## Related Concepts

- [[Bi-Encoder]] (composes) — Supplies the semantic ranking
- [[BM25]] (composes) — Supplies the keyword ranking
- [[Reciprocal Rank Fusion]] (uses) — A common way to merge the two rankings
- [[BM25]] (uses) — Sparse component
- [[Graph Ontology]] (enabled by) — graph structure and ontology materially affect retrieval accuracy
