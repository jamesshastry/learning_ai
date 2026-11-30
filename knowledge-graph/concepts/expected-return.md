---
aliases: ["expected reward", "RL objective", "expected sum of rewards"]
tags: [reinforcement-learning, theory, optimization, objective, reward]
type: concept
first_seen: cmu-agents-f26/09
sources:
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["23:00", "25:03"]
  - course: cs224r
    lecture: "01"
    timestamps: ["38:35", "43:58", "44:53"]
  - course: scientific-computing
    lecture: "100"
    timestamps: ["01:38"]
---
# Expected Return

The RL objective, the expected sum of rewards over trajectories sampled from p_theta(tau) = p(s_1) prod pi_theta(a_t | s_t) p(s_{t+1} | s_t, a_t). The policy appears only through this trajectory distribution. The goal is to find the policy that maximizes it.

## Key Points from Sources

- **cmu-agents-f26 Lecture 09**
- **cs224r Lecture 01**
- **scientific-computing Lecture 100**

## Related Concepts

- [[REINFORCE]] (related to) — REINFORCE provides an estimator of its gradient.
- [[Discount Factor]] (uses) — Optional weighting of future rewards
- [[Policy Gradients]] (prerequisite for) — Policy gradients differentiate this objective
- [[Value Function]] (related to) — Computed as the expectation of discounted future reward.
