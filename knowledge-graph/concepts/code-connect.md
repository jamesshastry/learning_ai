---
aliases: ["Figma Code Connect"]
tags: [code-connect, design-to-code, mcp, figma, design-systems]
type: concept
first_seen: config-2026/01
sources:
  - course: config-2026
    lecture: "01"
    timestamps: ["10:13", "12:11", "13:46"]
  - course: config-2026
    lecture: "11"
    timestamps: ["05:50"]
  - course: config-2026
    lecture: "13"
    timestamps: ["15:13", "15:24", "15:35"]
  - course: config-2026
    lecture: "18"
    timestamps: ["09:53", "16:01", "16:55"]
---
# Code Connect

Figma's mechanism for mapping design components to production code snippets, delivered to agents through the MCP server. Templates compile near-production snippets that deliberately include hints such as literal labels and stubbed event handlers so the agent knows the code is representational. This year it gained a framework-agnostic template API, slot rendering, publishing MCP tools, and a dedicated skill.

## Key Points from Sources

- **config-2026 Lecture 01**
- **config-2026 Lecture 11**
- **config-2026 Lecture 13**
- **config-2026 Lecture 18**

## Related Concepts

- [[Model Context Protocol]] (uses) — snippets are served to agents via Figma's MCP server
- [[Precise Design Context]] (example of) — the canonical example of precise context for agents
- [[Design System]] (part of) — Code Connect mappings are part of what makes Nova agent-readable
- [[Model Context Protocol]] (related to) — the MCP server surfaces Code Connect snippets to agents
- [[AI Coding Agents]] (enables) — correct component usage when implementing from Figma
- [[Design-Code Naming Parity]] (enables) — building the mappings surfaced the mismatches
- [[Design System MCP Server]] (related to) — makes the MCP's component references precise
