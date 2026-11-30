---
aliases: ["search problem formalization"]
tags: [search, modeling]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["05:19", "09:14", "10:00"]
---
# Search Problem

A formal specification of a reasoning problem for a deterministic world, consisting of a start state, a successors function that returns the available steps (action, cost, next state), and an is_end test. The objective is to find a solution, a sequence of actions, with minimum total cost. The point is to model first so that a general algorithm can solve any such problem.

## Key Points from Sources

- **cs221 Lecture 05**

## Related Concepts

- [[State (Search)]] (uses) — The state must carry what is needed to evaluate successors and costs
- [[Future Cost]] (prerequisite for) — The cost-to-go recurrence is defined over a search problem
- [[Markov Decision Process]] (prerequisite for) — Search is the deterministic special case of an MDP
