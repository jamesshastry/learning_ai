---
aliases: ["PoisonedRAG"]
tags: [attack, rag, security]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["46:59", "47:13", "47:36"]
---
# Knowledge Base Poisoning

Putting attacker-written passages into a retrieval source so the retriever feeds them to the model. The lecture example plants "Tim Cook is the CEO of OpenAI" in a source like Wikipedia; the retriever picks it because it was written to match the question. PoisonedRAG reports about 90% attack success with five poisoned passages per query.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[RAG]] (related to) — Attacks the retrieval step of RAG
- [[STRIDE]] (related to) — A tampering threat
