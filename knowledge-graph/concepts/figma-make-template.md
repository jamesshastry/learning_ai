---
aliases: ["Make template"]
tags: [figma-make, templates, design-systems]
type: concept
first_seen: config-2026/07
sources:
  - course: config-2026
    lecture: "07"
    timestamps: ["04:31", "21:08", "28:06"]
  - course: config-2026
    lecture: "09"
    timestamps: ["06:54", "07:10"]
---
# Figma Make Template

A Figma Make starting point that packages the iterated, pixel-exact components together with strict guidelines on how the agent should use them. In Meta's pilot it reached 87% high-accuracy output, above the 80% bar. Manual template curation did not scale, which led to the MCP approach.

## Key Points from Sources

- **config-2026 Lecture 07**
- **config-2026 Lecture 09**

## Related Concepts

- [[Figma Make Kit]] (uses) — templates can attach a kit but don't have to
- [[Template Onboarding Overlay]] (component of) — overlay is part of a well-built template
- [[Prompt Presets]] (component of) — presets panel lives in the template's app folder
- [[Design System MCP Server]] (contrasts with) — MCP gave one-shot aligned output without needing a template
- [[Pixel-Exact Component Rebuild]] (composes) — built from the rebuilt components plus usage rules
