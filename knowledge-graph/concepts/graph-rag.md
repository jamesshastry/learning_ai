---
aliases: ["Graph RAG", "graph RAG", "graph rag", "graph retrieval-augmented generation", "GraphRAG"]
tags: [indexing, graph, rag, knowledge-graph, retrieval, graph-rag, hallucination, evaluation]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["38:45", "39:12", "39:47"]
  - course: agentic-ai-summit-2026
    lecture: "106"
    timestamps: ["03:49"]
  - course: agentic-ai-summit-2026
    lecture: "83"
    timestamps: ["08:39", "10:16", "13:38"]
---
# Graph RAG

An index in which an LLM extracts entities and relations from chunks into a knowledge graph, which is clustered into communities. At query time each community summary partially answers the question and the partial answers are merged into a global answer. It suits questions that synthesize across many documents, and extends to molecules, social and citation networks.

## Key Points from Sources

- **cs329z Lecture 03**
- **agentic-ai-summit-2026 Lecture 106**
- **agentic-ai-summit-2026 Lecture 83**

## Related Concepts

- [[RAPTOR]] (related to) — Structured indexes for higher-level questions
- [[RAG]] (example of) — A graph-structured variant of RAG
- [[Agentic Information Retrieval]] (component of) — relationship-aware retrieval for multi-hop agent workflows
- [[Context Intelligence Layer]] (component of) — A graph RAG corpus is one of the five things agents require of knowledge.
- [[Multihop Reasoning]] (enables) — Graph retrieval is what lets agents chain hops to answer complex questions.
