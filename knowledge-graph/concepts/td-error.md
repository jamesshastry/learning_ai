---
aliases: ["TD error", "TD(0) Error", "Temporal Difference Error", "temporal difference error"]
tags: [reinforcement-learning, credit-assignment, bootstrapping, temporal-difference, advantage-estimation]
type: concept
first_seen: cmu-agents-f26/11
sources:
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["17:21", "17:56"]
  - course: cs234
    lecture: "03"
    timestamps: ["41:28", "41:36"]
  - course: cs234
    lecture: "07"
    timestamps: ["08:41", "09:28", "18:13"]
---
# TD Error

The one-step quantity delta_t = r_t + gamma V(s_{t+1}) - V(s_t), the TD backup minus the current value estimate. It equals the one-step advantage estimate, and longer advantage estimators are discounted sums of these deltas.

## Key Points from Sources

- **cmu-agents-f26 Lecture 11**
- **cs234 Lecture 03**
- **cs234 Lecture 07**

## Related Concepts

- [[Generalized Advantage Estimation]] (part of) — GAE adds future TD errors together with a decay factor.
- [[Temporal Difference Learning]] (component of) — Drives the update
- [[Temporal Difference Learning]] (part of) — The TD backup minus current estimate
- [[Generalized Advantage Estimation]] (enables) — Only deltas need to be stored
