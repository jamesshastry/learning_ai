---
aliases: ["design system schema compilation"]
tags: [design-systems, single-source-of-truth, compilation]
type: concept
first_seen: config-2026/01
sources:
  - course: config-2026
    lecture: "01"
    timestamps: ["16:06", "16:46", "17:15"]
---
# Deterministic Design System Compilation

An exploratory Figma approach in which a strongly typed, form-agnostic schema (DTCG tokens, hyper-token structures, and component recipes) acts as the single source of truth. It compiles deterministically into Figma variables, styles, components, and icons, into Code Connect, CSS, Svelte components, and Storybook stories, and into rules and skills.

## Key Points from Sources

- **config-2026 Lecture 01**

## Related Concepts

- [[Code Connect]] (enables) — Code Connect is generated and published in the same compile pass
- [[Agent Skill]] (enables) — skills and rules are among the compiled outputs
