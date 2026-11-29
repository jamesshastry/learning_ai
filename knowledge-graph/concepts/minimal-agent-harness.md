---
aliases: ["lightweight harness", "minimal scaffold", "thin harness", "adaptive agent workflow"]
tags: [agent-harness, coding-agents, tooling, comparison, architecture, agent-design, maintainability]
type: concept
first_seen: agentic-ai-summit-2026/107
sources:
  - course: agentic-ai-summit-2026
    lecture: "107"
    timestamps: ["04:28", "05:02"]
  - course: agentic-ai-summit-2026
    lecture: "139"
    timestamps: ["06:47", "08:49"]
---
# Minimal Agent Harness

The design principle of keeping the custom agent scaffolding as thin as possible over a general coding agent. NVIDIA migrated its training workflow off a deep-agent stack because general coding agents evolved to subsume it, so a thin harness inherits foundation-model progress instead of duplicating it.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 107**
- **agentic-ai-summit-2026 Lecture 139**

## Related Concepts

- [[Context Minimization for Small LLMs]] (enables) — Small harnesses keep the prompt surface small enough for tiny local models.
