---
aliases: ["Temporal", "workflow"]
tags: [orchestration, reliability, durable-execution, temporal, observability]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["01:03:18", "01:03:29", "01:03:50", "01:05:23"]
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["05:04", "16:43"]
---
# Temporal Workflow

Temporal's model splits code into activities (functional units that can fail) and workflows that link them, executed by separate workers. A server holds activity and workflow queues and persists execution history and state, giving automatic retries and a debuggable timeline of each run.

## Key Points from Sources

- **cs329z Lecture 05**
- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Durable Execution]] (enables) — Persisted history lets runs survive failures
- [[Agent Observability]] (related to) — Web UI shows event history and timestamps
- [[Temporal Activity]] (contrasts with) — deterministic logic stays in the workflow, non-deterministic work moves to activities
