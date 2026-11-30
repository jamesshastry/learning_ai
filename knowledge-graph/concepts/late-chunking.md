---
aliases: []
tags: [indexing, embeddings]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["34:25", "35:05", "36:02"]
---
# Late Chunking

Embed the whole document with a long-context encoder first, then split and pool the token vectors within each chunk's span, so each chunk vector carries document-level information. It needs no LLM call and no added tokens. The gain over naive chunking is largest for small chunk sizes.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Chunking]] (contrasts with) — Reorders embedding and segmentation
- [[Contextual Embeddings]] (contrasts with) — Carries context in the vector rather than in added text
