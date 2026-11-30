---
aliases: ["WebRL curriculum"]
tags: [curriculum, web-agents, reinforcement-learning]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["34:16", "39:52", "46:33"]
---
# Self-Evolving Curriculum

Periodically rechecking previously unsolvable tasks as the policy improves and adding the newly solvable ones, or generating new tasks from failed attempts (WebRL). It took Llama-3.1-8B from 4.8% to 42.4% on WebArena-Lite. Task generators must not leak test tasks.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Learnable Task Screening]] (uses) — Repeats the screen on each refreshed pool
- [[Reward Hacking]] (related to) — Student raised that task generators can copy test tasks
