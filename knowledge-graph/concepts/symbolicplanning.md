---
aliases: ["motion planning", "task planning", "robot planning", "PDDL planning", "classical planning", "Planning"]
tags: [planning, motion-planning, pipeline, symbolic-AI, task-decomposition, TAMP]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# symbolic_planning

The third module in the staged robotic pipeline. Determines the sequence of behaviors or actions that achieve the goal while satisfying all constraints (joint limits, collision avoidance, task objectives). Approaches include sampling-based planners (RRT, PRM) and optimization-based methods. Output is a trajectory or action sequence.

## Key Points from Sources

- **cs4756 Lecture 02**
- **cs4756 Lecture 26**

## Related Concepts

- [[Staged Robotic Pipeline]] (part of) — Third stage; outputs action sequences for the control module
- [[Modeling and Prediction]] (related to) — Uses models of robot and environment to plan feasible paths
- [[Robot Control]] (enables) — The plan is executed by the control module
- [[tamp]] (related to)
- [[grounding_symbolic_actions]] (related to)
- [[hierarchical_decision_making]] (related to)
