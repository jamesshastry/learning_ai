---
aliases: ["cross-encoder", "reranker", "re-ranking", "Cross-Encoder"]
tags: [retrieval, encoder-only, reranking]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["28:48", "29:46", "32:10", "33:49"]
  - course: cs329z
    lecture: "03"
    timestamps: ["01:02:53", "01:03:05", "01:05:24"]
---
# Cross-Encoder Reranking

The second retrieval stage. Each (query, candidate chunk) pair goes into one encoder-only Transformer as a single sequence, so bidirectional attention lets query and chunk tokens interact. The encoded [CLS] embedding is projected to a relevance score in [0, 1], trained on relevant and irrelevant pairs. It's too expensive for millions of chunks but affordable for about 100 candidates, and it can't be precomputed.

## Key Points from Sources

- **cme295 Lecture 06**
- **cs329z Lecture 03**

## Related Concepts

- [[BERT]] (uses) — BERT-style encoder with a classification head on the CLS token
- [[Bi-Encoder]] (contrasts with) — Joint encoding captures nuances like "red scarf, blue socks" vs "blue scarf, red socks"
- [[Dense Passage Retrieval]] (contrasts with) — Joint versus separate encoding
- [[ColBERT Late Interaction]] (contrasts with) — Late interaction keeps document vectors offline
