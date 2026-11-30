---
aliases: ["Dynamic Embeddings", "Contextual Embeddings", "Contextual Retrieval"]
tags: [theory, architecture, indexing, rag, hybrid-search]
type: concept
first_seen: MIT15.773/08
sources:
  - course: MIT15.773
    lecture: "08"
    timestamps: ["15:00"]
  - course: cs329z
    lecture: "03"
    timestamps: ["29:27", "30:54", "32:35", "33:42"]
---
# Contextual Embeddings

An Anthropic technique where an LLM is prompted with the whole document and one chunk and returns 50-100 tokens situating the chunk, which are prepended before indexing. The contextualized chunk is indexed twice, as an embedding and in BM25. It cut the top-20 failed-retrieval rate from 5.7 to 3.7 for embeddings, and from 5 to 2.9 for the hybrid setup, at the cost of one LLM call per chunk.

## Key Points from Sources

- **MIT15.773 Lecture 08**
- **cs329z Lecture 03**

## Related Concepts

- [[Word Embeddings]] (contrasts with) — Contextual embeddings are dynamic per-context, unlike static word embeddings
- [[BERT]] (related to) — BERT produces contextual embeddings as its output representations
- [[Chunking]] (uses) — Enriches each chunk with document-level context
- [[BM25]] (uses) — Contextualized chunks are also indexed sparsely
- [[Late Chunking]] (contrasts with) — Late chunking needs no LLM call and adds no tokens per chunk
