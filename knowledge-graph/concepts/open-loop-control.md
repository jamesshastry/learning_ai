---
aliases: ["open-loop planning", "Feed-Forward Control"]
tags: [planning, control]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["52:55", "53:45"]
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Open-Loop Control

A control strategy that plans the entire action sequence a_{0:T-1} at time t=0 using only the initial state s_0, then executes all actions without any further environment feedback. Simple and computationally cheap (plan once), but brittle: any model error or external disturbance breaks the plan since there is no correction mechanism.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs4756 Lecture 11**

## Related Concepts

- [[Model Predictive Control]] (contrasts with) — MPC is the closed-loop alternative
- [[Closed-Loop Control]] (contrasts with) — Open-loop control never re-observes the state after t=0; closed-loop control re-plans using current state feedback at each step.
