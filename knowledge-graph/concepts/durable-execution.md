---
aliases: ["durable workflow", "durable execution model", "durability"]
tags: [reliability, orchestration, infrastructure, durable-execution, distributed-systems, fault-tolerance]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["01:02:51", "01:03:01", "01:07:35"]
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

- **cs329z Lecture 05**
- **agentic-ai-summit-2026 Lecture 109**
- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Temporal Workflow]] (uses) — Demonstrated with Temporal, including three retries of a flaky emoji step
- [[AI Task Time Horizon]] (related to) — Longer horizons raise the need for reliability
- [[Crash-Proof Application]] (enables) — durable execution is the mechanism that makes applications crash-proof
- [[Cross-Cutting Systems Concerns]] (contrasts with) — it exists specifically to pull those concerns out of business logic
- [[Temporal Workflow]] (component of) — the workflow's recorded event history is what makes resumption possible
