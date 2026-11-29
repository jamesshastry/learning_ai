---
aliases: ["long-term memory", "short-term memory", "agent memory", "G Brain", "Knowledge Wiki", "Persistent Memory", "Agent Memory", "long context", "memory system", "persistent agent context", "memory consolidation", "decision traces"]
tags: [agents, memory, architecture, data, infrastructure, learning, agent-memory, long-context, continual-learning, ai-memory, agent-infrastructure, context-engineering, memory-consolidation, decision-traces]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:31:14", "01:31:38", "01:32:09", "01:32:35"]
  - course: cs153
    lecture: "03"
    timestamps: ["00:00", "27:02", "27:08", "28:02", "33:01", "34:16"]
  - course: llm-agents-f24
    lecture: "02"
    timestamps: ["26:14", "28:16", "32:36", "34:38"]
  - course: agentic-ai-summit-2026
    lecture: "39"
    timestamps: ["04:54"]
  - course: agentic-ai-summit-2026
    lecture: "47"
    timestamps: ["00:14", "00:46"]
  - course: agentic-ai-summit-2026
    lecture: "83"
    timestamps: ["09:43"]
---
# Memory Systems (Agentic Systems)

How an agent retains knowledge across long-running tasks, split into two philosophies: in-context memory moving information as tokens/text, and weight-level updates. In-context is weak at implicit knowledge like user preferences or email style; weight-level is weak at discrete facts like a phone number. Both are argued to be necessary.

## Key Points from Sources

- **cme295 Lecture 06**
- **cs153 Lecture 03**
- **llm-agents-f24 Lecture 02**
- **agentic-ai-summit-2026 Lecture 39**
- **agentic-ai-summit-2026 Lecture 47**
- **agentic-ai-summit-2026 Lecture 83**

## Related Concepts

- [[RAG]] (uses) — Retrieval over past conversations
- [[Tool Selection]] (enables) — Memory of past queries informs tool routing
- [[Agentic Computing]] (part of) — Memory systems provide the persistent knowledge base for agents.
- [[Contextual Awareness (for agents)]] (enables) — Memory systems provide agents with the necessary context and knowledge.
- [[Self-Healing Systems]] (enables) — Agents use memory to diagnose and implement fixes for self-healing.
- [[Reflexion]] (enables) — Reflexion generates textual insights stored in long-term memory.
- [[Reasoning Agent]] (part of) — Long-term memory is a core component of reasoning agent architecture.
- [[Personal AI]] (component of) — one of the five unsolved problems blocking mass-market personal AI
- [[Memory as a Data Problem]] (enabled by) — the talk argues AI memory is delivered by data-systems work, not agent design
- [[Context Intelligence Layer]] (component of) — Memory is one of the three strata of the layer.
