---
aliases: []
tags: [agent-memory, memory-maintenance, test-time-compute]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["58:26", "1:01:41", "1:03:49"]
---
# Sleep-Time Compute

Using idle time between sessions to reason offline over the stored context and anticipate likely questions, so that answers are cheap at query time. It beats pass@k sampling on AIME at equal test-time tokens, but the offline cost is not counted and the likely questions are unknown. It also raises the safety question of what an agent does when unobserved.

## Key Points from Sources

- **cs329z Lecture 07**

## Related Concepts

- [[Memory Consolidation]] (enables) — rewrites memories into easier-to-use form
