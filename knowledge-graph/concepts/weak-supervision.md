---
aliases: ["Weak-to-Strong Supervision"]
tags: [weak-supervision, ensembling]
type: concept
first_seen: cs329a/03
sources:
  - course: cs329a
    lecture: "03"
    timestamps: ["56:37", "56:59", "58:16"]
---
# Weak Supervision

Combining several noisy, imperfect signals into a stronger one by estimating each source's accuracy from little labeled data. Weaver adopts this from Snorkel and assumes sources capture independent aspects of correctness. Agreement among all sources carries no new information.

## Key Points from Sources

- **cs329a Lecture 03**

## Related Concepts

- [[Weaver]] (component of) — The aggregation core of Weaver
