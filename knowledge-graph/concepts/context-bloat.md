---
aliases: ["garbage context", "context waste"]
tags: [context-engineering, token-efficiency, agent-failure-modes]
type: concept
first_seen: agentic-ai-summit-2026/51
sources:
  - course: agentic-ai-summit-2026
    lecture: "51"
    timestamps: ["01:03", "01:29"]
---
# Context Bloat

The share of an agent's context window consumed by tool, RAG, or MCP output that is irrelevant to the current prompt. In Headroom's GPU debugging work with Claude Code, 90% of context was spent reading data that did not matter to the task.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 51**
