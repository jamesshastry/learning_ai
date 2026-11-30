---
aliases: ["context design", "context loading", "prompt context", "context supply", "flavors of context"]
tags: [agents, context, context-engineering, design-patterns, prompting, inference-cost, rag, mcp, memory]
type: concept
first_seen: cs329a/17
sources:
  - course: cs329a
    lecture: "17"
    timestamps: ["16:42", "16:53", "1:02:21"]
  - course: cs329z
    lecture: "02"
    timestamps: ["01:10:21", "01:10:48", "01:10:59", "01:12:58"]
  - course: cs329z
    lecture: "06"
    timestamps: ["56:17", "57:36", "58:00"]
  - course: agentic-ai-summit-2026
    lecture: "41"
    timestamps: ["25:03", "26:13"]
  - course: own-your-intelligence-2026
    lecture: "06"
    timestamps: ["15:29"]
---
# Context Engineering

The practice of choosing which docs, tools, instructions and history go into the LLM's window, as prompt engineering gave way to managing large possible contexts. It rests on two principles, keep the context focused (avoid bloat) and preserve continuity (keep requirements, goals, constraints, progress, and the KV cache). Even the best models do better with good context engineering.

## Key Points from Sources

- **cs329a Lecture 17**
- **cs329z Lecture 02**
- **cs329z Lecture 06**
- **agentic-ai-summit-2026 Lecture 41**
- **own-your-intelligence-2026 Lecture 06**

## Related Concepts

- [[Context Compaction]] (related to) — Compaction is one context management technique
- [[Low-Context Contractor Effect]] (related to) — Context is what separates maintainers from contractors
- [[Context Rot]] (uses) — Rot is the reason not to put everything in context
- [[Context Compaction]] (composes) — Compaction is the fallback once context grows too long
- [[Prompt Engineering]] (contrasts with) — Context engineering supersedes phrase-level prompt crafting
- [[RAG]] (uses) — Retrieval recovers only the relevant memories or files
- [[Persistent Event Log]] (composes) — One pattern for building context
- [[Observation Masking]] (composes) — Another pattern for compressing context
- [[Context Isolation]] (composes) — Another pattern for keeping contexts small
- [[Production and Development Stacks]] (component of) — configured as part of the harness in a sovereign production stack
