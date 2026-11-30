---
aliases: ["Search-O1"]
tags: [deep-research, agents, search]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["46:49", "50:40", "01:00:03", "01:04:26"]
---
# Search-o1

An agentic search framework for large reasoning models. It generates queries on the fly at knowledge gaps and then uses a Reason-in-Documents module to condense retrieved documents. It is prompting-based. It reaches strong GPQA and multi-hop QA results, and accuracy improves as more documents are retrieved.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Reason-in-Documents]] (uses) — Key module that extracts relevant chunks
- [[Deep Research Agent]] (example of) — Pattern used in homework 3
- [[Agentic RAG]] (uses) — Extends it with document analysis
