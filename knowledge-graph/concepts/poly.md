---
aliases: ["Poly agent"]
tags: [multi-agent, orchestration, parallelism]
type: concept
first_seen: agentic-ai-summit-2026/138
sources:
  - course: agentic-ai-summit-2026
    lecture: "138"
    timestamps: ["07:58", "25:33"]
---
# Poly

A shipped Omnigent custom agent that acts as a multi-agent coding orchestrator, fanning tasks out in parallel across Claude Code, Codex, Cursor, OpenCode and others to implement and review code, with one top-level harness driving and monitoring the sub-agents.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 138**

## Related Concepts

- [[Omnigent]] (component of) — ships as a built-in custom agent defined in plain YAML
- [[Smart Routing]] (enabled by) — setting Poly's harness to "auto" delegates model and harness choice to the classifier
