---
aliases: ["Retrieval Augmented Generation", "Retrieval-Augmented Generation"]
tags: [architecture, application, retrieval, agents, prompting, applications, rag, grounding]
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
  - course: cs329a
    lecture: "08"
    timestamps: ["48:32", "48:58", "49:36"]
  - course: cs329z
    lecture: "03"
    timestamps: ["07:47", "11:14", "13:08", "20:00"]
---
# RAG

A pipeline in which a retriever p(z|x) returns top-K passages for a query and a generator p(y|x,z) writes the answer conditioned on them, marginalizing over passages. Facts are updated by editing the index rather than the weights, and the model can cite its sources. In the original formulation the retriever and generator are trained jointly while the document index is frozen.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cme295 Lecture 06**
- **cs294-agentic-f25 Lecture 02**
- **cs329a Lecture 08**
- **cs329z Lecture 03**

## Related Concepts

- [[Vector Database]] (related to) — RAG uses vector databases to store and retrieve document embeddings
- [[Large Language Model]] (related to) — RAG augments LLM generation with retrieved factual context
- [[Bi-Encoder]] (uses) — Stage-1 candidate retrieval over precomputed chunk embeddings
- [[Cross-Encoder Reranking]] (uses) — Stage-2 reranking of ~100 candidates down to top-k
- [[Vector Database]] (uses) — Stores chunk embeddings for candidate retrieval
- [[Memory Systems (Agentic Systems)]] (enables) — RAG over past conversations is one way to implement long-term memory
- [[Agentic AI]] (evolved into) — RAG has become implicit infrastructure within agentic systems
- [[Agentic RAG]] (contrasts with) — Single up-front retrieval vs on-demand retrieval
- [[Chunking]] (uses) — Retrieval units are chunks with embeddings
- [[Dense Passage Retrieval]] (uses) — Original RAG retriever is DPR with BERT encoders
- [[Agentic RAG]] (prerequisite for) — Agentic variants make retrieval a decision inside the loop
