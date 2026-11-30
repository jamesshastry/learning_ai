---
aliases: ["Token-Level Policy Gradient Loss"]
tags: [reinforcement-learning, loss-function]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["57:40", "58:11", "58:17"]
---
# Token-Level Loss

Computing the policy-gradient loss over tokens rather than per sample. With a sample-level loss, a very long garbage answer counts as much as a short good one. The token-level version gives better control of entropy and mean response length.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[DAPO]] (component of) — One of the four DAPO techniques
- [[Soft Overlong Punishment]] (related to) — Both control response length
