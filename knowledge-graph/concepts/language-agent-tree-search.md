---
aliases: ["LATS"]
tags: [planning, tree-search, agents, test-time-compute]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["00:33", "07:57", "19:05"]
---
# Language Agent Tree Search

A test-time framework (ICML 2024) that unifies reasoning, acting, and planning by running Monte Carlo Tree Search over LLM agent trajectories. It has six stages: selection, expansion, evaluation, simulation, backpropagation, and reflection. States are scored by the outcomes of executed actions rather than reasoning traces, using an LLM-judge score plus a self-consistency score.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[Monte Carlo Tree Search]] (uses) — Adapts MCTS to LLM agents
- [[Trajectory Reflection]] (uses) — Adds a reflection stage after backpropagation
- [[ReAct]] (related to) — Extends the act-and-observe loop with memory, reflection, and planning
- [[Test-Time Compute]] (enables) — More sampled trajectories give higher accuracy
