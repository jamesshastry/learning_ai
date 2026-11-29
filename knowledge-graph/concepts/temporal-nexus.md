---
aliases: ["Nexus"]
tags: [multi-agent, service-boundaries, temporal]
type: concept
first_seen: agentic-ai-summit-2026/110
sources:
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["34:06", "40:47", "44:03"]
---
# Temporal Nexus

A stable API/contract boundary between workflows: a team exposes a service name and specific endpoints, and callers may only use those. It lets agents be segregated by team domain, region, security concern, or deploy cadence, and the implementation behind the contract can change without callers changing code.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Child Workflow]] (contrasts with) — both invoke a sub-agent, but Nexus adds a versioned contract and access control
