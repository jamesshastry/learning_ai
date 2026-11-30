---
aliases: ["agent follow-up questions", "clarify-before-build"]
tags: [agent-ux, prompting, ai-workflow]
type: concept
first_seen: config-2026/08
sources:
  - course: config-2026
    lecture: "08"
    timestamps: ["08:44", "08:59", "09:22"]
---
# Agent Clarifying Questions

The design agent first identifies what type of plugin is requested. If the request is ambiguous, it asks follow-up questions about controls or UI components (for example "location, temperature, or both?") before generating. The aim is alignment on the very first try, followed by a run CTA in the chat.

## Key Points from Sources

- **config-2026 Lecture 08**

## Related Concepts

- [[Generative Plugins]] (part of) — a step in the plugin-creation flow
- [[Clarify-Diagnose-Confirm Loop]] (related to) — another agent pattern that resolves missing information before acting
