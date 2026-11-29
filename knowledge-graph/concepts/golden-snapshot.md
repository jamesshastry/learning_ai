---
aliases: ["golden image snapshot"]
tags: [snapshotting, cold-start, agent-infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/75
sources:
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["08:38", "09:42"]
---
# Golden Snapshot

A snapshot the Agent Substrate controller takes after spinning up an actor template, stored for later reuse. New actors wake from the golden snapshot rather than cold-booting, which is how Agent Substrate targets a couple hundred milliseconds to first response.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Actor Template]] (component of) — the snapshot is produced from a booted actor template
