---
aliases: ["Task and Motion Planning", "TAMP"]
tags: [TAMP, symbolic-AI, motion-planning]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# tamp

Task and Motion Planning connects discrete symbolic task choices with continuous motion feasibility. The task planner selects a symbolic action sequence a_1, ..., a_T; the motion planner instantiates continuous parameters θ_1, ..., θ_T (poses, grasps, configurations, trajectories). If a motion plan fails, the task planner backtracks and tries a different symbolic sequence. VLMs can guide TAMP by proposing plan skeletons (Yang et al., ICRA 2025).


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[symbolic_planning]] (related to)
- [[grounding_symbolic_actions]] (related to)
- [[hierarchical_decision_making]] (related to)
