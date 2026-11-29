---
aliases: ["tool separability", "tool overload"]
tags: [tool-design, agent-architecture, evaluation]
type: concept
first_seen: agentic-ai-summit-2026/134
sources:
  - course: agentic-ai-summit-2026
    lecture: "134"
    timestamps: ["06:31"]
---
# Tool Orthogonality

The property that an agent can unambiguously decide which of two available tools to call. Violated by superset tool catalogues; the "full" set that added pre-composed tools on top of "minimal" was slower and marginally worse in quality.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 134**

## Related Concepts

- [[Setup Tools]] (contrasts with) — both address the same failure — too many indistinguishable choices per step
