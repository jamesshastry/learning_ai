---
aliases: ["Off-Policy AC"]
tags: [off-policy, actor-critic, algorithms]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Off-Policy Actor-Critic

An actor-critic variant that stores transitions in a replay buffer and reuses them across multiple policy updates. Requires fitting Q^pi_phi rather than V^pi_phi and making two corrections to avoid stale-data errors: (1) Value update: bootstrap with a'_i ~ pi_theta(.|s'_i), not the buffered action. (2) Policy update: compute gradients with a^pi_i ~ pi_theta(.|s_i), not the buffered action. The state distribution mismatch (buffered s_i not from current pi_theta) is accepted as training over a wider state distribution.

## Key Points from Sources

- **cs4756 Lecture 09**

## Related Concepts

- [[Replay Buffer]] (related to) — Off-policy actor-critic uses a replay buffer to reuse past transitions
- [[Actor-Critic]] (contrasts with) — On-policy actor-critic discards data after each update; off-policy reuses it
- [[State Distribution Mismatch]] (related to) — Buffered states do not follow current pi_theta; accepted as wider state coverage
