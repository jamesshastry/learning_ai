---
aliases: ["sequence parallel attention"]
tags: [training, infrastructure, long-context]
type: concept
first_seen: cmu-agents-f26/03
sources:
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["48:00", "50:16"]
---
# Context Parallelism

Splitting sequence positions across devices and circulating key/value blocks so exact attention over a long example can be computed with less memory per device.

## Key Points from Sources

- **cmu-agents-f26 Lecture 03**

## Related Concepts

- [[Dense Attention]] (enables) — It distributes the memory burden while retaining exact attention.
