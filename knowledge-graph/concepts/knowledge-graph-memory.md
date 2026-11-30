---
aliases: ["Zep"]
tags: [agent-memory, knowledge-graph, retrieval]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["25:09", "30:19"]
---
# Knowledge Graph Memory

Storing memories as a graph of entities and relationships extracted by an LLM from conversations. Zep organizes it into episodes, entities and communities, with LLM-written summaries of clustered entities to search over. Graph traversal such as GraphRAG offloads part of the lookup intelligence from the agent model.

## Key Points from Sources

- **cs329z Lecture 07**

## Related Concepts

- [[Graph RAG]] (uses) — graph traversal lookups
- [[Semantic Memory]] (related to) — typically used for semantic memory
- [[Mem0]] (related to) — graph variant keeps the graph up to date
