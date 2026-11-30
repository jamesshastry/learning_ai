---
aliases: ["planning with a learned model"]
tags: [planning, model-based, theory]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["20:00", "29:22", "41:01"]
  - course: cs234
    lecture: "14"
    timestamps: ["10:15", "25:27", "38:46"]
  - course: llm-agents-sp25
    lecture: "03"
    timestamps: []
---
# Model-Based Planning

Choosing a sequence of actions a_t..a_{t+H} that maximizes the model-predicted sum of rewards, with no stored parametric policy. The optimization is re-solved at every state, so the "policy" is an iterative process and costs test-time compute. It works for short horizons with dense rewards.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs234 Lecture 14**
- **llm-agents-sp25 Lecture 03**

## Related Concepts

- [[Backpropagation Through Dynamics]] (uses) — Gradient-based way to solve the optimization
- [[Sampling-Based Optimization]] (uses) — Gradient-free way to solve it
- [[Simulation-Based Search]] (prerequisite for) — Search needs the model
- [[Model-Based Reinforcement Learning]] (part of) — Planning is the use of the model
