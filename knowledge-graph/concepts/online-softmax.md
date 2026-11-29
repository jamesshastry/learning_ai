---
aliases: ["iterative softmax", "streaming softmax", "running-max softmax"]
tags: [math, attention, numerical-stability]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["21:32", "25:15", "29:01", "32:04", "37:21"]
---
# Online Softmax

Rewriting softmax(s)·v as N/D, where N = sum exp(s_i) v_i and D = sum exp(s_i) are accumulated one element (or block) at a time. For numerical stability both are scaled by exp(-m), with m the running maximum; when a new max appears, the accumulated sums are rescaled by exp(m_old - m_new) before adding the new term. The result is exactly equal to the standard softmax-weighted sum.

## Key Points from Sources

- **cme295 Lecture 05**

## Related Concepts

- [[Flash Attention]] (component of) — Enables computing attention without materializing full score rows
- [[Softmax]] (related to) — Removes the need to see the whole row before normalizing
