---
aliases: ["durable execution model", "durability"]
tags: [durable-execution, reliability, distributed-systems, fault-tolerance]
type: concept
first_seen: agentic-ai-summit-2026/109
sources:
  - course: agentic-ai-summit-2026
    lecture: "109"
    timestamps: ["01:57", "02:56"]
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["04:48", "19:08"]
---
# Durable Execution

Recording the full history of steps a process has performed so that when a step fails, execution pauses at that exact point, waits — seconds, minutes, or years — for the failure to resolve, then resumes as though nothing broke. Waiting costs no resources because the history is already persisted.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 109**
- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Crash-Proof Application]] (enables) — durable execution is the mechanism that makes applications crash-proof
- [[Cross-Cutting Systems Concerns]] (contrasts with) — it exists specifically to pull those concerns out of business logic
- [[Temporal Workflow]] (component of) — the workflow's recorded event history is what makes resumption possible
