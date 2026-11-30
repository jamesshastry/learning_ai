---
aliases: ["task descriptor", "task ID", "one-hot task embedding", "Task Index"]
tags: [multi-task, conditioning, multi-task-learning, task-specification]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["37:17", "37:32", "43:44"]
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Task Identifier

The simplest task specification: a discrete integer identifier for a task, typically converted to a one-hot vector. Effective when the task set is fixed and fully known. Does not capture inter-task similarity, cannot represent continuous variation, and generalizes poorly to unseen tasks.


## Key Points from Sources

- **cs224r Lecture 12**
- **cs4756 Lecture 23**

## Related Concepts

- [[Task Conditioning]] (component of) — The input being conditioned on
- [[Task Specification]] (type of)
- [[Task-Conditioned Policy]] (used in)
