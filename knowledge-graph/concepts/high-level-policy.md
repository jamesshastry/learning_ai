---
aliases: ["pi HL", "manager policy"]
tags: [hierarchy, planning]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["05:25", "26:22", "37:17"]
---
# High-Level Policy

The policy that observes the state (and optionally a task descriptor) and outputs a subgoal for the low-level policy, at a coarser timescale. It is trained on the original long-horizon objective, ideally against the real learned low-level policy. LLMs often work well as high-level planners.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[Subgoal]] (uses) — Its actions are subgoals
- [[Low-Level Policy]] (contrasts with) — Trained on the long task rather than on subgoals
