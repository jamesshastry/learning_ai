---
aliases: ["error compounding", "rollout error", "long-horizon error accumulation", "dagger problem", "compounding error", "covariate shift"]
tags: [model-based-rl, dynamics, error, robustness, long-horizon-agents, reliability, long-horizon, reinforcement-learning, control-theory, closed-loop]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "125"
    timestamps: ["02:18"]
  - course: agentic-ai-summit-2026
    lecture: "78"
    timestamps: ["06:55"]
---
# Compounding Error

In multi-step systems, minimizing error one step at a time produces highly correlated errors that drive the system to a very different end state than intended. It motivates long-horizon planning, reinforcement learning, and objective functions defined over the whole trajectory rather than per step.

## Key Points from Sources

- **cs4756 Lecture 12**
- **agentic-ai-summit-2026 Lecture 125**
- **agentic-ai-summit-2026 Lecture 78**

## Related Concepts

- [[Dynamics Model]] (related to) — Arises from imperfect dynamics models used for long rollouts
- [[Short Rollout Model-Based RL]] (prerequisite for) — Compounding error motivates using short branched rollouts
- [[Dyna]] (related to) — Dyna uses short K-step rollouts to mitigate compounding error
- [[Trustworthiness as a Systems Property]] (component of) — robustness is one of the three system-level properties, and compounding error is its primary threat
- [[Waymo World Model]] (enables) — imagining long-horizon futures is Waymo's mitigation for per-step error compounding
