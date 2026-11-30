---
aliases: ["einops for probability"]
tags: [tensors, einops, computation]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["11:11", "12:07", "33:25", "38:02"]
---
# Einsum for Probability Tables

Probability tables are tensors, so marginalization, selection by evidence and multiplying local distributions can each be written as a single einsum. Axes are labeled by variable and those missing from the output are summed. This reuses the tensor tools from earlier in the course.

## Key Points from Sources

- **cs221 Lecture 12**

## Related Concepts

- [[Marginalization]] (enables) — Sum over variables omitted from the output
- [[Joint Distribution]] (enables) — Product of local tables gives the joint
