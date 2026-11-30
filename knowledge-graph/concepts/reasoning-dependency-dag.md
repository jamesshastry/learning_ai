---
aliases: []
tags: [reasoning, data-generation]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["29:20", "29:44"]
---
# Reasoning Dependency DAG

A directed acyclic graph over the annotated steps of a reasoning trace showing which steps depend on which. SPRINT builds it with GPT-4o (steps 2 and 4 both depend on step 1 but not on each other) and then packs independent steps into parallel stages for the fine-tuning data.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[SPRINT]] (component of) — Used to build the training data
- [[Parallel Reasoning]] (enables) — Identifies which steps can run together
