---
aliases: ["accurate but wrong"]
tags: [evals, failure-modes, healthcare-ai, alignment]
type: concept
first_seen: config-2026/14
sources:
  - course: config-2026
    lecture: "14"
    timestamps: ["03:57", "04:19"]
---
# Accurate-but-Wrong Gap

A system can do exactly what it was specified to do and pass all its test cases while still failing the people it serves, because its definition of good never matched the domain expert's. The talk's example is a stroke-rehab app that praised a patient's progress while he was overcompensating with his shoulder, which only a watching therapist caught.

## Key Points from Sources

- **config-2026 Lecture 14**

## Related Concepts

- [[Evolving Definition of Good]] (related to) — the gap opens when the team's definition of good diverges from the expert's
- [[Goodhart's Law]] (related to) — passing the measured tests is not the same as achieving the goal
- [[UX Evals]] (related to) — observing use in real context is what surfaced the gap
