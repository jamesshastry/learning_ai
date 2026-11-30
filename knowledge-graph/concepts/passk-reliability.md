---
aliases: ["pass hat k", "pass-hat-k", "Pass Power k"]
tags: [evaluation, reliability, metrics, non-determinism]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["01:17:44", "01:18:14", "01:18:39"]
  - course: cs329z
    lecture: "15"
    timestamps: ["13:54", "01:17:46", "01:18:37"]
---
# Pass^k Reliability

The fraction of ways to pick k of n trials that are all passes, piloted by tau-bench. It measures reliability, falls toward 0 as k grows, and suits settings like customer service or real actions where every attempt reaches a user. Two agents with the same 50% average can score pass^2 of 17% or 50%.

## Key Points from Sources

- **cs329z Lecture 04**
- **cs329z Lecture 15**

## Related Concepts

- [[Pass@k]] (contrasts with) — Any success versus all successes
- [[tau-bench]] (component of) — Headline reliability metric
- [[Non-Deterministic Agent Systems]] (related to) — Addresses variance across rollouts
