---
aliases: ["rubric", "unit test", "auto-grader"]
tags: [verifiers, rubrics, reward-hacking, evals]
type: concept
first_seen: own-your-intelligence-2026/03
sources:
  - course: own-your-intelligence-2026
    lecture: "03"
    timestamps: ["05:38", "07:56"]
---
# Verifier

The scoring mechanism attached to a task — a rubric or a unit test — that determines whether a model trajectory succeeded. Must capture the whole solution space (the several good paths, the dozens of possible mistakes) and resist reward hacking across roughly 100 rolled-out trajectories.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 03**

## Related Concepts

- [[Agent Trajectory Analysis]] (validated by) — how verifier accuracy is actually checked
- [[Experts Measure the Frontier]] (depends on) — authorship requires someone who can judge frontier work
