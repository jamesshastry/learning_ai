---
aliases: ["MCP", "MCP server"]
tags: [agents, tools, protocols, infrastructure, mcp, agent-to-agent, integration, interoperability]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:13:34", "01:14:02", "01:14:49"]
  - course: cmu-agents-f26
    lecture: "02"
    timestamps: ["38:16", "40:00"]
  - course: agentic-ai-summit-2026
    lecture: "149"
    timestamps: ["03:26", "05:09"]
---
# Model Context Protocol Server

A standard for connecting any tool to any LLM provider that supports it. An MCP server holds the tool implementations and business logic, and the MCP client (the application the user talks to) calls it. MCP defines three buckets: tools (argument and output templates), prompts (shortcuts into workflows), and resources (data the application supplies). It doesn't decide what the tool descriptions should say.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 02**
- **agentic-ai-summit-2026 Lecture 149**

## Related Concepts

- [[Model Context Protocol Server]] (composes) — Server side of the client/server architecture
- [[Function Calling]] (enables) — Write a tool once and expose it to every compatible LLM
- [[Tool Interface]] (related to) — MCP standardizes how clients discover and invoke external interfaces.
- [[Agentic Enterprise]] (enables) — cross-vendor agent interop is what makes the agentic model deliverable
