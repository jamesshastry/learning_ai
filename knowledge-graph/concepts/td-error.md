---
aliases: ["TD(0) Error", "Temporal Difference Error", "temporal difference error"]
tags: [reinforcement-learning, bootstrapping, temporal-difference, advantage-estimation]
type: concept
first_seen: cs234/03
sources:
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

- **cs234 Lecture 03**
- **cs234 Lecture 07**

## Related Concepts

- [[Temporal Difference Learning]] (component of) — Drives the update
- [[Temporal Difference Learning]] (part of) — The TD backup minus current estimate
- [[Generalized Advantage Estimation]] (enables) — Only deltas need to be stored
