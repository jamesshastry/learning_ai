---
aliases: ["conditional probability table", "local conditional table"]
tags: [graphical-models, notation, probabilistic-models, parameters]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["30:12", "36:21", "58:58"]
  - course: cs221
    lecture: "14"
    timestamps: ["00:56", "01:17", "14:12"]
---
# Local Conditional Distribution

The distribution p(x_i | parents(x_i)) attached to each node and defined by hand, written with lowercase p. There is one per node, not per edge, and it depends on all parents jointly. It is distinct from derived marginals and conditionals written with uppercase P.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 14**

## Related Concepts

- [[Bayesian Network]] (component of) — Product of these defines the joint
- [[Parameter Sharing]] (related to) — One table may power several nodes
- [[Count and Normalize]] (related to) — Each table is estimated by counting and normalizing
