---
aliases: ["design-code parity check"]
tags: [verification, design-to-code, qa]
type: concept
first_seen: config-2026/11
sources:
  - course: config-2026
    lecture: "11"
    timestamps: ["16:22", "16:40"]
---
# Design-to-Code Visual Verification

A closing skill that uses Playwright to open the component in Storybook and screenshot it, does the same in Figma through the MCP, and compares both the visual rendering and the code against the original design to flag mismatches. It replaces a designer eyeballing a build after handoff.

## Key Points from Sources

- **config-2026 Lecture 11**

## Related Concepts

- [[Model Context Protocol]] (uses) — the Figma side of the comparison comes through MCP
- [[Connected Product Development Lifecycle]] (part of) — the final review step
