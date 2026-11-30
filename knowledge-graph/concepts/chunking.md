---
aliases: ["Document Chunking", "Text Segmentation"]
tags: [indexing, rag]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["23:46", "26:23", "27:19", "28:10"]
---
# Chunking

Splitting documents into the basic unit of retrieval. Fixed-size chunks of 100-500 tokens with 10-20% overlap are the baseline, since small chunks lack context and large ones average many topics. Alternatives are semantic splits on sentences or headings, context-enriched chunks with metadata or summaries, and LLM-detected break points.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Contextual Embeddings]] (prerequisite for) — Contextual retrieval repairs chunks that lose their surrounding context
- [[Late Chunking]] (contrasts with) — Late chunking embeds first and splits after
- [[RAG]] (component of) — Defines the retrieval unit
