---
aliases: ["agentic retrieval-augmented generation", "Agent-Augmented RAG"]
tags: [rag, agents, search, agentic-rag, RAG, application]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["55:07", "55:13", "59:35"]
  - course: cs329z
    lecture: "03"
    timestamps: ["01:08:57", "01:09:02", "01:14:28"]
  - course: llm-agents-f24
    lecture: "03"
    timestamps: ["52:54", "55:35", "56:00"]
---
# Agentic RAG

The model generates a search query between special tokens when it detects uncertainty during reasoning. The retrieval tool returns documents that are inserted directly into the reasoning chain, possibly many times in one session. It beats single-shot RAG on multi-step reasoning, but long noisy documents can still disrupt the chain.

## Key Points from Sources

- **cs329a Lecture 08**
- **cs329z Lecture 03**
- **llm-agents-f24 Lecture 03**

## Related Concepts

- [[Search-o1]] (prerequisite for) — Search-o1 builds on it by adding document reasoning
- [[RAG]] (contrasts with) — RAG retrieves once up front, while agentic RAG retrieves on demand
- [[RAG]] (uses) — Builds on the retriever and generator pipeline
- [[Self-RAG]] (composes) — One implementation
- [[Search-R1]] (composes) — One implementation
- [[Multimodal RAG]] (extends) — Agentic RAG adds reasoning capabilities to multimodal retrieval.
- [[ReAct]] (uses) — Many agentic RAG implementations use ReAct-style reasoning loops.
