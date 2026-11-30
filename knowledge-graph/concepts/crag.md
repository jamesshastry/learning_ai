---
aliases: ["Corrective RAG"]
tags: [agentic-rag, evaluation]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["01:10:52", "01:11:04", "01:11:37"]
---
# CRAG

A plug-and-play design with a lightweight evaluator between retriever and generator. It scores retrieved documents, and the confidence selects an action: keep and refine them, discard and rewrite the query with a web search, or do both when ambiguous. The generator is not modified.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Agentic RAG]] (example of) — Addresses the quality-of-retrieval decision
- [[Self-RAG]] (contrasts with) — Separate evaluator rather than a trained generator
