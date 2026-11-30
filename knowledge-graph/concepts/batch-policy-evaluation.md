---
aliases: ["Batch Evaluation", "Off-Policy Policy Evaluation", "Offline Policy Evaluation"]
tags: [reinforcement-learning, offline, offline-rl, policy-evaluation]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["1:05:31", "1:17:42"]
  - course: cs234
    lecture: "10"
    timestamps: ["19:41", "20:14"]
---
# Batch Policy Evaluation

Given a target policy and a dataset gathered by a different policy, estimate the target policy's value at a state or averaged over start states. The lecture covers model-based, model-free (fitted Q evaluation) and importance sampling approaches, and notes that sample efficiency determines how soon one can be confident a new policy beats the behavior policy.

## Key Points from Sources

- **cs234 Lecture 03**
- **cs234 Lecture 10**

## Related Concepts

- [[Certainty-Equivalence Model]] (related to) — TD(0) in batch equals this
- [[Monte Carlo Policy Evaluation]] (related to) — MC minimizes MSE on observed returns
- [[Policy Evaluation]] (related to) — Offline analogue with mismatched data
- [[Importance Sampling]] (uses) — One of three estimator families
