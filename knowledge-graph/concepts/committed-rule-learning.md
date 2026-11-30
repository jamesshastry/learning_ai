---
aliases: []
tags: [rule-encoding, version-control, continual-improvement]
type: concept
first_seen: config-2026/18
sources:
  - course: config-2026
    lecture: "18"
    timestamps: ["05:59", "06:03", "11:12", "18:51"]
---
# Committed Rule Learning

The "solidify" step of the loop. Every correction triggers a git commit that adds a permanent rule to the rules engine, so the agent applies it on every later run and the process becomes more reliable with use. Described as building an immune system so the same bug is not fixed every sprint.

## Key Points from Sources

- **config-2026 Lecture 18**

## Related Concepts

- [[Metacognitive Design Loop]] (part of) — step six of the loop
- [[Shared QA Mind]] (enables) — committed rules accumulate into shared team memory
- [[Harness-Level Continual Learning]] (related to) — improvement through persisted rules and context, not weight updates
