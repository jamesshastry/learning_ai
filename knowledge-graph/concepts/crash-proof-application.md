---
aliases: ["crash proof execution"]
tags: [reliability, fault-tolerance, state-management]
type: concept
first_seen: agentic-ai-summit-2026/109
sources:
  - course: agentic-ai-summit-2026
    lecture: "109"
    timestamps: ["02:35", "02:56"]
---
# Crash-Proof Application

An application that recovers its full state after a failure. There are only two recovery mechanisms — save the state or recompute it — and Temporal lets the developer choose per code path with simple annotations.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 109**

## Related Concepts

- [[Durable Execution]] (enabled by) — crash-proofness follows from the durable execution runtime
