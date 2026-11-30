---
aliases: ["composing plugins with shaders"]
tags: [figma, shaders, composition, plugins]
type: concept
first_seen: config-2026/08
sources:
  - course: config-2026
    lecture: "08"
    timestamps: ["26:07", "27:09", "27:48"]
---
# Generative Plugin Composition

Generative plugins can consume other Figma primitives already in the file. The nail studio finds the shader fills present in the file (shape, scatter) and applies them to generated nails. A shader effect with curvature, gloss, intensity and an on-canvas light handle sits on top, making plugins, shader fills and shader effects building blocks for one another.

## Key Points from Sources

- **config-2026 Lecture 08**

## Related Concepts

- [[Generative Plugins]] (uses) — plugins as the orchestration layer over shader fills and effects
