---
aliases: ["agent-built plugins", "generative plugin"]
tags: [figma, plugins, ai-workflow, end-user-programming]
type: concept
first_seen: config-2026/08
sources:
  - course: config-2026
    lecture: "08"
    timestamps: ["01:55", "05:48", "06:17"]
---
# Generative Plugins

Figma plugins that the design agent builds from a natural-language description in chat, with no code, editor or framework required. They use the standard Plugin API, create artifacts in Figma and run like any plugin "because they are plugins". The name was chosen to keep the mental model simple and build on the existing ecosystem.

## Key Points from Sources

- **config-2026 Lecture 08**

## Related Concepts

- [[Figma Plugin API]] (uses) — generative plugins are ordinary plugins built on the same API
- [[Malleable Software]] (example of) — users reshape their design tool by describing the extension they want
- [[Vibe Coding]] (contrasts with) — positioned as in-canvas, no-code tool building rather than coding outside Figma
- [[PropsKit]] (uses) — the agent composes plugin UIs from PropsKit by default
