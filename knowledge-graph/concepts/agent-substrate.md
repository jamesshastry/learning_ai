---
aliases: ["Google Agent Substrate"]
tags: [agent-infrastructure, kubernetes, open-source, cloud-infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/75
sources:
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["06:19", "08:06"]
---
# Agent Substrate

An open-source project started by Google in 2026 that layers on top of Kubernetes to run agentic workloads efficiently, multiplexing many suspended agents onto a smaller pool of pre-warmed workers. Comprises an API server and storage layer, a controller that syncs with Kubernetes, worker pools, per-node aglets, and the agnet proxy. Pre-production grade at the time of the talk.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Suspend and Resume Multiplexing]] (enabled by) — the whole design hinges on pausing agents between turns to free workers
- [[Golden Snapshot]] (component of) — templates are pre-booted and snapshotted so actors can resume in milliseconds
- [[Idle Timeout Hold]] (contrasts with) — built explicitly to replace multi-minute idle holds with sub-second wake-ups
