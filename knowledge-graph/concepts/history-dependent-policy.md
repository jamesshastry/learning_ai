---
aliases: ["history policy", "memory-based policy", "observation-history policy"]
tags: [policy, partial-observability, history, decision-making]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# History-Dependent Policy

In a POMDP, because observations are partial, the optimal policy should depend on the full history h_t = (o_0, a_0, ..., o_t), written pi(a_t | o_0, a_0, ..., o_t). In practice this can be approximated by the memoryless policy pi(a_t | o_t) or by a short observation window pi(a_t | o_{t-H_o+1:t}). For imitation learning and policy gradient, using pi(a_t | o_t) is valid because their derivations do not rely on the Markov assumption. A larger observation history H_o provides richer context but is harder to train.

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Partially Observable Markov Decision Process]] (part of) — The history-dependent policy is the response to POMDP partial observability
- [[Observation History]] (related to) — Stacking recent observations is the practical implementation of a short-history policy
- [[Imitation Learning]] (related to) — Imitation learning can use pi(a_t|o_t) directly since it does not need the Markov assumption
