---
aliases: ["Coverage Assumption", "Support Assumption"]
tags: [offline-rl, coverage]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["42:34", "56:30", "1:06:21", "1:07:51"]
---
# Overlap Assumption

The behavior distribution must give nonzero probability to everything the target policy could do. Without overlap for an action (such as a vasopressor never used in the data), the policy cannot be evaluated; with nonnegative rewards, missing coverage only gives a lower bound. Before 2020 offline optimization often assumed overlap for all policies.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Importance Sampling]] (prerequisite for) — Condition for unbiasedness
- [[Pessimism in Offline RL]] (prerequisite for) — Motivates handling partial coverage
