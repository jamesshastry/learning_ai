---
aliases: ["skills", "skill package", "procedural memory"]
tags: [agents, coding-agents, memory, tools]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:36:54", "01:37:04", "01:37:27"]
  - course: cmu-agents-f26
    lecture: "04"
    timestamps: ["15:01", "45:13"]
---
# Agent Skill

A folder containing a recipe for a workflow you repeat: a prompt plus any scripts or tool calls it needs, so you don't have to describe the task again each time. The efficient way to create one is to do the workflow end to end once and ask the coding agent to turn it into a skill. It sits alongside AGENTS.md, a standard rules file loaded at every session.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 04**

## Related Concepts

- [[Agentic Harness]] (part of) — Skills are a harness-level way to package workflows
- [[Progressive Disclosure]] (related to) — Skill packages are commonly indexed compactly and loaded on demand.
