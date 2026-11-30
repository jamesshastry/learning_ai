---
aliases: ["AI-owned application state"]
tags: [generative-ui, agents, state-management]
type: concept
first_seen: config-2026/17
sources:
  - course: config-2026
    lecture: "17"
    timestamps: ["13:14", "13:38", "14:03"]
---
# Delegated Application State

A Level 3 pattern in which UI events have no local handler. When the agent places a button, it pairs it with a server-side action, typically a tool call. On a click, the client reports back and the agent decides how state changes, whether by a local UI update or a full navigation.

## Key Points from Sources

- **config-2026 Lecture 17**

## Related Concepts

- [[Function Calling]] (uses) — generated buttons are bound to tool calls
- [[AI-Take-the-Wheel UI]] (component of) — the second defining dial of Level 3
