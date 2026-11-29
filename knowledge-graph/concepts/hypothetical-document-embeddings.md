---
aliases: ["HyDE", "hypothetical document embedding"]
tags: [retrieval, query-transformation]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["24:45", "24:54", "25:02"]
---
# Hypothetical Document Embeddings

A fix for the mismatch between query embeddings (questions) and document embeddings (statements). An LLM writes a fake document from the prompt, and the similarity search uses that generated document instead of the raw query, since it looks more like the real chunks.

## Key Points from Sources

- **cme295 Lecture 06**

## Related Concepts

- [[Bi-Encoder]] (related to) — Improves stage-1 retrieval quality without changing the encoder
