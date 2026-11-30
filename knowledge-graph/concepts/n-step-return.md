---
aliases: ["n-step targets", "n-step bootstrapping", "multi-step return", "N-step target", "n-step TD", "Multi-Step TD Target", "n-step estimator", "n-step estimators", "k-step advantage estimator"]
tags: [reinforcement-learning, value-estimation, bias-variance, value-learning, bootstrapping, policy-gradients, policy-evaluation]
type: concept
first_seen: cs224r/04
sources:
  - course: cs224r
    lecture: "04"
    timestamps: ["53:08", "54:57", "55:07"]
  - course: cs224r
    lecture: "06"
    timestamps: ["53:20", "55:08", "56:52"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["27:39", "28:59", "30:50", "31:06"]
  - course: cs234
    lecture: "03"
    timestamps: ["1:00:00", "1:00:13"]
  - course: cs234
    lecture: "06"
    timestamps: ["20:16", "21:47"]
  - course: cs234
    lecture: "07"
    timestamps: ["07:17", "13:50", "14:09"]
---
# N-Step Return

A target that sums N real rewards and then bootstraps with max Q at step t+N, interpolating between one-step bootstrapping and Monte Carlo. It reduces bias when Q is poor and speeds up early learning, but it is only correct on-policy because the rewards come from the behavior policy. Common remedies are to ignore it, adapt N, or use importance sampling.

## Key Points from Sources

- **cs224r Lecture 04**
- **cs224r Lecture 06**
- **cs224r Lecture T1**
- **cs234 Lecture 03**
- **cs234 Lecture 06**
- **cs234 Lecture 07**

## Related Concepts

- [[Bias-Variance Tradeoff]] (example of) — Tunes the balance with n
- [[Temporal Difference Learning]] (related to) — Generalizes one-step TD
- [[On-Policy vs Off-Policy]] (contrasts with) — The multi-step target is biased with off-policy data
- [[Bias-Variance Tradeoff]] (related to) — Tunes the trade-off
- [[Monte Carlo Policy Evaluation]] (related to) — Extreme case with no bootstrapping
- [[Generalized Advantage Estimation]] (prerequisite for) — GAE averages these estimators
