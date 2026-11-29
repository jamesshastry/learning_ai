---
aliases: ["Omnigent policies", "whole-session policies"]
tags: [governance, security, enterprise]
type: concept
first_seen: agentic-ai-summit-2026/138
sources:
  - course: agentic-ai-summit-2026
    lecture: "138"
    timestamps: ["08:29", "23:47", "33:55"]
---
# Session-Aware Policies

Python-defined rules evaluated against the entire session — data received plus action requested — rather than judging one command in isolation. Enforcement is allow, deny, or ask for human approval, applied as a tool hook before the harness runs, and configurable per session or server-wide.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 138**

## Related Concepts

- [[Budget Policy]] (instance of) — budgets reuse the same policy machinery for cost rather than security
