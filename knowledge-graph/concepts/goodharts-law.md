---
aliases: ["metric gaming"]
tags: [evaluation, benchmarks, principles, reward-hacking, evals, measurement]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:39:52", "01:40:16"]
  - course: cs329z
    lecture: "13"
    timestamps: ["29:41", "30:42"]
  - course: agentic-ai-summit-2026
    lecture: "35"
    timestamps: ["16:16"]
---
# Goodhart's Law

"When a measure becomes a target, it ceases to be a good measure." People (and models) optimize the proxy instead of the end task, e.g., lines of code as a productivity metric. It explains why benchmarks are not the whole story.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs329z Lecture 13**
- **agentic-ai-summit-2026 Lecture 35**

## Related Concepts

- [[Benchmark Overfitting]] (related to) — Benchmaxxing is Goodhart's law applied to leaderboards
- [[Benchmark Reward Hacking]] (related to) — Gaming the grader instead of doing the task
