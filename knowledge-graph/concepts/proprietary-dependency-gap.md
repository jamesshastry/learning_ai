---
aliases: ["proprietary dependencies"]
tags: [root-causes, context, enterprise-ai]
type: concept
first_seen: config-2026/09
sources:
  - course: config-2026
    lecture: "09"
    timestamps: ["04:42"]
---
# Proprietary Dependency Gap

The gap between a model trained on the open web and products built on internal code libraries it has never seen. The agent "doesn't know what it doesn't know," so it can't produce components that use those libraries correctly unless the context is supplied explicitly.

## Key Points from Sources

- **config-2026 Lecture 09**

## Related Concepts

- [[Design System MCP Server]] (related to) — supplying internal context closes the gap
- [[Out-of-Distribution Generalization]] (related to) — internal libraries are out of distribution for web-trained models
