---
aliases: ["LLM in a loop calling tools"]
tags: [agents, architecture, tool-calling]
type: concept
first_seen: own-your-intelligence-2026/02
sources:
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["02:43"]
---
# Core Agent Loop

The universal agent architecture: a request arrives, the LLM generates, the generation may include a tool call, the tool is invoked, and the observation is passed back to the LLM. Simple but highly general, and behind essentially every agent in production today.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Middleware]] (extended by) — advanced harnesses run this same loop with machinery layered in
