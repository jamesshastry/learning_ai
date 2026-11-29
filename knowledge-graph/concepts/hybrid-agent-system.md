---
aliases: ["compound AI system", "neural-symbolic hybrid", "Modular AI Systems", "Language Model Programs"]
tags: [architecture, security, agents, theory, framework]
type: concept
first_seen: cs294-agentic-f25/12
sources:
  - course: cs294-agentic-f25
    lecture: "12"
    timestamps: ["05:56"]
  - course: llm-agents-f24
    lecture: "05"
    timestamps: ["02:44", "03:01", "04:46"]
---
# Hybrid Agent System

An agentic AI system combining traditional software (symbolic components written by programmers) with neural components (LLMs). The interaction between these two layers creates unique security challenges not present in either alone.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 12**
- **llm-agents-f24 Lecture 05**

## Related Concepts

- [[Agentic AI Attack Surface]] (creates) — The hybrid nature introduces new attack vectors at the neural-symbolic boundary
- [[DSPy]] (implemented by) — DSPy provides the programming framework for compound AI systems.
- [[RAG]] (example of) — RAG is a familiar example of a compound AI system.
