---
aliases: ["metacognitive loop"]
tags: [ai-workflow, design-systems, self-correction, agentic-workflow]
type: concept
first_seen: config-2026/18
sources:
  - course: config-2026
    lecture: "18"
    timestamps: ["05:22", "05:32", "06:03", "14:50"]
---
# Metacognitive Design Loop

Epsilon's six-step AI design pipeline: ingest, plan, build, check the output against the Core UI design system, loop automatically until every rule passes, then solidify each correction as a new rule via a git commit. Standard AI generation stops at step three. The added steps let the process audit itself and improve with each use.

## Key Points from Sources

- **config-2026 Lecture 18**

## Related Concepts

- [[Metacognition]] (uses) — the loop operationalizes "thinking about thinking" for a design agent
- [[Committed Rule Learning]] (composes) — step six, where corrections become permanent rules
- [[Design System MCP Server]] (uses) — the check step runs against live tokens and rules served by the MCP
- [[Agentic Workflow]] (example of) — a governed, self-checking agentic design-to-code workflow
- [[Self-Critique and Revision]] (related to) — same generate-critique-revise pattern, applied to UI against explicit rules
