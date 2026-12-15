---
aliases: ["grounded search", "language agent tree search", "LATS"]
tags: [search, agents, computer-use, planning, tree-search, test-time-compute]
type: concept
first_seen: cmu-agents-f26/21
sources:
  - course: cmu-agents-f26
    lecture: "21"
    timestamps: ["28:57", "31:17", "35:02"]
  - course: cs329a
    lecture: "05"
    timestamps: ["00:33", "07:57", "19:05"]
---
# Environment-Grounded Search

A test-time framework (ICML 2024) that unifies reasoning, acting, and planning by running Monte Carlo Tree Search over LLM agent trajectories. It has six stages: selection, expansion, evaluation, simulation, backpropagation, and reflection. States are scored by the outcomes of executed actions rather than reasoning traces, using an LLM-judge score plus a self-consistency score.

## Key Points from Sources

- **cmu-agents-f26 Lecture 21**
- **cs329a Lecture 05**

## Related Concepts

- [[World Model]] (related to) — A world model can predict environment feedback when real actions are slow or hard to undo.
- [[Monte Carlo Tree Search]] (uses) — Adapts MCTS to LLM agents
- [[Trajectory Reflection]] (uses) — Adds a reflection stage after backpropagation
- [[ReAct]] (related to) — Extends the act-and-observe loop with memory, reflection, and planning
- [[Test-Time Compute]] (enables) — More sampled trajectories give higher accuracy
