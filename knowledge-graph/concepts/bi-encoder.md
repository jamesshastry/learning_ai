---
aliases: ["bi-encoder retrieval", "dual encoder"]
tags: [retrieval, embeddings]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["18:13", "18:34", "19:18"]
---
# Bi-Encoder

A retrieval setup where an encoder-only model embeds the query and each chunk separately, and relevance is a similarity between the two vectors. It's cheap because chunk embeddings are precomputed, so inference needs only the query embedding and an approximate nearest-neighbor search. The same model must embed every chunk so scores stay comparable.

## Key Points from Sources

- **cme295 Lecture 06**

## Related Concepts

- [[Cross-Encoder Reranking]] (contrasts with) — Separate embeddings lose token-level interactions that a cross-encoder captures
- [[Vector Database]] (uses) — Precomputed chunk embeddings live in a vector DB
- [[BM25]] (contrasts with) — Semantic similarity vs exact keyword overlap
