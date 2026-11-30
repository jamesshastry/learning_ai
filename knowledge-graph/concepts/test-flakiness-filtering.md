---
aliases: ["flaky test filtering"]
tags: [data-quality, coding-agents, reproducibility]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["26:37", "27:45"]
---
# Test Flakiness Filtering

CodeMidas runs each task in six fresh containers: the starting code twice (must fail) and the reference solution four times (must pass). Tests that flip-flop (races, parallel pytest) or tasks the starting code already passes are dropped.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Task Validity Filtering]] (part of) — One reliability check in the validity pipeline
