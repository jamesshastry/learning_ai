---
aliases: ["Dynamic Group Filtering"]
tags: [reinforcement-learning, data-selection]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["55:26", "56:01", "56:27"]
---
# Dynamic Sampling

Oversampling responses and discarding groups where every sample is correct or every sample is wrong, so every kept group has nonzero advantage. This keeps the effective batch size meaningful instead of wasting gradient on groups with no signal. The group size of 64 is an example, not a fixed choice.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[Group Relative Policy Optimization]] (related to) — Zero reward variance makes the group-normalized advantage zero
- [[DAPO]] (component of) — Gave the largest single gain, 42 to 50 on AIME
