---
aliases: ["context design", "context loading", "prompt context", "context supply", "flavors of context"]
tags: [agents, context, context-engineering, design-patterns, prompting, inference-cost, ai-workflow, rag, mcp, memory]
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
  - course: config-2026
    lecture: "06"
    timestamps: ["03:11", "14:43"]
  - course: config-2026
    lecture: "11"
    timestamps: ["14:42", "15:07", "15:30"]
  - course: config-2026
    lecture: "12"
    timestamps: ["06:16", "07:12"]
  - course: config-2026
    lecture: "16"
    timestamps: ["02:56", "20:31"]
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
- **config-2026 Lecture 06**
- **config-2026 Lecture 11**
- **config-2026 Lecture 12**
- **config-2026 Lecture 16**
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
- [[Agent Skill]] (uses) — skills turn raw captures into structured, reusable context
- [[Personal Context Graph]] (composes) — the accumulated product of personal context engineering
- [[Multi-Pass Component Implementation]] (enables) — staging the work keeps each pass's context focused
- [[Context-Profile-Experience Building Blocks]] (related to) — the context block is the talk's version of this practice
- [[Model Context Protocol]] (uses) — connectors provide access, while context files provide salience
- [[Product Brain]] (enables) — the compounding repository is context engineering at product scale
- [[Production and Development Stacks]] (component of) — configured as part of the harness in a sovereign production stack
