---
aliases: []
tags: [figjam, mcp, human-agent-collaboration]
type: concept
first_seen: config-2026/01
sources:
  - course: config-2026
    lecture: "01"
    timestamps: ["23:49", "24:21", "25:30"]
---
# FigJam as Agentic Interface

Using a FigJam board, reachable by external agents over MCP, as the shared surface for working with agents. Agents read a prompt section, do work in Figma and the codebase, write sub-agent plans for human review, and post results back. Board-specific onboarding code blocks reduce how much the agent must infer.

## Key Points from Sources

- **config-2026 Lecture 01**

## Related Concepts

- [[Model Context Protocol]] (uses) — MCP plus the plugin API let agents read and write the board
- [[Human Context Window]] (related to) — the same board holds the human's curated inputs
