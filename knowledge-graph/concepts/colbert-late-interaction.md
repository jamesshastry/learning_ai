---
aliases: ["ColBERT", "MaxSim"]
tags: [retrieval, late-interaction]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["01:03:16", "01:05:52", "01:06:09", "01:07:01"]
---
# ColBERT Late Interaction

Keep one vector per token and encode query and document independently, so document vectors are precomputed. Interaction happens only at scoring time via MaxSim, which for each query token takes the best-matching document token and sums the scores. It sits between bi-encoder and cross-encoder in latency (458 ms end-to-end) at the cost of a token-level index.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Cross-Encoder Reranking]] (contrasts with) — Cheaper because document side is offline
- [[Dense Passage Retrieval]] (contrasts with) — Per-token versus per-passage vectors
