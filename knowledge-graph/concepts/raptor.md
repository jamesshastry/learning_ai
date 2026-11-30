---
aliases: ["Recursive Abstractive Processing for Tree-Organized Retrieval"]
tags: [indexing, hierarchical, rag]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["36:58", "37:35", "37:56"]
---
# RAPTOR

A hierarchical index built bottom-up by embedding chunks, clustering them, summarizing each cluster with an LLM, embedding the summaries and repeating to a root. Retrieval runs across all levels, so detail questions match leaves and thematic questions match summary nodes. It helps when an answer is spread across a document.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Graph RAG]] (related to) — Both add higher-level structure beyond flat chunks
- [[Chunking]] (uses) — Leaves are chunks
