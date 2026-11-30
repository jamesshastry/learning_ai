---
aliases: ["DPR"]
tags: [retrieval, dense, bi-encoder]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["15:17", "53:17", "54:35", "59:40"]
---
# Dense Passage Retrieval

A bi-encoder retriever with separate BERT encoders for questions and passages. Passage vectors are computed offline, scored by inner product, and trained with a contrastive loss using in-batch negatives and BM25 hard negatives. DPR beat BM25 on 4 of 5 datasets, and about 1,000 labeled pairs sufficed to beat BM25.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[BM25]] (contrasts with) — Semantic versus lexical matching
- [[Cross-Encoder Reranking]] (contrasts with) — Bi-encoder precomputes, cross-encoder cannot
- [[RAG]] (component of) — Retriever in the original RAG model
