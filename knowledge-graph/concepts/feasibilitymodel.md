---
aliases: ["reachability model", "subgoal feasibility"]
tags: [subgoals, hierarchical-rl]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# feasibility_model

A generative model that scores or samples the next subgoal given the current subgoal (and optionally the final goal). Three variants:
  1. p(g_{k+1}) = p(s_t): unconditional — no generalization issue but
     large search space
  2. p(g_{k+1}|g_k): reachability — reduces search but g_k must be in
     distribution
  3. p(g_{k+1}|g_k, g): goal-directed — most focused but requires
     (g_k, g) to be in distribution


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[goal_conditioned_planning]] (related to)
- [[hierarchical_decision_making]] (related to)
