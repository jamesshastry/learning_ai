---
aliases: []
tags: [softmax, vocabulary-head]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Sigsoftmax

A softmax variant that adds a nonlinearity to the head. It had no effect on loss at rank 64 or rank 1280, because a nonlinearity does not remove the actual softmax rank bottleneck.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Softmax Rank Bottleneck]] (contrasts with) — leaves the bottleneck in place
