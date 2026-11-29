---
aliases: ["beta function", "option termination"]
tags: [options-framework, hierarchical-rl]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# termination_condition

A function β_z(s) ∈ [0,1] that determines when a currently active skill or option should terminate. Can be:
  - Fixed horizon: t_{k+1} = t_k + K (constant subgoal duration)
  - Hand-designed: domain-specific rule (e.g., object grasped)
  - Learned: a neural network trained end-to-end with the hierarchy


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[options_framework]] (related to)
- [[hierarchical_decision_making]] (related to)
