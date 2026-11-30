---
aliases: ["design drift"]
tags: [design-systems, quality, accessibility]
type: concept
first_seen: config-2026/11
sources:
  - course: config-2026
    lecture: "11"
    timestamps: ["11:36", "11:51", "12:07"]
---
# Design System Drift

The gradual divergence of a design from its system through detached colors, hard-coded hex values, detached dimensions and off-system icons. Rocket checks for it with Figma's Check Designs feature before handoff, which also caught a text fill failing accessibility contrast, and treats it as especially important once AI is generating work.

## Key Points from Sources

- **config-2026 Lecture 11**

## Related Concepts

- [[Semantic Design Tokens]] (contrasts with) — drift is the loss of token bindings
- [[Agent-Generated Design Annotations]] (prerequisite for) — drift is cleaned up before the annotation pass
