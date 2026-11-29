---
aliases: ["kill switch", "execution envelope"]
tags: [kill-switch, human-in-the-loop, risk-tiering]
type: concept
first_seen: agentic-ai-summit-2026/96
sources:
  - course: agentic-ai-summit-2026
    lecture: "96"
    timestamps: ["13:59", "14:27", "15:00"]
---
# Containment Path

The enforcement endpoint of the system: before an execution commit, an agent's function and decision proposal must clear an envelope of authority, policy, risk, and evidence, with risk tiers routing low-risk actions to auto-execution and high-risk actions to human approval. Breaches trigger a defined kill switch offering quarantine, rollback, secondary authorization, or stop.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 96**

## Related Concepts

- [[Control Path Governance]] (instance of) — It is the concrete enforcement action taken on the control path.
