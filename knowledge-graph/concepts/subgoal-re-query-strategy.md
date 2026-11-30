---
aliases: ["when to switch subgoals", "replanning interval"]
tags: [hierarchy, design-choice]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["38:43", "40:15", "44:21"]
---
# Subgoal Re-Query Strategy

The choice of when the high-level policy picks a new goal. Option 1 waits until the low level reports the goal is complete, which is efficient but needs reliable completion detection and can leave the agent stuck forever. Option 2 re-queries every $n$ steps, which is simple and less fatal when wrong, but trades compute against delay. Most deployed systems use a fixed interval.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[Success Classifier Reward]] (related to) — Completion detection acts like a success classifier
- [[hierarchical_reinforcement_learning]] (component of) — A key design decision in the hierarchy
