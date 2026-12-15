---
aliases: ["sleep-time compute"]
tags: [memory, user-modeling, agent-memory, memory-maintenance, test-time-compute]
type: concept
first_seen: cmu-agents-f26/19
sources:
  - course: cmu-agents-f26
    lecture: "19"
    timestamps: ["22:29", "27:09"]
  - course: cs329z
    lecture: "07"
    timestamps: ["58:26", "1:01:41", "1:03:49"]
---
# Sleep-Time Memory Update

Using idle time between sessions to reason offline over the stored context and anticipate likely questions, so that answers are cheap at query time. It beats pass@k sampling on AIME at equal test-time tokens, but the offline cost is not counted and the likely questions are unknown. It also raises the safety question of what an agent does when unobserved.

## Key Points from Sources

- **cmu-agents-f26 Lecture 19**
- **cs329z Lecture 07**

## Related Concepts

- [[Theory of Mind Agent]] (enables) — A current profile lets the agent clarify later underspecified requests.
- [[Memory Consolidation]] (enables) — rewrites memories into easier-to-use form
