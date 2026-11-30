---
aliases: ["on-demand skill loading"]
tags: [agents, memory, optimization, agent-skills, context, efficiency, context-engineering, token-efficiency]
type: concept
first_seen: cmu-agents-f26/04
sources:
  - course: cmu-agents-f26
    lecture: "04"
    timestamps: ["20:00", "25:02"]
  - course: config-2026
    lecture: "01"
    timestamps: ["22:14", "22:20"]
  - course: config-2026
    lecture: "16"
    timestamps: ["08:34"]
---
# Progressive Disclosure

The agent knows skills and instructions exist and when to load them, but reads the full file only when a request or file matches its pattern. This keeps the context lean, although every loaded file still costs tokens.

## Key Points from Sources

- **cmu-agents-f26 Lecture 04**
- **config-2026 Lecture 01**
- **config-2026 Lecture 16**

## Related Concepts

- [[Agent Skill]] (enables) — It allows large skill libraries without placing every instruction in context.
- [[Agent Skill]] (part of) — references are a structural part of a skill
- [[Context Engineering]] (part of) — a strategy for managing what enters the context window
