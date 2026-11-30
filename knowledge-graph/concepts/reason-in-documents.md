---
aliases: []
tags: [retrieval, context-engineering, deep-research]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["56:17", "56:50", "01:00:36"]
---
# Reason-in-Documents

A step within Search-o1's retrieval tool. The model analyzes each retrieved document against the current query and its previous reasoning, extracts the relevant information, and appends only that to the chain. It works like taking notes on references, and it keeps the context clean so more documents help rather than hurt.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Search-o1]] (component of) — Distinguishes it from plain agentic RAG
- [[Context Engineering]] (related to) — Keeps only the relevant information in the context
