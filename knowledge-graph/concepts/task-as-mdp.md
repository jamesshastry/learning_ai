---
aliases: ["tasks as Markov decision processes"]
tags: [multi-task, formalism]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["32:01", "33:25", "38:32"]
---
# Task as MDP

A task is formalized as an MDP T_i = {S_i, A_i, p_i(s_1), p_i(s'|s,a), r_i(s,a)}. Tasks may differ in reward, dynamics, initial states or state and action spaces, which is broader than the semantic meaning of task (walking on grass versus flat ground can be two tasks).

## Key Points from Sources

- **cs224r Lecture 12**

## Related Concepts

- [[Markov Decision Process]] (uses) — Each task is one MDP
- [[Task Conditioning]] (prerequisite for) — Aggregating tasks into one MDP by adding the identifier to the state
