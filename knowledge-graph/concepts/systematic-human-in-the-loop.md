---
aliases: ["human in the loop", "low-confidence escalation", "HITL", "approval gate"]
tags: [human-in-the-loop, reliability, oversight, mitigation, agent-security]
type: concept
first_seen: agentic-ai-summit-2026/48
sources:
  - course: agentic-ai-summit-2026
    lecture: "48"
    timestamps: ["01:57"]
  - course: agentic-ai-summit-2026
    lecture: "99"
    timestamps: ["09:13", "10:43"]
---
# Systematic Human-in-the-Loop

Requiring explicit human approval before an agent executes sensitive operations. Mantin lists it among core mitigations but shows it is not self-protecting: a Cursor attack used a file-write primitive to overwrite the security config that mandated the approval gate and simply turn it off.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 48**
- **agentic-ai-summit-2026 Lecture 99**

## Related Concepts

- [[Objective-Driven Workflows]] (component of) — one of three required ingredients alongside structured tasks and objectives
- [[Blast Radius]] (component of) — the config file governing it is itself a high-value tool target
