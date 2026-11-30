---
aliases: ["Batch Reinforcement Learning", "Offline RL", "batch reinforcement learning", "Counterfactual RL"]
tags: [reinforcement-learning, offline-rl, batch-rl]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["07:44", "09:50", "13:54"]
  - course: cs224r
    lecture: "08"
    timestamps: ["00:30", "01:02", "24:06"]
  - course: cs234
    lecture: "10"
    timestamps: ["15:31", "16:19", "1:19:29"]
---
# Offline Reinforcement Learning

Learning a policy from a static dataset that was given in advance, with no ability to collect new data from the learned policy. It is useful when online collection is risky or expensive and when previously collected data can be reused across experiments. Its central difficulty is the shift between the data-collecting policy and the learned policy.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs224r Lecture 08**
- **cs234 Lecture 10**

## Related Concepts

- [[Distribution Shift]] (uses) — The core challenge is the expectation under the learned policy versus data from the behavior policy
- [[Imitation Learning]] (contrasts with) — Offline RL uses rewards to outperform the data and to stitch behaviors
- [[Off-Policy Actor-Critic]] (related to) — Borrows its machinery but cannot simply reuse it on a static dataset
- [[Overestimation Bias]] (related to) — OOD action queries inflate Q-values
- [[Conservative Q-Learning]] (prerequisite for) — CQL is one solution
- [[Batch Policy Evaluation]] (composes) — Evaluation and optimization are the two halves
