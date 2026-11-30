---
aliases: ["policy-sampled bootstrap target"]
tags: [reinforcement-learning, off-policy, bootstrapping]
type: concept
first_seen: cs224r/05
sources:
  - course: cs224r
    lecture: "05"
    timestamps: ["1:00:11", "1:01:51", "1:05:00"]
---
# Off-Policy Q Target

The regression target y = r(s,a) + gamma * Q(s', a') where (s, a, r, s') comes from the buffer but a' is sampled from the current policy at s'. It uses nothing from the old policy's future, so it estimates the current policy's Q. The state comes from the buffer, and the action in the policy gradient is sampled the same way.

## Key Points from Sources

- **cs224r Lecture 05**

## Related Concepts

- [[Q-Function]] (uses) — Target for fitting Q
- [[Soft Actor-Critic]] (component of) — Revised step three of the algorithm
