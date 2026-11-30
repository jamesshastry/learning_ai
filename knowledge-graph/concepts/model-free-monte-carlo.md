---
aliases: []
tags: [reinforcement-learning, model-free, monte-carlo]
type: concept
first_seen: cs221/08
sources:
  - course: cs221
    lecture: "08"
    timestamps: ["47:41", "49:26", "52:09", "01:03:39"]
---
# Model-Free Monte Carlo

Estimates Q_pi(s,a) by averaging the observed utilities of rollouts from each state-action pair, using running sums and counts. Utilities are computed backward at episode end with u_t = r_t + gamma u_(t+1). It estimates the current policy, not the optimal one.

## Key Points from Sources

- **cs221 Lecture 08**

## Related Concepts

- [[Q-Function]] (uses) — Q is sum of utilities over counts
- [[Epsilon-Greedy Exploration]] (uses) — Behavior policy for rollouts
- [[SARSA]] (prerequisite for) — SARSA removes the wait for episode end
