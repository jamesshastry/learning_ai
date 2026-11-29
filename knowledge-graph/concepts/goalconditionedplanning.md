---
aliases: ["subgoal planning", "goal-space planning", "subgoal generation"]
tags: [subgoals, hierarchical-rl, goal-conditioned]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# goal_conditioned_planning

Given a learned goal-conditioned low-level policy π_L(a|s,g), the high-level planner finds a sequence of intermediate subgoals g_0, g_1, ..., g_{K-1} bridging s_0 to the final goal g. Each adjacent transition g_k → g_{k+1} must be feasible (executable by the low-level policy). A learned generative feasibility model p(g_{k+1}|g_k, g) can propose reachable subgoals directed toward g.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[hierarchical_decision_making]] (related to)
- [[Goal-Conditioned Reinforcement Learning]] (related to)
- [[feasibility_model]] (related to)
