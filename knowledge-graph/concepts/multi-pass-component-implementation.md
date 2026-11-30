---
aliases: ["staged component implementation"]
tags: [agents, design-to-code, prompting]
type: concept
first_seen: config-2026/11
sources:
  - course: config-2026
    lecture: "11"
    timestamps: ["14:32", "15:01", "15:46", "16:02"]
---
# Multi-Pass Component Implementation

A skill that stops the coding agent from doing everything with the MCP output at once. It drafts the component first, then revisits it against the annotations, then does a final pass replacing generic classes and utilities with design-system ones. In the demo a single chat message produced a Storybook component using Nova buttons, icons, utilities and the annotated heading level.

## Key Points from Sources

- **config-2026 Lecture 11**

## Related Concepts

- [[Task Decomposition]] (example of) — one large generation split into ordered, narrower passes
- [[AI Coding Agents]] (uses) — run as a VS Code agent chat
