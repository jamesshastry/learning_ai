---
aliases: ["Monte-Carlo Rollout Search"]
tags: [planning, monte-carlo]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["09:43", "11:22", "13:09"]
---
# Simple Monte Carlo Search

For each action at the current state, simulate K episodes with a model and a simulation policy, average the returns to estimate Q(s_t, a), which converges to q_pi(s_t, a), and take the argmax. This amounts to one step of policy improvement over the simulation policy and reaches Q* only if the policy is near optimal.

## Key Points from Sources

- **cs234 Lecture 14**

## Related Concepts

- [[Policy Improvement]] (example of) — Equivalent to a single policy-improvement step over the simulation policy
- [[Trajectory]] (uses) — Estimates action values by simulated episodes
- [[Monte Carlo Policy Evaluation]] (uses) — Averages Monte Carlo returns per action
