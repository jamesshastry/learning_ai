---
aliases: []
tags: [verification, coding-agents, front-end]
type: concept
first_seen: config-2026/16
sources:
  - course: config-2026
    lecture: "16"
    timestamps: ["15:16", "15:43", "16:09"]
---
# Agent Visual Feedback Loop

Giving the agent the ability to run and look at the application it is building (through VS Code's built-in browser, XcodeBuildMCP for native apps, or another MCP server or CLI) so it can screenshot, verify and fix its own work. VS Code also runs this in CI, where an agent screenshots front-end bug-fix PRs and reports what changed.

## Key Points from Sources

- **config-2026 Lecture 16**

## Related Concepts

- [[Model Context Protocol]] (uses) — MCP servers such as XcodeBuildMCP supply the eyes
- [[Self-Verification]] (enables) — the agent checks its own output against the running app
- [[Critical Dogfooding Agent]] (prerequisite for) — the dogfooder needs the ability to drive and screenshot the app
