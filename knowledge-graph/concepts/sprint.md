---
aliases: []
tags: [parallel-reasoning, post-training, efficiency]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["23:27", "26:09", "36:30", "38:22"]
---
# SPRINT

A NeurIPS 2025 post-training method that teaches a reasoning model to emit independent plans together and have their executions run in parallel, then merge results into context and plan again. It was trained with SFT on about 6K reformatted R1 math traces. It cut sequential tokens roughly 40% on math, gained about 3.5 points over R1-distill 7B, and generalized to countdown and GPQA Diamond.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[Parallel Reasoning]] (example of) — A concrete trained implementation
- [[Planner-Executor Architecture]] (uses) — Planner emits plans, executors run in parallel
- [[Reasoning Dependency DAG]] (uses) — The DAG determines which steps pack together
