---
aliases: ["server and runner", "two-halves model"]
tags: [architecture, session-management, always-on]
type: concept
first_seen: agentic-ai-summit-2026/138
sources:
  - course: agentic-ai-summit-2026
    lecture: "138"
    timestamps: ["04:49", "05:16"]
---
# Server-Runner Architecture

Omnigent's design: a server holds session history, policies, MCP servers, skills, and custom agents, while a runner (laptop, dev box, Kubernetes pod, or cloud sandbox) executes the agent. One common API is spoken by terminal, web UI, and desktop app, so sessions survive closing the laptop.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 138**

## Related Concepts

- [[Session-Aware Policies]] (enables) — because the server sees every prompt, tool call, and file, it can enforce whole-session policies
