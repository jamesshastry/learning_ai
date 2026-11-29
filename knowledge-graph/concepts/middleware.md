---
aliases: ["hooks", "plugins", "middleware constructs"]
tags: [agent-harness, middleware, extensibility]
type: concept
first_seen: own-your-intelligence-2026/02
sources:
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["03:12", "04:26"]
---
# Middleware

Small customization units inserted at defined points in the agent loop — before the agent is invoked, before each model call, wrapping model calls, and wrapping tool calls. The same idea coding agents call hooks or plugins. Delivers sandboxes, file systems, sub-agents, memory, summarization, and context offloading without altering the core loop.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Summarization Middleware]] (instance of) — a before-model-call insertion
- [[Context Offloading]] (instance of) — a tool-call-wrapping insertion
