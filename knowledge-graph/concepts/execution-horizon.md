---
aliases: ["agent horizon", "task horizon", "H_c", "Execution Horizon", "Control Horizon"]
tags: [agents, evaluation, planning, model-predictive-control]
type: concept
first_seen: cmu-agents-f26/05
sources:
  - course: cmu-agents-f26
    lecture: "05"
    timestamps: ["58:00", "01:00:02"]
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Execution Horizon

The number of planned actions H_c <= H_p that MPC executes before re-observing the state and replanning. When H_c = 1, the controller replans at every single step (maximum feedback, maximum computation). When H_c = H_p, the full planned sequence is executed before replanning (less feedback, less computation per unit time). Satisfies H_c <= H_p <= T.

## Key Points from Sources

- **cmu-agents-f26 Lecture 05**
- **cs4756 Lecture 11**

## Related Concepts

- [[Task Decomposition]] (related to) — Decomposition can reduce the effective horizon faced by each executor.
- [[Planning Horizon]] (related to) — Control horizon H_c <= planning horizon H_p; together they define the MPC replanning frequency.
- [[Model Predictive Control]] (part of) — H_c is the execution commitment parameter of MPC — it trades responsiveness against computational overhead.
