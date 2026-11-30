---
aliases: ["compound AI system", "neural-symbolic hybrid", "AI workflow", "Modular AI Systems", "Language Model Programs", "Hybrid Agent System"]
tags: [architecture, security, agents, systems, workflows, theory, framework]
type: concept
first_seen: cs294-agentic-f25/12
sources:
  - course: cs294-agentic-f25
    lecture: "12"
    timestamps: ["05:56"]
  - course: cs329z
    lecture: "01"
    timestamps: ["53:41", "56:19", "56:24"]
  - course: cs329z
    lecture: "05"
    timestamps: ["04:38", "36:00", "01:08:14"]
  - course: llm-agents-f24
    lecture: "05"
    timestamps: ["02:44", "03:01", "04:46"]
---
# Compound AI Systems

A system that strings together several model calls, tools and program logic (including loops and routing) to complete a task, with control flow written by the developer. More reliable and easier to debug than an agent, and a good fit for narrow, repeatable tasks like adding every email to a calendar.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 12**
- **cs329z Lecture 01**
- **cs329z Lecture 05**
- **llm-agents-f24 Lecture 05**

## Related Concepts

- [[Agentic AI Attack Surface]] (creates) — The hybrid nature introduces new attack vectors at the neural-symbolic boundary
- [[Workflow vs. Agent]] (composes) — Two ways to organize a compound system
- [[RAG]] (composes) — A common compound pattern
- [[Model Context Protocol]] (uses) — MCP standardizes connecting components
- [[Spectrum of Agency]] (example of) — Middle position, control flow in the program
- [[LangGraph]] (uses) — One way to implement it
- [[DSPy]] (uses) — Another way to implement it
- [[DSPy]] (implemented by) — DSPy provides the programming framework for compound AI systems.
- [[RAG]] (example of) — RAG is a familiar example of a compound AI system.
