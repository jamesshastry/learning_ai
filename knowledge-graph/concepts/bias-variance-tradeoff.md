---
aliases: ["bias variance trade-off", "Bias and Variance of an Estimator", "Mean Squared Error Decomposition", "bias variance decomposition", "Variance-Bias Tradeoff"]
tags: [machine-learning, value-estimation, reinforcement-learning, estimation, statistics, variance-reduction, generalization, theory]
type: concept
first_seen: cs224r/04
sources:
  - course: cs224r
    lecture: "04"
    timestamps: ["52:07"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["14:29", "26:00", "27:53", "31:20"]
  - course: cs234
    lecture: "03"
    timestamps: ["31:03", "31:32", "35:29"]
  - course: cs234
    lecture: "06"
    timestamps: ["22:00", "26:54", "30:14"]
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Bias-Variance Tradeoff

The fundamental tension in gradient estimation between bias (systematic error from approximations) and variance (noise from randomness). REINFORCE with Monte Carlo returns is unbiased but high variance; actor-critic with bootstrapped TD targets is biased (due to critic approximation error) but low variance (only one step of reward randomness). Both affect convergence: high variance causes unstable updates; high bias causes convergence to a suboptimal solution.

## Key Points from Sources

- **cs224r Lecture 04**
- **cs224r Lecture T1**
- **cs234 Lecture 03**
- **cs234 Lecture 06**
- **cs312 Lecture 16**
- **cs4756 Lecture 09**

## Related Concepts

- [[N-Step Return]] (related to) — A knob for balancing the two
- [[Consistent Estimator]] (related to) — Unbiased does not imply consistent
- [[Actor-Critic]] (related to) — Critic targets trade variance for bias
- [[Double Descent]] (contrasts with) — Overparameterization benefits rather than hurts
- [[Regularization]] (related to) — Controlling complexity is the classical regularization move
- [[REINFORCE]] (related to) — REINFORCE is unbiased (no critic) but high variance (MC returns)
- [[Bootstrapped Estimation]] (related to) — Bootstrapping is the source of bias in the actor-critic gradient estimate
