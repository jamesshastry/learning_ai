---
aliases: ["Bayes net", "belief network"]
tags: [probabilistic-models, graphical-models]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["28:00", "58:14", "58:45"]
  - course: cs221
    lecture: "13"
    timestamps: ["00:18", "01:50", "04:47", "59:32"]
  - course: cs221
    lecture: "14"
    timestamps: ["00:04", "00:56", "02:09"]
---
# Bayesian Network

A way to define a joint distribution over random variables by choosing a directed acyclic graph and giving every node a local conditional distribution given its parents. The joint is the product of these local distributions. The lecture likens it to a database of facts about the world that can be queried by probabilistic inference.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 13**
- **cs221 Lecture 14**

## Related Concepts

- [[Local Conditional Distribution]] (composes) — One per node, multiplied to form the joint
- [[Joint Distribution]] (enables) — Defines the joint compactly
- [[Probabilistic Inference]] (prerequisite for) — Inference queries run against the joint it defines
- [[Probabilistic Inference]] (enables) — Queries are answered on the joint a network defines
- [[Conditional Independence]] (related to) — Graph structure encodes independence properties
- [[Probabilistic Programming]] (related to) — A program that samples nodes after their parents defines the same joint
- [[Maximum Likelihood Estimation]] (uses) — Parameters of the network are estimated by maximum likelihood
