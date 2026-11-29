---
aliases: ["tool routing", "tool router"]
tags: [agents, tools, routing]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:06:02", "01:08:24", "01:10:24", "01:10:54"]
---
# Tool Selection

A step that narrows the full set of tools to a subset placed in the context, which reduces conflicts between overlapping tools and context bloat. A lightweight, low-latency LLM router decides based on conversation history, memory of past queries, user profile, and which tools the user has turned on. It can also follow rules such as excluding one tool when another is chosen.

## Key Points from Sources

- **cme295 Lecture 06**

## Related Concepts

- [[Function Calling]] (part of) — Determines which tool definitions the LLM can call
- [[Semantic Routing]] (related to) — Both route queries with a lightweight model
