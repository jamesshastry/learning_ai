---
aliases: ["context data layer", "context intelligence", "context layer", "knowledge layer", "Enterprise Knowledge Layer"]
tags: [context, data-mining, agent-knowledge, context-engineering, agent-infrastructure, middleware, enterprise-ai, architecture, knowledge-graphs]
type: concept
first_seen: agentic-ai-summit-2026/150
sources:
  - course: agentic-ai-summit-2026
    lecture: "150"
    timestamps: ["03:23"]
  - course: agentic-ai-summit-2026
    lecture: "51"
    timestamps: ["00:31", "04:03"]
  - course: agentic-ai-summit-2026
    lecture: "83"
    timestamps: ["00:33", "08:54", "10:16"]
---
# Context Intelligence Layer

A middleware tier that sits between agentic harnesses and the model, intercepting everything returned by tool calls, RAG, and MCP servers so that context can be filtered, compressed, and shared intelligently rather than dumped raw into the window. Headroom Labs' stated product category.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 150**
- **agentic-ai-summit-2026 Lecture 51**
- **agentic-ai-summit-2026 Lecture 83**

## Related Concepts

- [[Context Bloat]] (enabled by) — the layer exists because raw tool output floods the context window
- [[Open Context]] (component of) — the open spec is the sharing half of the context intelligence vision
- [[Property Graph Data Model]] (enabled by) — The layer stores its data as a graph using the property graph model.
- [[Semantic and Metadata Readiness]] (component of) — The ontology/semantic layer is one of the layer's three strata.
- [[Memory Systems (Agentic Systems)]] (component of) — Memory is the third stratum alongside domain data and ontology.
