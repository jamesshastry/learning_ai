---
aliases: ["sufficient action coverage"]
tags: [reinforcement-learning, off-policy, data-coverage]
type: concept
first_seen: cs224r/05
sources:
  - course: cs224r
    lecture: "05"
    timestamps: ["1:01:04", "1:02:17", "1:02:36"]
---
# Action Coverage

The requirement that buffer data cover the states and actions the current policy would take, so that Q targets are accurate. Without data near a state, or with only very different actions, the target is inaccurate. Neural generalization helps but current-policy data is still needed.

## Key Points from Sources

- **cs224r Lecture 05**

## Related Concepts

- [[Replay Buffer]] (related to) — Limits how far old data can be reused
- [[Off-Policy Q Target]] (related to) — Accuracy of the target depends on it
