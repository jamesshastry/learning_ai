---
aliases: ["BRD agent"]
tags: [requirements, agents, human-oversight]
type: concept
first_seen: config-2026/18
sources:
  - course: config-2026
    lecture: "18"
    timestamps: ["07:17", "08:14", "08:37", "09:27", "16:38"]
---
# Business Requirements Document Agent

An agent that drafts the business requirements document. It interviews the product owner with structured questions (target users, what is out of scope) or ingests a draft, translates plain-English requirements into specific Core UI components, flags unmatched needs as concept slots, and hands off to prototyping only after explicit PO approval.

## Key Points from Sources

- **config-2026 Lecture 18**

## Related Concepts

- [[Concept Slot]] (uses) — marks gaps instead of inventing components
- [[Front-Loaded Specification]] (example of) — strategy and scope locked in before design and build
- [[Under-Specification of Requirements]] (contrasts with) — the structured interview targets missing scope and users
