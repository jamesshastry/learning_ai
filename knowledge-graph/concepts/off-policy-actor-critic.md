---
aliases: ["off-policy actor critic", "Off-Policy AC"]
tags: [reinforcement-learning, off-policy, actor-critic, algorithms]
type: concept
first_seen: cs224r/04
sources:
  - course: cs224r
    lecture: "04"
    timestamps: ["02:21"]
  - course: cs224r
    lecture: "05"
    timestamps: ["06:08", "46:49"]
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Off-Policy Actor-Critic

An actor-critic variant that stores transitions in a replay buffer and reuses them across multiple policy updates. Requires fitting Q^pi_phi rather than V^pi_phi and making two corrections to avoid stale-data errors: (1) Value update: bootstrap with a'_i ~ pi_theta(.|s'_i), not the buffered action. (2) Policy update: compute gradients with a^pi_i ~ pi_theta(.|s_i), not the buffered action. The state distribution mismatch (buffered s_i not from current pi_theta) is accepted as training over a wider state distribution.

## Key Points from Sources

- **cs224r Lecture 04**
- **cs224r Lecture 05**
- **cs4756 Lecture 09**

## Related Concepts

- [[Replay Buffer]] (uses) — Stores past transitions for minibatch updates
- [[Importance Sampling Ratio]] (uses) — Used in the multiple-step version
- [[Soft Actor-Critic]] (prerequisite for) — SAC is a practical instance
- [[PPO]] (composes) — Less off-policy end of the spectrum (one batch, many steps)
- [[Soft Actor-Critic]] (composes) — More off-policy end (replay buffer)
- [[Actor-Critic]] (related to) — Extends the on-policy actor-critic of the previous lecture
- [[Replay Buffer]] (related to) — Off-policy actor-critic uses a replay buffer to reuse past transitions
- [[Actor-Critic]] (contrasts with) — On-policy actor-critic discards data after each update; off-policy reuses it
- [[Covariate Shift]] (related to) — Buffered states do not follow current pi_theta; accepted as wider state coverage
