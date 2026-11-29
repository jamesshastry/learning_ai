---
aliases: ["code as a meta-tool", "CodeAct", "Code as Action"]
tags: [agents, tools, programming, architecture, software-engineering]
type: concept
first_seen: cmu-agents-f26/02
sources:
  - course: cmu-agents-f26
    lecture: "02"
    timestamps: ["10:20", "15:01"]
  - course: llm-agents-f24
    lecture: "06"
    timestamps: ["37:00", "39:00"]
---
# Programmatic Tool Calling

An action representation paradigm where agent actions are expressed as executable Python code rather than JSON tool calls, enabling composability through loops, conditionals, variable reuse, and access to the full Python ecosystem.

## Key Points from Sources

- **cmu-agents-f26 Lecture 02**
- **llm-agents-f24 Lecture 06**

## Related Concepts

- [[Agent Sandbox]] (prerequisite for) — Broad code execution requires strong isolation and resource controls.
- [[OpenHands]] (used in) — CodeAct is the action representation used in OpenHands.
- [[Function Calling]] (alternative to) — CodeAct replaces JSON-based tool calls with executable Python code.
