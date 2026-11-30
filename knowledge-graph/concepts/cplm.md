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
# CPLM

A vocabulary-head method compared in the rank-bottleneck problem. It improved loss at both rank 64 and full rank (about 3.40 and 3.24 NLL versus 3.66 and 3.43 for softmax). That suggests it has benefits beyond easing the rank bottleneck.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Softmax Rank Bottleneck]] (related to) — alleviates it but also helps beyond it
