---
aliases: ["Make Kit", "MakeKit"]
tags: [figma-make, design-systems, ai-workflow]
type: concept
first_seen: config-2026/07
sources:
  - course: config-2026
    lecture: "07"
    timestamps: ["04:10", "12:12", "20:32"]
---
# Figma Make Kit

A code representation of a team's components packaged together with usage guidelines, so Figma Make can generate code-backed designs that stay on system. Kits usually install the design system as NPM packages, though they can also start from Figma library styles and variables. They are published, versioned and governed.

## Key Points from Sources

- **config-2026 Lecture 07**

## Related Concepts

- [[Design System NPM Package]] (uses) — kit dependencies are listed in package.json and installed on use
- [[Machine-Readable Design Guidelines]] (composes) — the guidelines folder is the other half of a kit
- [[Kit Update Propagation]] (enables) — published kit changes flow to consuming files
