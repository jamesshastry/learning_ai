---
aliases: []
tags: [harness, case-study, coding-agents]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["01:12:07", "01:12:39", "01:14:31"]
---
# Pi Agent Harness

A minimalist production agent harness that people extend rather than reconfigure. It enables only read, bash, edit and write by default, runs a ReAct-style loop over JSON tool calls, stores context as a branchable tree, uses skill files and standard cutoff-based compaction, and has no sub-agents, plan mode, to-do lists, background bash or permission checks.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[ReAct]] (uses) — Agent loop
- [[Persistent Event Log]] (uses) — Event log converted to LLM input
- [[Context Compaction]] (uses) — Keeps entries after a cutoff verbatim and summarizes earlier ones
