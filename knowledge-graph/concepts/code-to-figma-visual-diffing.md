---
aliases: ["React to Figma skill"]
tags: [design-to-code, visual-diff, figma-mcp]
type: concept
first_seen: config-2026/13
sources:
  - course: config-2026
    lecture: "13"
    timestamps: ["10:00", "10:22", "11:36", "11:56"]
---
# Code-to-Figma Visual Diffing

A skill that rebuilds coded components in Figma through the Figma MCP use_figma tool, working from primitives and icons up to composite components and pages. It visually diffs each rebuild against Storybook or the app rendered in Playwright and tells the agent to fix mismatches.

## Key Points from Sources

- **config-2026 Lecture 13**

## Related Concepts

- [[Model Context Protocol]] (uses) — use_figma takes plugin-style JavaScript
- [[Agent Skill]] (example of) — extends Figma's own MCP skills with a verification loop
