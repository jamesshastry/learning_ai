---
aliases: ["file-based instructions"]
tags: [context-engineering, coding-agents]
type: concept
first_seen: config-2026/16
sources:
  - course: config-2026
    lecture: "16"
    timestamps: ["08:16", "11:37"]
---
# File-Scoped Instructions

Instruction files that are included based on which files the agent is working on rather than on the workflow. They describe how the agent should work in specific areas of a codebase; in the talk, one defines the structure and update rules for each prototype's design.md.

## Key Points from Sources

- **config-2026 Lecture 16**

## Related Concepts

- [[Progressive Disclosure]] (uses) — loaded only when a file pattern matches
- [[Agent Skill]] (contrasts with) — triggered by file pattern rather than by workflow
