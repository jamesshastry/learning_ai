---
aliases: ["MCP", "MCP server", "Model Context Protocol Server"]
tags: [agents, tools, protocols, infrastructure, tool-use, systems, protocol, interfaces, mcp, agent-to-agent, integration, interoperability]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:13:34", "01:14:02", "01:14:49"]
  - course: cmu-agents-f26
    lecture: "02"
    timestamps: ["38:16", "40:00"]
  - course: cs329z
    lecture: "01"
    timestamps: ["1:00:03", "1:00:46", "1:00:54"]
  - course: cs329z
    lecture: "04"
    timestamps: ["01:06:07", "01:09:18", "01:11:47", "01:12:10"]
  - course: agentic-ai-summit-2026
    lecture: "149"
    timestamps: ["03:26", "05:09"]
---
# Model Context Protocol

A standard for connecting any tool to any LLM provider that supports it. An MCP server holds the tool implementations and business logic, and the MCP client (the application the user talks to) calls it. MCP defines three buckets: tools (argument and output templates), prompts (shortcuts into workflows), and resources (data the application supplies). It doesn't decide what the tool descriptions should say.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 02**
- **cs329z Lecture 01**
- **cs329z Lecture 04**
- **agentic-ai-summit-2026 Lecture 149**

## Related Concepts

- [[Function Calling]] (enables) — Write a tool once and expose it to every compatible LLM
- [[Tool Interface]] (related to) — MCP standardizes how clients discover and invoke external interfaces.
- [[Function Calling]] (uses) — Standardizes how tools are exposed to models
- [[REST API]] (uses) — FastMCP.from_openapi wraps REST routes as MCP tools
- [[Agentic Enterprise]] (enables) — cross-vendor agent interop is what makes the agentic model deliverable
