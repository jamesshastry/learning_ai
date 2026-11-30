---
aliases: ["Self-Reflective RAG", "self-reflective RAG"]
tags: [agentic-rag, reflection, theory, rag, hallucination, self-critique]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["01:09:26", "01:09:47", "01:10:23"]
  - course: llm-agents-sp25
    lecture: "04"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "106"
    timestamps: ["03:53"]
---
# Self-RAG

A model trained to retrieve on demand, critique and generate using special reflection tokens. It emits a retrieval token when it needs evidence, generates a segment per passage in parallel, critiques relevance and support, then ranks and keeps the best. The retrieve and critique decisions are trained into the generator, requiring critique-labeled data.

## Key Points from Sources

- **cs329z Lecture 03**
- **llm-agents-sp25 Lecture 04**
- **agentic-ai-summit-2026 Lecture 106**

## Related Concepts

- [[Agentic RAG]] (example of) — Trains decisions 1 and 3 into the generator
- [[CRAG]] (contrasts with) — CRAG leaves the generator untouched
