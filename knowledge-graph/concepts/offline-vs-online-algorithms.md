---
aliases: ["offline versus online learning"]
tags: [reinforcement-learning, data]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["51:46", "52:17", "52:28"]
---
# Offline vs Online Algorithms

Offline algorithms use only an existing dataset and no new data from the learned policy, while online ones use fresh data it collects. Online data can be expensive and unsafe when the policy is undertrained, for example in medical settings. Behavior cloning is offline and DAgger is online.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[DAgger]] (example of) — Online algorithm
- [[On-Policy vs Off-Policy]] (related to) — Related but distinct axis of data usage
