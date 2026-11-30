---
aliases: ["entropy loss collapse", "mode collapse in RL", "entropy decline"]
tags: [training, failure-mode, RL, reinforcement-learning, exploration, training-stability]
type: concept
first_seen: cs294-agentic-f25/03
sources:
  - course: cs294-agentic-f25
    lecture: "03"
    timestamps: ["57:13", "59:03"]
  - course: cs329a
    lecture: "06"
    timestamps: ["53:36", "55:16", "1:00:38"]
  - course: agentic-ai-summit-2026
    lecture: "88"
    timestamps: ["10:33"]
---
# Entropy Collapse

The progressive loss of policy entropy over an RL run. Entropy measures the diversity within a rollout group and the capacity to discover new behaviors; once it collapses, the run has hit its performance ceiling. Retuning the SWE-1.7 recipe flattened the decline to nearly imperceptible, letting performance keep climbing.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 03**
- **cs329a Lecture 06**
- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[On-Policy Reinforcement Learning]] (mitigated by) — On-policy training helps maintain higher entropy
- [[DAPO]] (mitigated by) — Decoupled clipping thresholds encourage exploration
- [[Clip-Higher]] (related to) — Asymmetric clipping keeps entropy stable
- [[Group Relative Policy Optimization]] (related to) — Naive GRPO at scale exhibited collapse
- [[Staleness]] (contrasts with) — both are stability-linked limits on how far an RL run can be pushed
