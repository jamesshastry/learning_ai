---
aliases: ["UCT", "Upper Confidence Tree Search", "Upper Confidence Bounds for Trees"]
tags: [planning, bandits, tree-search, search, exploration]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["24:45", "26:19", "30:22"]
  - course: cs234
    lecture: "16"
    timestamps: ["10:08", "11:19", "11:28"]
  - course: cs329a
    lecture: "05"
    timestamps: ["13:32", "14:32", "16:07"]
---
# Upper Confidence Trees

Treat every tree node as its own multi-armed bandit and pick the action maximizing the mean simulated return plus c*sqrt(log N(i)/N(i,a)). This focuses expansion on promising parts of the tree and yields unbalanced best-first trees. The bandit guarantee is only heuristic here because returns come from changing downstream policies, and exploration cost inside simulation is not a real cost.

## Key Points from Sources

- **cs234 Lecture 14**
- **cs234 Lecture 16**
- **cs329a Lecture 05**

## Related Concepts

- [[Upper Confidence Bound]] (uses) — A UCB over arms at each node
- [[Multi-Armed Bandit]] (uses) — Each node is a separate bandit
- [[Monte Carlo Tree Search]] (part of) — The action-selection rule for expanding the tree
- [[Monte Carlo Tree Search]] (component of) — Used in the selection stage
- [[Exploration vs Exploitation]] (example of) — One concrete way to balance the two
