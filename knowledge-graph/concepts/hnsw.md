---
aliases: ["Hierarchical Navigable Small World"]
tags: [vector-search, ann, indexing]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["46:35", "47:03", "47:46", "47:54"]
---
# HNSW

A widely used approximate-nearest-neighbor index with layered proximity graphs. All vectors are in layer 0 and higher layers are thinner random samples. Search starts at the top, greedily hops toward the query and descends when stuck, taking about log N hops. Each node's top layer is chosen at random at insertion, with cross-cluster links preventing traps.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[RAG]] (component of) — Makes top-K vector search fast at scale
