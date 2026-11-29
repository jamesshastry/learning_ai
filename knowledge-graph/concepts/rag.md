---
aliases: ["Retrieval Augmented Generation", "Retrieval-Augmented Generation"]
tags: [architecture, application, retrieval, agents, prompting, applications]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["01:05:00"]
  - course: cme295
    lecture: "06"
    timestamps: ["09:13", "10:15", "10:23"]
  - course: cs294-agentic-f25
    lecture: "02"
    timestamps: ["01:04:36"]
---
# RAG

Retrieve, augment, generate. Compare the query against a chunked, embedded knowledge base to fetch relevant documents, add them to the prompt (usually marked with special tags), and generate the answer from the augmented prompt. It addresses the knowledge cutoff without the size, quality, and cost problems of putting everything in the context.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cme295 Lecture 06**
- **cs294-agentic-f25 Lecture 02**

## Related Concepts

- [[Vector Database]] (related to) — RAG uses vector databases to store and retrieve document embeddings
- [[Large Language Model]] (related to) — RAG augments LLM generation with retrieved factual context
- [[Bi-Encoder]] (uses) — Stage-1 candidate retrieval over precomputed chunk embeddings
- [[Cross-Encoder Reranking]] (uses) — Stage-2 reranking of ~100 candidates down to top-k
- [[Vector Database]] (uses) — Stores chunk embeddings for candidate retrieval
- [[Memory Systems (Agentic Systems)]] (enables) — RAG over past conversations is one way to implement long-term memory
- [[Agentic AI]] (evolved into) — RAG has become implicit infrastructure within agentic systems
