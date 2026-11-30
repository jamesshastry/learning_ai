---
aliases: ["skill state coverage", "skill chaining mismatch"]
tags: [hierarchy, supervision, failure-mode]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["31:07", "34:53", "36:46"]
---
# Skill Overlap and Gaps

When skills are trained separately, the state distribution one skill ends in must overlap with where the next skill starts, ideally with a buffer. Otherwise there are gaps and the long-horizon system is brittle. The low level only needs to work on state-goal pairs the high level commands, which is why at least one level should be adapted to the other.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[Low-Level Policy]] (related to) — Its coverage must match what the high level commands
- [[High-Level Policy]] (related to) — Can walk the low level through covered states
