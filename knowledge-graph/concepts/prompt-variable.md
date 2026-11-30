---
aliases: ["prompt variables"]
tags: [prompting, figma-weave, parameterization]
type: concept
first_seen: config-2026/21
sources:
  - course: config-2026
    lecture: "21"
    timestamps: ["09:27", "09:52", "26:46"]
---
# Prompt Variable

Typing @ inside a prompt node turns a phrase into a variable with its own input handle. The rest of the prompt stays fixed and only that slot changes, which makes prompts easy to vary and lets other nodes (an iterator or a location input) fill the slot.

## Key Points from Sources

- **config-2026 Lecture 21**

## Related Concepts

- [[Text Iterator Node]] (composes) — an iterator feeding a variable produces parallel variations
- [[Prompt Engineering]] (part of) — templated prompts with explicit fixed and variable parts
