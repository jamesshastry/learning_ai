---
aliases: ["task ID", "one-hot task embedding"]
tags: [multi-task-learning, task-specification]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Task Index

The simplest task specification: a discrete integer identifier for a task, typically converted to a one-hot vector. Effective when the task set is fixed and fully known. Does not capture inter-task similarity, cannot represent continuous variation, and generalizes poorly to unseen tasks.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Task Specification]] (type of)
- [[Task-Conditioned Policy]] (used in)
