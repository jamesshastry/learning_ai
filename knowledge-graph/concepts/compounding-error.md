---
aliases: ["compounding errors", "error compounding", "rollout error", "long-horizon error accumulation", "dagger problem", "compounding error", "covariate shift"]
tags: [imitation-learning, failure-mode, theory, model-based-rl, dynamics, error, robustness, long-horizon-agents, reliability, long-horizon, reinforcement-learning, control-theory, closed-loop]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["55:14", "56:49", "58:15"]
  - course: cs234
    lecture: "07"
    timestamps: ["54:50", "57:41", "59:29"]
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

Because a policy's actions determine its next states, a small mistake takes it to states that are under-represented in the demonstrations, where it is likelier to err again and drift further. This distinguishes imitation learning from supervised learning with independent inputs. Even a well-fit distribution does not remove it.

## Key Points from Sources

- **cs224r Lecture 02**
- **cs234 Lecture 07**
- **cs4756 Lecture 12**
- **agentic-ai-summit-2026 Lecture 125**
- **agentic-ai-summit-2026 Lecture 78**

## Related Concepts

- [[Covariate Shift]] (related to) — Its cause is the state-distribution mismatch
- [[DAgger]] (related to) — Addressed by corrective data
- [[Distribution Shift]] (example of) — Caused by the train and test state distributions differing
- [[DAgger]] (prerequisite for) — DAgger was designed to address it
- [[Dynamics Model]] (related to) — Arises from imperfect dynamics models used for long rollouts
- [[Model-Based Policy Optimization]] (prerequisite for) — Compounding error motivates using short branched rollouts
- [[Dyna]] (related to) — Dyna uses short K-step rollouts to mitigate compounding error
- [[Trustworthiness as a Systems Property]] (component of) — robustness is one of the three system-level properties, and compounding error is its primary threat
- [[World Model]] (enables) — imagining long-horizon futures is Waymo's mitigation for per-step error compounding
