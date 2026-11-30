---
aliases: ["Q-value overestimation", "maximization bias", "extrapolation error"]
tags: [reinforcement-learning, stability, value-learning, offline-rl, value-estimation, function-approximation, q-learning, failure-mode]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["46:52", "48:55"]
  - course: cs224r
    lecture: "07"
    timestamps: ["24:29"]
  - course: cs224r
    lecture: "08"
    timestamps: ["01:14", "01:54", "07:43"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["42:46", "44:37", "45:41", "46:28"]
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Overestimation Bias

A systematic upward bias in Q-function approximation caused by applying the max operator to a noisy function estimator. The neural network extrapolates arbitrarily high values in unvisited state-action regions; taking the maximum actively selects these overestimated regions. The resulting overestimated targets then corrupt future training, creating a compounding feedback loop. Addressed by Double Q-learning and the clipped double-Q trick in SAC/TD3.

## Key Points from Sources

- **cs224r Lecture 06**
- **cs224r Lecture 07**
- **cs224r Lecture 08**
- **cs224r Lecture T1**
- **cs4756 Lecture 10**

## Related Concepts

- [[Double Q-Learning]] (contrasts with) — Double Q-learning reduces but does not eliminate it
- [[Offline Q-Value Overestimation]] (related to) — Offline setting makes it uncorrectable
- [[Conservative Q-Learning]] (related to) — CQL penalizes the inflated values
- [[Success Classifier Reward]] (related to) — The same exploitation of learned-function errors reappears with classifiers
- [[Critic Ensembling]] (contrasts with) — Ensembling with a min counteracts it
- [[Double Q-Learning]] (addressed by) — Double Q-learning decouples selection and evaluation to break the feedback loop
- [[Soft Actor-Critic]] (addressed by) — SAC uses two critics and takes the minimum to mitigate overestimation
