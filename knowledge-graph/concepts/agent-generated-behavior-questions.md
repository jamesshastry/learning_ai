---
aliases: ["generate behavior questions skill"]
tags: [design-review, agent-skills, requirements]
type: concept
first_seen: config-2026/13
sources:
  - course: config-2026
    lecture: "13"
    timestamps: ["12:25", "12:50", "13:16"]
---
# Agent-Generated Behavior Questions

A review skill that reads a Jira ticket and its linked Figma frames and finds consistency problems, scope ambiguities against the codebase and under-specified behavior. It posts its questions as Figma comments for the designer to resolve before implementation.

## Key Points from Sources

- **config-2026 Lecture 13**

## Related Concepts

- [[Under-Specification of Requirements]] (related to) — surfaces gaps such as a field present on one page but not another
- [[Context Placement for Agentic Workflows]] (uses) — answers are stored in Figma for later agents to read
