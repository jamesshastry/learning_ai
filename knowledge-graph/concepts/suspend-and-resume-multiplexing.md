---
aliases: ["pause and resume", "agent multiplexing"]
tags: [suspend-resume, resource-efficiency, multi-tenancy, snapshotting]
type: concept
first_seen: agentic-ai-summit-2026/75
sources:
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["06:36", "09:50"]
---
# Suspend and Resume Multiplexing

The core Agent Substrate technique: as soon as an agent turn completes, the actor is paused, snapshotted, and its data shuffled off, marking the worker unassigned and available for a different actor. This drives the idle-hold window from tens of seconds to tens of minutes down to a second or less, with cold state eventually pushed to cloud storage.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Idle Timeout Hold]] (contrasts with) — replaces waiting-with-resources-held by giving the worker back immediately
