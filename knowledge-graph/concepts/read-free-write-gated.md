---
aliases: ["reads are free writes are gated", "human in the loop approvals"]
tags: [human-in-the-loop, governance, agent-safety]
type: concept
first_seen: agentic-ai-summit-2026/130
sources:
  - course: agentic-ai-summit-2026
    lecture: "130"
    timestamps: ["22:10", "33:55", "41:42"]
---
# Read-Free / Write-Gated

The operating rule for agents on production infrastructure: reads are unlimited — scanning, prioritizing, drafting runbooks, opening change tickets — while any write requires a human to click approve, preserving governance and accountability.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 130**

## Related Concepts

- [[Audit Trail as Product]] (enables) — gated writes with logged-in approvers produce attributable audit records
