---
aliases: ["MCP", "MCP server", "Model Context Protocol Server"]
tags: [agents, tools, protocols, infrastructure, tool-use, systems, protocol, interfaces, mcp, agent-to-agent, integration, interoperability, ai-workflow, integrations, context, design-to-code, connectors, figma-mcp, tooling]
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
  - course: config-2026
    lecture: "01"
    timestamps: ["01:22", "01:36", "28:15"]
  - course: config-2026
    lecture: "02"
    timestamps: ["02:20", "02:49"]
  - course: config-2026
    lecture: "09"
    timestamps: ["07:55", "08:01", "09:04"]
  - course: config-2026
    lecture: "11"
    timestamps: ["05:59", "12:33", "14:00", "16:22"]
  - course: config-2026
    lecture: "12"
    timestamps: ["06:16", "14:20", "14:46"]
  - course: config-2026
    lecture: "13"
    timestamps: ["10:00", "11:31", "15:01"]
---
# Model Context Protocol

A standard for connecting any tool to any LLM provider that supports it. An MCP server holds the tool implementations and business logic, and the MCP client (the application the user talks to) calls it. MCP defines three buckets: tools (argument and output templates), prompts (shortcuts into workflows), and resources (data the application supplies). It doesn't decide what the tool descriptions should say.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 02**
- **cs329z Lecture 01**
- **cs329z Lecture 04**
- **agentic-ai-summit-2026 Lecture 149**
- **config-2026 Lecture 01**
- **config-2026 Lecture 02**
- **config-2026 Lecture 09**
- **config-2026 Lecture 11**
- **config-2026 Lecture 12**
- **config-2026 Lecture 13**

## Related Concepts

- [[Function Calling]] (enables) — Write a tool once and expose it to every compatible LLM
- [[Tool Interface]] (related to) — MCP standardizes how clients discover and invoke external interfaces.
- [[Function Calling]] (uses) — Standardizes how tools are exposed to models
- [[REST API]] (uses) — FastMCP.from_openapi wraps REST routes as MCP tools
- [[Agentic Enterprise]] (enables) — cross-vendor agent interop is what makes the agentic model deliverable
- [[Code Connect]] (enables) — serves production component context to agents
- [[MCP Connector]] (enables) — each connector is an MCP integration
- [[Design System MCP Server]] (enables) — the protocol layer under Meta's design-system server
- [[Context Engineering]] (related to) — delivering the right context at the right time
- [[Agent Skill]] (enables) — Rocket's skills are built on top of Figma MCP calls
- [[Agent-Generated Design Annotations]] (enables) — the MCP annotations tool lets an agent write notes onto layers
- [[Multi-Skill Orchestration]] (enables) — lets chained skills act across tools
- [[Code-to-Figma Visual Diffing]] (enables) — the write path into Figma
