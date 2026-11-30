---
aliases: ["when to share task index"]
tags: [multi-task-learning, task-specification]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Task Index Definition Criterion

Principled rule for assigning task indices: share the same index if only p(o_t) changes but the intended mapping o_t -> a_t is the same (same behavior, different scene). Use different indices if p(o_t) is the same but o_t -> a_t changes (different behavior, similar scene). If both change, the choice depends on desired knowledge sharing.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Task Identifier]] (applies to)
