---
aliases: ["model optimization loop", "three-layer optimization"]
tags: [kernel-optimization, aws-trainium, agent-loops, performance-tuning]
type: concept
first_seen: agentic-ai-summit-2026/142
sources:
  - course: agentic-ai-summit-2026
    lecture: "142"
    timestamps: ["00:55"]
---
# Nested Model Optimization Loop

The layered workflow of optimizing a model on custom accelerators: bring up a functional model, tune model- and harness-level knobs (parallelism, sequence length, batch size) and profile, then drop into kernel development and profiling, then validate with end-to-end model evaluation — a multi-layer multi-variable problem well suited to agentic looping.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 142**

## Related Concepts

- [[Planner-Executor Loop]] (enables) — the kernel layer of the nested workflow is implemented as a planner/executor loop
