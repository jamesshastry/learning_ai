---
aliases: ["hierarchical policy", "hierarchical control", "multi-level policy"]
tags: [hierarchical-rl, task-decomposition, temporal-abstraction]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# hierarchical_decision_making

A framework that decomposes robot behavior across levels of abstraction. A high-level policy selects *what* to do next (a subgoal, skill, symbol, or latent code), while a low-level policy decides *how* to execute it. The two levels operate at different timescales: the high level switches every K steps or when a termination condition fires; the low level acts at every primitive timestep.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[temporal_abstraction]] (related to)
- [[options_framework]] (related to)
- [[hierarchical_reinforcement_learning]] (related to)
- [[skill_modularity]] (related to)
