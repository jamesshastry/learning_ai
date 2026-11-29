---
aliases: ["R", "reward", "reward signal", "Reward", "Reward Function", "reward function", "reward structures", "covariance operator", "two-point correlation"]
tags: [mdp, reward, reward-shaping, sparse-reward, dense-reward, reinforcement-learning, fundamentals, hyperparameters, correlation-matrix, covariance, eigenvalue-problem, pod]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["08:22", "08:28"]
  - course: scientific-computing
    lecture: "100"
    timestamps: ["03:43", "03:57"]
  - course: scientific-computing
    lecture: "104"
    timestamps: ["08:28", "08:52", "09:15"]
---
# Correlation Operator R

A function R(s_t, a_t, s_{t+1}) that returns the scalar reward r_t received at time t. Often simplified to R(s_t, a_t), R(s_t, s_{t+1}), or R(s_{t+1}). Can be sparse (nonzero only at goal/failure states) or dense (nonzero at every step). For real robot tasks the reward is typically hand-designed via reward shaping.

## Key Points from Sources

- **cs4756 Lecture 03**
- **mit-6s191 Lecture 05**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 104**

## Related Concepts

- [[Markov Decision Process]] (part of) — R is one of the four components of an MDP tuple.
- [[Return]] (enables) — The return is the cumulative (possibly discounted) sum of rewards.
- [[Reward Shaping]] (related to) — Reward shaping is the practice of manually designing dense reward functions for robot tasks.
- [[Q-Function]] (component of) — Q-values are expectations over cumulative reward signals.
- [[Expected Return]] (composes) — Individual move rewards accumulate into the return being maximized.
- [[Discount Factor]] (related to) — Tuned together as hyperparameters to enable winning behavior.
- [[Snapshot POD]] (instance of) — under trapezoidal quadrature R is exactly the snapshot covariance matrix X X*
- [[Singular Value Decomposition]] (contrasts with) — it behaves like an SVD but posed as a continuous integral equation
